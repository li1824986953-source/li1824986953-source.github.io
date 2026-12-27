import { h, icon, screen, tabs } from './ui.js';
import { mountPeriodWheel } from './journal-period.js';
import { calendarSource, foldCalendar } from './journal-fold.js';
import { deleteEntry, JournalError, journalKey, localDay, monthDays, monthRatios, pad, readJournal,
  saveEntry, shiftDay, summarize, validDay, weekday } from './journal-data.js';

const weekdays = [...'一二三四五六日'];
const views = { month:'月', year:'年', stats:'统计' };
const range = length => Array.from({ length }, (_, i) => i + 1);
const control = (name, label, value = '', attrs = '') =>
  `<button type="button" data-j="${name}" value="${h(value)}" ${attrs}>${label}</button>`;
const chosen = active => `aria-pressed="${active}"`;

export function journalScreen() {
  return screen(`<header class="journal-head"><h1 class="root-title">记录</h1>
    <div role="group" aria-label="记录视图">${Object.entries(views).map(([key, label]) =>
      control('view', label, key)).join('')}</div></header>
    <div class="journal-body"></div>`, tabs('journal'), 'journal');
}

function heading(date, monthly, today) {
  const step = monthly ? 1 : 12;
  const unit = monthly ? '个月' : '年';
  const move = sign => control('shift', icon('left'), sign * step,
    `aria-label="${sign < 0 ? '上一' : '下一'}${unit}" ${validDay(shiftDay(date, sign * step)) ? '' : 'disabled'}`);
  const currentMonth = date.slice(0, 7) === today.slice(0, 7);
  const [year, month] = date.split('-');
  const period = monthly
    ? control('pick-month', `<b${currentMonth ? ' class="current-month"' : ''}>${month}</b><span>月<small>${year}</small></span>`,
      '', `aria-label="选择月份，${year} 年 ${Number(month)} 月" aria-haspopup="dialog"`)
    : control('pick-year', `<b>${year}</b>`, '', `aria-label="选择年份，${year} 年" aria-haspopup="dialog"`);
  return `<div class="journal-heading">
    <h2>${period}</h2>
    ${control('today', '今天')}${move(-1)}${move(1)}</div>`;
}

function grid(key, date, today, summary, small) {
  return `<div class="day-grid" style="--first:${weekday(key + '-01') + 1}">${range(monthDays(key)).map(n => {
    const day = `${key}-${pad(n)}`;
    const count = summary.days.get(day)?.entries.length;
    const dot = `<i data-point="${day}" data-number="${n}" class="day-point${count ? ' logged' : day > today ? ' future' : ''}${day === today ? ' today' : ''}${day === date ? ' selected' : ''}"></i>`;
    if (small) return dot;
    const label = `${day} 星期${weekdays[weekday(day)]}${count ? `，${count} 条记录` : ''}`;
    return control('day', dot, day,
      `aria-label="${label}" aria-haspopup="dialog" ${chosen(day === date)} ${day === today ? 'aria-current="date"' : ''}`);
  }).join('')}</div>`;
}

function trainingLine(t) {
  return `${t.weight === null ? '' : `${t.weight} kg　`}${t.reps} 次 × ${t.sets} 组`;
}

function memo(date, entries) {
  const lines = entries.map(({ note, training }) => {
    const exercise = training ? `${h(training.exercise)} · ${trainingLine(training)}` : '';
    return `<span class="memo-line">${[exercise, h(note)].filter(Boolean).join('\n')}</span>`;
  }).join('');
  return control('memo', `<span class="memo-head">${date.slice(5).replace('-', ' / ')}　星期${weekdays[weekday(date)]}
    <span>${entries.length} 条 ${icon('left')}</span></span>${lines}`, date, 'aria-haspopup="dialog"');
}

