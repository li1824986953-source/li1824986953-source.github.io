const prefix = 'ray.demo.journal.v1.';
export const journalKey = key => key === null || key.startsWith(prefix);
export const pad = value => String(value).padStart(2, '0');
export const localDay = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// Stored keys are civil dates, not instants. Calendar arithmetic must not cross a DST boundary.
export function monthDays(month) {
  const [year, number] = month.split('-').map(Number);
  return new Date(Date.UTC(year, number, 0)).getUTCDate();
}
export const weekday = date => (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
export const validDay = day => typeof day === 'string' && /^[1-9]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(day) &&
  Number(day.slice(-2)) <= monthDays(day);

export function shiftDay(day, months) {
  const [year, month, date] = day.split('-').map(Number);
  const start = new Date(Date.UTC(year, month - 1 + months, 1));
  const key = `${start.getUTCFullYear()}-${pad(start.getUTCMonth() + 1)}`;
  return `${key}-${pad(Math.min(date, monthDays(key)))}`;
}

export class JournalError extends Error {}

export function monthRatios(year, months, metric) {
  const peak = Math.max(1, ...months.map(month => month.sets));
  return months.map((month, i) => metric === 'sets' ? month.sets / peak :
    month.days / monthDays(`${year}-${pad(i + 1)}`));
}

export function entryFields(fields, today = localDay()) {
  const date = fields.date;
  if (!validDay(date) || date > today) throw new JournalError('请选择今天或之前的有效日期。');
  const note = fields.note.trim();
  const exercise = fields.exercise.trim();
  const weight = fields.weight.trim();
  const reps = fields.reps.trim();
  const sets = fields.sets.trim();
  if (note.length > 3000 || exercise.length > 80) throw new JournalError('手记最多 3000 字，动作或器械名最多 80 字。');
  if (!exercise) {
    if (weight || reps || sets) throw new JournalError('请补充动作或器械名称。');
    if (!note) throw new JournalError('请写下手记，或填写一项训练。');
    return { date, note, training:null };
  }
  if (![reps, sets].every(n => /^\d+$/.test(n) && +n >= 1 && +n <= 9999)) {
    throw new JournalError('请填写次数和组数，均为 1 至 9999 的整数。');
  }
  if (weight && (!/^(?:\d+|\d*\.\d{1,3})$/.test(weight) || +weight >= 10000)) {
    throw new JournalError('重量请填小于 10000 的非负数，最多三位小数；也可留空。');
  }
  return { date, note, training:{ exercise, weight:weight ? +weight : null, reps:+reps, sets:+sets } };
}

function decode(raw, id) {
  const item = JSON.parse(raw);
  const t = item?.training;
  if (!validDay(item?.date) || !Number.isSafeInteger(item.updated) || typeof item.note !== 'string' ||
      item.note.length > 3000 || !(t === null ? item.note.trim() :
        typeof t?.exercise === 'string' && t.exercise.trim() && t.exercise.length <= 80 &&
        [t.reps, t.sets].every(n => Number.isInteger(n) && n >= 1 && n <= 9999) &&
        (t.weight === null || (Number.isFinite(t.weight) && t.weight >= 0 && t.weight < 10000)))) {
    throw new JournalError('记录格式不兼容。');
  }
  return { ...item, id };
}

export function readJournal() {
  const entries = [];
  let damaged = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    try {
      entries.push(decode(localStorage.getItem(key), key.slice(prefix.length)));
    } catch (error) {
      if (!(error instanceof SyntaxError || error instanceof JournalError)) throw error;
      damaged++;
    }
  }
  entries.sort((a, b) => b.updated - a.updated);
  return { entries, damaged };
}

function checkVersion(previous) {
  const raw = localStorage.getItem(prefix + previous.id);
  if (!raw || decode(raw, previous.id).updated !== previous.updated) {
    throw new JournalError('这条记录已在其他页面更改或删除，请关闭后重新查看。');
  }
}

export function saveEntry(fields, previous) {
  const item = entryFields(fields);
  if (previous) checkVersion(previous);
  const id = previous?.id ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
  item.updated = Math.max(Date.now(), (previous?.updated ?? 0) + 1);
  localStorage.setItem(prefix + id, JSON.stringify(item));
  return { ...item, id };
}

export function deleteEntry(item) {
  checkVersion(item);
  localStorage.removeItem(prefix + item.id);
}

export function summarize(entries, year) {
  const days = new Map();
  const months = Array.from({ length:12 }, () => ({ days:0, training:0, sets:0 }));
  let sets = 0, training = 0;
  for (const entry of entries) {
    if (!entry.date.startsWith(`${year}-`)) continue;
    const month = months[Number(entry.date.slice(5, 7)) - 1];
    if (!days.has(entry.date)) {
      days.set(entry.date, { entries:[], sets:0 });
      month.days++;
    }
    const day = days.get(entry.date);
    day.entries.push(entry);
    if (entry.training) {
      if (!day.sets) { month.training++; training++; }
      day.sets += entry.training.sets;
      month.sets += entry.training.sets;
      sets += entry.training.sets;
    }
  }
  return { days, months, sets, training };
}
