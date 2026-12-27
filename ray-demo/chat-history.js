const prefix = 'ray.demo.chat.v1.';
export class ChatRecordError extends Error {}

function read(id) {
  const raw = localStorage.getItem(prefix + id);
  if (!raw) throw new ChatRecordError('对话已删除，请重新打开历史对话。');
  const { updated, turns, consent } = JSON.parse(raw) ?? {};
  if (!Number.isSafeInteger(updated) || !Array.isArray(turns) || !turns.length ||
      !turns.every(t => typeof t?.question === 'string' && t.question.trim() && t.question.length <= 800 &&
        typeof t.answer === 'string' && t.answer.trim() && t.answer.length <= 2400)) {
    throw new ChatRecordError('对话记录格式不兼容。');
  }
  return { id, updated, turns, consent };
}

export function listChats() {
  const records = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const id = key.slice(prefix.length);
    try {
      records.push(read(id));
    } catch (error) {
      if (!(error instanceof SyntaxError || error instanceof ChatRecordError)) throw error;
      records.push({ id, updated:0, turns:[] });
    }
  }
  return records.sort((a, b) => b.updated - a.updated);
}

export function saveChat(record, turns, scope, consent) {
  const id = record?.id ?? crypto.getRandomValues(new Uint32Array(4)).join('-');
  if (record && read(id).updated !== record.updated) {
    throw new ChatRecordError('其他页面已更新此对话，请重新打开记录。');
  }
  const updated = Math.max(Date.now(), (record?.updated ?? 0) + 1);
  const saved = turns.filter(t => t.answer).map(t => ({
    question:t.question, answer:t.answer, inScope:t.scope === scope
  }));
  localStorage.setItem(prefix + id, JSON.stringify({ updated, turns:saved, consent }));
  return { id, updated };
}

export function deleteChat(id) {
  localStorage.removeItem(prefix + id);
}

export function isChatKey(key, id) {
  return id ? key === prefix + id : key?.startsWith(prefix);
}