function detail(date, today, day) {
  const items = day?.entries || [];
  const future = date > today;
  return `<section class="journal-day" aria-labelledby="journal-date">
    <div class="day-title"><h3 id="journal-date"><b>${date.slice(-2)}</b>
      <span>星期${weekdays[weekday(date)]}<small>${date === today ? '今天 · ' : ''}${items.length} 条${day?.sets ? ` · ${day.sets} 组` : ''}</small></span></h3>
      ${future ? '' : control('add', `${icon('plus')}添加`, '', 'aria-label="添加记录"')}</div>
    ${items.map(({ id, note, training:t }) => `<article class="journal-entry">
      <div><strong>${t ? h(t.exercise) : '手记'}</strong>
        ${control('edit', '编辑', id)}${control('remove', '删除', id)}</div>
      ${t ? `<p class="training-line">${trainingLine(t)}</p>` : ''}
      ${note ? `<p class="journal-note">${h(note)}</p>` : ''}</article>`).join('') ||
      `<p class="journal-empty">${future ? '还没到这一天，先看看之前的记录。' : '还没有记录。写点感受，或记下这天练了什么。'}</p>`}
  </section>`;
}

function calendar(date, today, summary, monthly) {
  if (monthly) return `<div class="weekdays">${weekdays.map(w => `<span>${w}</span>`).join('')}</div>
    ${grid(date.slice(0, 7), date, today, summary, false)}`;
  return `<div class="year-grid">${summary.months.map((month, index) => {
    const key = `${date.slice(0, 4)}-${pad(index + 1)}`;
    return control('month', `<strong>${pad(index + 1)}</strong>${grid(key, date, today, summary, true)}`,
      key, `aria-label="${index + 1} 月，记录 ${month.days} 天" ${key === today.slice(0, 7) ? 'aria-current="date"' : ''}`);
  }).join('')}</div>`;
}

function statistics(date, today, summary, metric) {
  const { days, training, sets, months } = summary;
  const ratios = monthRatios(date.slice(0, 4), months, metric);
  const total = metric === 'days' ? days.size : sets;
  return `<div class="metric-switch">${control('metric', '记录天数', 'days', chosen(metric === 'days'))}
      ${control('metric', '训练组数', 'sets', chosen(metric === 'sets'))}</div>
    <div class="journal-total"><b style="--digits:${String(total).length}">${total}</b>${metric === 'days' ? '天' : '组'}</div>
    <div class="stat-dots" aria-hidden="true">${months.map((m, i) => {
      const key = `${date.slice(0, 4)}-${pad(i + 1)}`;
      return `<div>${range(monthDays(key)).map(n => {
        const iso = `${key}-${pad(n)}`;
        const day = days.get(iso);
        return `<i data-stat-day="${iso}" class="${day ? day.sets ? 'logged' : 'note-only' : iso > today ? 'future' : ''}"></i>`;
      }).join('')}</div>`;
    }).join('')}</div>
    <div class="stat-key"><span>训练 ${training} 天</span><span>仅手记 ${days.size - training} 天</span></div>
    <div class="journal-bars">${months.map((m, i) => {
      const key = `${date.slice(0, 4)}-${pad(i + 1)}`;
      return control('month', `<small>${m[metric] || ''}</small>
        <span data-bar="${key}"><i ${m[metric] ? `style="height:${100 * ratios[i]}%"` : 'hidden'}></i></span>${i + 1}`,
        key, `aria-label="${i + 1} 月，记录 ${m.days} 天，训练 ${m.sets} 组"`);
    }).join('')}</div>
    ${total ? '' : `<p class="stat-caption">${days.size ? '这一年还没有训练数据' : '这一年还没有记录'}</p>`}`;
}

function editor(date, item) {
  const t = item?.training;
  const number = (label, name, placeholder) => `<label>${label}
    <input name="${name}" inputmode="${name === 'weight' ? 'decimal' : 'numeric'}"
      value="${t?.[name] ?? ''}" maxlength="12" placeholder="${placeholder}" autocomplete="off"></label>`;
  return `<input aria-label="日期" type="date" name="date" min="1000-01-01" max="${localDay()}" value="${date}">
    <textarea aria-label="手记" maxlength="3000" placeholder="写下今天的感受、进步或想法…" autocomplete="off">${h(item?.note || '')}</textarea>
    <details ${t ? 'open' : ''}><summary><span>${t ? '训练数据' : '添加训练数据'}</span><span>收起训练数据</span></summary>
    <label>动作 / 器械<input name="exercise" maxlength="80" placeholder="例如，坐姿推胸" value="${h(t?.exercise || '')}" autocomplete="off"></label>
    <div class="journal-fields">${number('重量 (kg)', 'weight', '可选')}${number('次数', 'reps', '每组')}${number('组数', 'sets', '共几组')}</div>
    </details><small>可只记训练 · 仅保存在本机浏览器</small>`;
}

const easing = 'cubic-bezier(.2,.72,.24,1)';
function points(body, stats = false) {
  const map = new Map();
  for (const dot of body.querySelectorAll(stats ? '[data-stat-day]' : '[data-point]')) {
    map.set(dot.dataset.point || dot.dataset.statDay, { rect:dot.getBoundingClientRect(), dot });
  }
  return map;
}

function monthSeeds(body) {
  return Array.from(body.querySelectorAll('[data-point]'), dot => ({
    rect:dot.getBoundingClientRect(), color:getComputedStyle(dot).backgroundColor
  }));
}

function offset(from, to) {
  const dx = from.left - to.left + (from.width - to.width) / 2;
  const dy = from.top - to.top + (from.height - to.height) / 2;
  return `translate(${dx}px,${dy}px)`;
}

function multiplyMonth(body, seeds, timing) {
  if (!seeds.length) return;
  // Partition the real 12-row chart into small neighbouring groups, one per calendar day.
  const groups = seeds.map(() => []);
  for (const [iso, point] of points(body, true)) {
    const band = Math.floor((Number(iso.slice(5, 7)) - 1) / 3);
    const first = Math.round(band * seeds.length / 4);
    const count = Math.round((band + 1) * seeds.length / 4) - first;
    const column = Number(iso.slice(-2)) - 1;
    groups[first + Math.floor(column * count / 31)].push(point);
  }
  groups.forEach((group, index) => {
    const { rect:seed, color } = seeds[index];
    const center = group[Math.floor(group.length / 2)].rect;
    const midX = (group[0].rect.left + group.at(-1).rect.left) / 2;
    const midY = (group[0].rect.top + group.at(-1).rect.top) / 2;
    const delay = index * 3;
    for (const { dot, rect } of group) {
      const parent = rect === center;
      const dx = rect.left - midX;
      const dy = rect.top - midY;
      const distance = Math.hypot(dx, dy) / rect.width;
      const start = parent ? 0 : .09 + Math.min(.26, distance * .07);
      const cluster = { width:seed.width, height:seed.height, left:seed.left + dx * .68, top:seed.top + dy * .68 };
      const origin = `${offset(seed, rect)} scale(${parent ? seed.width / rect.width : 0})`;
      dot.animate([
        ...(parent ? [] : [{ offset:0, transform:origin }]),
        { offset:start, transform:origin, ...(parent ? { backgroundColor:color } : {}), easing:'ease-out' },
        { offset:.49, transform:`${offset(cluster, rect)} scale(.76)`, easing:'cubic-bezier(.38,.04,.2,1)' },
        { transform:'none' }
      ], timing(820, delay));
    }
  });
}

function gatherStats(body, before, outgoing, monthly) {
  const reverse = !!outgoing;
  const barStart = monthly ? 580 : 460;
  const total = barStart + 11 * 20 + 420;
  const timing = (duration, delay) => ({
    duration, delay:reverse ? total - duration - delay : delay,
    direction:reverse ? 'reverse' : 'normal', fill:reverse ? 'both' : 'backwards'
  });
  if (reverse) {
    const origin = body.getBoundingClientRect();
    const layer = document.createElement('div');
    layer.inert = true;
    layer.className = 'stats-exit';
    for (const { node, rect } of outgoing) {
      Object.assign(node.style, { left:`${rect.left - origin.left}px`, top:`${rect.top - origin.top}px`,
        width:`${rect.width}px`, height:`${rect.height}px` });
      layer.append(node);
    }
    body.append(layer);
    const labels = monthly ? '.journal-calendar .journal-heading,.weekdays,[data-j=memo]' : ':scope > .journal-heading,.year-grid strong';
    for (const label of body.querySelectorAll(labels)) {
      label.animate([{ opacity:0 }, { opacity:1 }], { duration:240, delay:640, fill:'backwards' });
    }
    if (monthly) {
      for (const item of layer.querySelectorAll('.journal-heading,.journal-bars')) {
        item.animate([{ opacity:1 }, { opacity:0 }], { delay:480, duration:160, fill:'forwards' });
      }
      body.querySelector('.journal-calendar .day-grid').animate([{ opacity:0 }, { opacity:1 }],
        { delay:total - 80, duration:80, fill:'backwards' });
    }
    layer.animate([{ opacity:1 }, { opacity:0 }], monthly ?
      { delay:total - 80, duration:80, fill:'forwards' } :
      { delay:480, duration:160, fill:'forwards' }).onfinish = () => layer.remove();
  }
  if (monthly) {
    multiplyMonth(body, reverse ? monthSeeds(body) : before, timing);
  } else {
    for (const [iso, { dot, rect }] of points(body, !reverse)) {
      const from = before.get(iso)?.rect;
      if (!from || !rect.width) continue;
      const delay = (+iso.slice(5, 7) - 1) * 14;
      const frames = [
        { transform:`${offset(from, rect)} scale(${from.width / rect.width})` },
        { transform:'none' }
      ];
      dot.animate(reverse ? frames.reverse() : frames,
        { ...timing(580, delay), easing:'cubic-bezier(.35,.04,.22,1)', fill:'backwards' });
    }
  }
  for (const label of body.querySelectorAll('.metric-switch,.journal-total,.stat-key,.stat-caption')) {
    label.animate([{ opacity:0 }, { opacity:1 }], timing(240, monthly ? 580 : 350));
  }
  body.querySelectorAll('[data-bar]').forEach((track, index) => {
    const delay = barStart + index * 20;
    track.animate([{ transform:'scaleY(0)' }, { transform:'scaleY(1)' }],
      { ...timing(420, delay), easing });
    track.previousElementSibling.animate([{ opacity:0 }, { opacity:1 }],
      timing(160, delay + 260));
  });
}

function problem(error) {
  if (error instanceof JournalError) return error.message;
  if (error.name === 'QuotaExceededError') return '本机存储空间不足，未保存。请释放空间后重试。';
  if (error.name === 'SecurityError') return '无法访问本机记录，请检查浏览器的站点存储权限。';
  if (error instanceof SyntaxError) return '记录无法读取，未覆盖。请关闭后重新查看。';
  throw error;
}

export function mountJournal(app, view, { panel, prompt, closePanel, showError, reduced, remember }) {
  const root = app.querySelector('.journal');
  const body = root.querySelector('.journal-body');
  const scroll = root.querySelector('.scroll');
  const motion = () => !reduced() && !!body.animate;
  let date = validDay(view.date) ? view.date : localDay();
  let memoDate;
  let mode = 'month', metric = 'days', today, summary, data;
  const events = new AbortController();
  let midnight, fold;
  const isDayPanel = () => panel.open && panel.classList.contains('journal-day-panel');
  const dayContent = () => detail(date, today, summary.days.get(date));
  const dayButton = () => body.querySelector('[data-j=day][aria-pressed=true]');

  function pickPeriod(target, monthly) {
    const kind = monthly ? '月份' : '年份';
    const [year, month] = date.split('-').map(Number);
    const initial = monthly ? month : year;
    const number = target.querySelector('b');
    const size = parseFloat(getComputedStyle(number).fontSize);
    const origin = motion() ? number.getBoundingClientRect() : null;
    target.focus({ preventScroll:true });
    const apply = value => {
      closePanel();
      if (value !== initial) {
        date = shiftDay(date, (value - initial) * (monthly ? 1 : 12));
        draw('shift');
        body.querySelector(`[data-j="${target.dataset.j}"]`)?.focus({ preventScroll:true });
      }
    };
    closePanel();
    panel.className = 'journal-period-panel';
    panel.innerHTML = `<h2 id="panel-title" hidden>选择${kind}</h2>
      <div class="journal-period-wheel" role="listbox" tabindex="0" aria-label="${kind}" aria-describedby="journal-period-help">
        <div class="journal-period-track"></div>
      </div>
      <small id="journal-period-help" hidden>上下滑动或用方向键浏览，点数字或按回车选定，按 Esc 取消。</small>`;
    panel.showModal();
    mountPeriodWheel(panel, monthly ? 1 : 1000, monthly ? 12 : 9999, initial, monthly, apply, size, origin);
  }
  let opening;

  function dayOrigin(source) {
    if (!motion()) return;
    if (source !== 'memo') return dayButton()?.querySelector('.day-point')?.getBoundingClientRect();
    const note = body.querySelector('[data-j=memo]');
    if (!note) return;
    const box = note.getBoundingClientRect();
    const viewport = scroll.getBoundingClientRect();
    const top = Math.max(box.top, viewport.top);
    const height = Math.min(box.bottom, viewport.bottom) - top;
    if (height > 0) return { left:box.left, top, width:box.width, height };
  }

  function showDay(source, restoreFocus = true) {
    if (!summary) return;
    if (!panel.open && restoreFocus) dayButton()?.focus({ preventScroll:true });
    const origin = source && dayOrigin(source);
    prompt(`${date.slice(0, 4)} 年 ${Number(date.slice(5, 7))} 月`, dayContent(), [], 'journal-day-panel', () => dismissDay(source));
    if (origin?.width) animateDay(origin, source);
  }

  function dismissDay(source) {
    if (panel.classList.contains('journal-day-closing')) return;
    const origin = dayOrigin(source);
    if (!origin?.width) return closePanel();
    panel.classList.add('journal-day-closing');
    if (panel.classList.contains('journal-day-opening')) opening.reverse();
    else animateDay(origin, source, true);
  }

  function animateDay(origin, source, closing = false) {
    const destination = panel.getBoundingClientRect();
    const shape = document.createElement('div');
    shape.className = 'journal-day-shape';
    shape.setAttribute('aria-hidden', 'true');
    if (!closing) panel.classList.add('journal-day-opening');
    panel.append(shape);
    const frame = (x, y, w, h, r) => ({
      left:`${x}px`, top:`${y}px`, width:`${w}px`, height:`${h}px`, borderRadius:`${r}px`
    });
    const frames = [frame(origin.left, origin.top, origin.width, origin.height, source === 'memo' ? 0 : origin.width / 2)];
    if (source !== 'memo') {
      const spread = Math.max(origin.width * 2.5, 74);
      frames.push({ offset:.30, ...frame(origin.left + (origin.width - spread) / 2,
        origin.top + (origin.height - spread) / 2, spread, spread, spread / 2) });
    }
    const end = frame(destination.left, destination.top, destination.width, destination.height, 0);
    const flight = shape.animate([
      ...frames, { offset:.76, ...end }, end
    ], { duration:500, easing:'ease-in-out', fill:'both', direction:closing ? 'reverse' : 'normal' });
    if (!closing) opening = flight;
    const listeners = new AbortController();
    const finish = () => {
      listeners.abort();
      flight.onfinish = flight.oncancel = null;
      if (opening === flight) opening = null;
      flight.cancel();
      if (!panel.contains(shape)) return;
      shape.remove();
      panel.classList.remove('journal-day-opening');
      if (panel.classList.contains('journal-day-closing')) closePanel();
    };
    const options = { signal:listeners.signal };
    flight.onfinish = flight.oncancel = finish;
    window.addEventListener('resize', finish, options);
    window.visualViewport?.addEventListener('resize', finish, options);
    panel.addEventListener('close', () => { if (!panel.open || !panel.contains(shape)) finish(); }, options);
  }

  function draw(reason, next = mode) {
    endPreview();
    const progress = fold?.stop(date);
    fold = null;
    const changing = motion() && reason === 'view';
    const gathering = changing && next === 'stats';
    const spreading = changing && mode === 'stats';
    const multiplying = (gathering && mode === 'month') || (spreading && next === 'month');
    const outgoing = spreading && Array.from(body.querySelectorAll('.journal-heading,.metric-switch,.journal-total,.stat-key,.stat-caption,.journal-bars' +
      (multiplying ? ',.stat-dots' : '')),
      node => ({ node, rect:node.getBoundingClientRect() }));
    const monthKey = date.slice(0, 7);
    const opening = changing && mode === 'year' && next === 'month';
    const closing = changing && mode === 'month' && next === 'year';
    const monthTile = () => body.querySelector(`.year-grid [value="${monthKey}"]`);
    const source = (opening || closing) && calendarSource(body, opening);
    const before = multiplying ? (gathering && monthSeeds(body)) : changing && points(body, spreading);
    today = localDay();
    mode = next;
    body.classList.toggle('journal-stats', mode === 'stats');
    if (view.date !== date) {
      view.date = date;
      remember();
    }
    for (const button of root.querySelectorAll('[data-j=view]')) {
      button.setAttribute('aria-pressed', String(button.value === mode));
    }
    try {
      if (!data || !reason || reason === 'save') data = readJournal();
    } catch (error) {
      data = summary = null;
      if (isDayPanel()) closePanel();
      body.innerHTML = `<p class="error" role="alert">${h(problem(error))}</p>${control('retry', '重新读取')}`;
      return;
    }
    summary = summarize(data.entries, date.slice(0, 4));
    const monthly = mode === 'month';
    const entries = summary.days.get(date)?.entries;
    if (!monthly || !entries?.length) memoDate = null;
    else if (reason === 'save') memoDate = date;
    else if (memoDate !== date) memoDate = null;
    const contents = heading(date, monthly, today) +
      (mode === 'stats' ? statistics(date, today, summary, metric) : calendar(date, today, summary, monthly));
    body.innerHTML = (data.damaged ? `<p role="alert" class="error">${data.damaged} 条记录无法读取，已保留原数据，未计入统计。</p>` : '') +
      (monthly ? `<div class="journal-calendar">${contents}</div>` : contents) +
      (monthly && entries?.length && (date === today || memoDate) ? memo(date, entries) : '');
    if (reason === 'view' || reason === 'shift') scroll.scrollTop = 0;
    if (isDayPanel()) panel.querySelector('.group').innerHTML = dayContent();
    if (!motion()) return;
    if (gathering || spreading) {
      gatherStats(body, before, outgoing, multiplying);
    } else if (source) {
      if (closing) {
        const gap = monthTile().getBoundingClientRect().bottom - scroll.getBoundingClientRect().bottom;
        if (gap > 0) scroll.scrollTop += gap + 12;
      }
      fold = foldCalendar(body, scroll, source, before, points(body), date, opening, progress);
    }
    if (reason === 'shift') {
      body.animate([{ transform:'translateY(7px)', opacity:.5 }, { transform:'none', opacity:1 }], { duration:220, easing });
    }
  }

  function landEntry(target) {
    const box = panel.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const shape = document.createElement('div');
    shape.className = 'journal-drop';
    Object.assign(shape.style, { left:`${box.left}px`, top:`${box.top}px`, width:`${box.width}px`, height:`${box.height}px` });
    panel.classList.add('saving');
    panel.append(shape);
    const inset = (w, h, r) => `inset(${(box.height - h) / 2}px ${(box.width - w) / 2}px round ${r}px)`;
    const spot = getComputedStyle(target).backgroundColor;
    const circle = inset(end.width, end.width, end.width / 2);
    const timing = { duration:740, easing:'ease-in-out' };
    const flight = shape.animate([
      { offset:0, clipPath:inset(box.width, box.height, 0) },
      { offset:.14, clipPath:inset(box.width, box.height, 0), backgroundColor:getComputedStyle(shape).backgroundColor },
      { offset:.37, clipPath:inset(box.width * .82, box.height * .52, 32), backgroundColor:spot },
      { offset:.56, clipPath:inset(146, 54, 27), backgroundColor:spot },
      { offset:.72, clipPath:circle, backgroundColor:spot, transform:'none', easing:'ease-in-out' },
      { offset:1, clipPath:circle, backgroundColor:spot, transform:offset(end, box) }
    ], timing);
    const reveal = target.animate([{ opacity:0 }, { opacity:0, offset:.98 }, { opacity:1 }], timing);
    flight.onfinish = flight.oncancel = () => {
      reveal.cancel();
      if (!panel.contains(shape)) return;
      closePanel();
      dayButton()?.focus({ preventScroll:true });
      if (motion() && target.isConnected) target.animate([{ transform:'none' }, { transform:'scale(1.16)' },
        { transform:'none' }], { duration:220, easing:'ease-out' });
    };
  }

  function edit(item) {
    prompt(item ? '编辑记录' : '添加记录', editor(date, item), [['保存', fields => {
      let saved;
      try {
        saved = saveEntry({ ...fields, note:panel.querySelector('textarea').value }, item);
      } catch (error) {
        if (error instanceof JournalError && [fields.exercise, fields.reps, fields.weight, fields.sets].some(v => v.trim())) {
          panel.querySelector('details').open = true;
        }
        showError(problem(error));
        return false;
      }
      date = saved.date;
      draw('save');
      const target = body.querySelector('.selected');
      dayButton()?.scrollIntoView({ block:'nearest' });
      if (!target || !motion()) {
        closePanel();
        dayButton()?.focus({ preventScroll:true });
        return false;
      }
      panel.querySelector('[data-a=choice]').disabled = true;
      landEntry(target);
      return false;
    }]], 'journal-editor');
  }

  const hint = document.createElement('div');
  hint.className = 'day-hint';
  hint.setAttribute('aria-hidden', 'true');
  const bubble = document.createElement('i');
  const number = document.createTextNode('');
  hint.append(bubble, number);
  let preview, press, travel, stretch, scrubbing = false;
  function previewDay(day) {
    if (day === preview) return;
    preview?.classList.remove('preview');
    preview = day;
    if (!day) {
      for (const animation of hint.getAnimations({ subtree:true })) animation.cancel();
      hint.remove();
      return;
    }
    day.classList.add('preview');
    const from = hint.isConnected && motion() ? hint.getBoundingClientRect() : null;
    number.data = String(Number(day.value.slice(-2)));
    if (!hint.isConnected) {
      body.append(hint);
      if (motion()) hint.animate([
        { scale:'0' },
        { scale:'1' }
      ], { duration:220, easing:'cubic-bezier(.25,.1,.25,1)' });
    }
    const cell = day.getBoundingClientRect();
    const bounds = body.getBoundingClientRect();
    const x = cell.left + cell.width / 2 - bounds.left;
    const y = cell.top + cell.height / 2 - bounds.top;
    hint.style.left = `${Math.max(0, Math.min(x - hint.offsetWidth / 2, bounds.width - hint.offsetWidth))}px`;
    hint.style.top = `${Math.max(scroll.getBoundingClientRect().top + 4 - bounds.top, y - 56 - hint.offsetHeight)}px`;
    travel?.cancel();
    if (!from) return;
    const to = hint.getBoundingClientRect();
    const angle = Math.atan2(to.top - from.top, to.left - from.left);
    travel = hint.animate([{ transform:offset(from, to) }, { transform:'none' }],
      { duration:205, easing:'cubic-bezier(.3,.48,.25,1)' });
    // Stretch only the background along the direction of travel, never the digit.
    const current = getComputedStyle(bubble).transform;
    stretch?.cancel();
    const squeeze = (along, across) => `rotate(${angle}rad) scale(${along},${across}) rotate(${-angle}rad)`;
    stretch = bubble.animate([
      { transform:current, easing:'ease-out' },
      { transform:squeeze(1.44,.88), offset:.32, easing:'ease-in-out' },
      { transform:squeeze(.94,1.05), offset:.76, easing:'ease-out' },
      { transform:squeeze(1,1) }
    ], { duration:265 });
  }
  function endPreview() {
    press = null;
    previewDay(null);
  }
  root.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    scrubbing = false;
    const day = event.target.closest('[data-j=day]');
    if (!day) return;
    press = { id:event.pointerId, day };
    day.setPointerCapture(event.pointerId);
    previewDay(day);
  }, { signal:events.signal });
  root.addEventListener('pointermove', event => {
    if (event.pointerId !== press?.id) return;
    const day = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-j=day]');
    if (day !== press.day) scrubbing = true;
    previewDay(day);
  }, { signal:events.signal });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    root.addEventListener(type, event => {
      if (event.pointerId === press?.id) endPreview();
    }, { signal:events.signal });
  }
  window.addEventListener('blur', endPreview, { signal:events.signal });
  function handleClick(event) {
    const target = event.target.closest('[data-j]');
    if (!target) return;
    if (scrubbing && event.detail && target.dataset.j === 'day') return;
    const { value } = target;
    const item = summary?.days.get(date)?.entries.find(entry => entry.id === value);
    switch (target.dataset.j) {
      case 'pick-month': return pickPeriod(target, true);
      case 'pick-year': return pickPeriod(target, false);
      case 'view': if (value !== mode) draw('view', value); break;
      case 'month':
        if (value !== date.slice(0, 7)) date = value === localDay().slice(0, 7) ? localDay() : `${value}-01`;
        draw('view', 'month');
        break;
      case 'day':
        if (summary.days.has(value) && memoDate !== value && !(value === today && value === date)) {
          date = memoDate = value;
          draw('day');
          if (!event.detail) dayButton()?.focus({ preventScroll:true });
          body.querySelector('[data-j=memo]').scrollIntoView({ block:'nearest', behavior:motion() ? 'smooth' : 'instant' });
          return;
        }
        if (date !== value) {
          date = value;
          draw('day');
        }
        return showDay('day', event.detail === 0);
      case 'memo': return showDay('memo', false);
      case 'today': date = localDay(); draw(mode === 'month' ? 'day' : 'view', 'month'); break;
      case 'shift': date = shiftDay(date, +value); draw('shift'); break;
      case 'metric': metric = value; draw('metric'); break;
      case 'retry': draw(); break;
      case 'add': edit(); break;
      case 'edit': if (item) edit(item); break;
      case 'remove':
        if (!item) return;
        prompt('删除这条记录？', `<p>${date} · ${h(item.training?.exercise || '手记')}</p><small>只删除本机这一条，无法撤销。</small>`,
          [['确定删除', () => {
            try {
              deleteEntry(item);
            } catch (error) {
              showError(problem(error));
              return false;
            }
            draw();
            closePanel();
            showDay();
          }, 'danger']]);
        break;
    }
    if (!panel.open && !target.isConnected) {
      const replacement = Array.from(body.querySelectorAll('[data-j]')).find(el =>
        el.dataset.j === target.dataset.j && el.value === value);
      (replacement || body.querySelector('[data-j=day][aria-pressed=true]'))?.focus({ preventScroll:true });
    }
  }
  root.addEventListener('click', handleClick, { signal:events.signal });
  panel.addEventListener('click', event => {
    if (isDayPanel() && !panel.classList.contains('journal-day-closing')) handleClick(event);
  }, { signal:events.signal });
  window.addEventListener('storage', event => {
    if (journalKey(event.key)) draw();
  }, { signal:events.signal });
  function updateClock() {
    clearTimeout(midnight);
    if (today !== localDay()) {
      if (date === today && !panel.open) date = localDay();
      draw();
    }
    const next = new Date();
    next.setHours(24, 0, 0, 0);
    midnight = setTimeout(updateClock, next.getTime() - Date.now() + 50);
  }
  document.addEventListener('visibilitychange', updateClock, { signal:events.signal });
  updateClock();
  return () => { events.abort(); clearTimeout(midnight); fold?.stop(); };
}
