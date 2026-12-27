import { askQuery, request, supportsContext } from './api.js';
import { answer } from './courses.js';
import { button, external, h, icon, logo } from './ui.js';
import { ChatRecordError, saveChat } from './chat-history.js';
import { motionFor } from './motion-catalog.js';

const thinking = `<span class="sr">Ray 正在思考</span>
  <span class="thinking" aria-hidden="true"><i></i><i></i><i></i></span>`;

export function replyView(turn) {
  const note = turn.note ? `<small>${h(turn.note)}</small>` : '';
  if (!turn.answer) {
    const preview = turn.draft && !turn.problem ? `<p dir="auto" data-draft aria-live="off">${h(turn.draft)}</p>` : '';
    const status = turn.problem ? `<span${turn.cancelled ? '' : ' class="chat-error" role="alert"'}>${h(turn.problem)}</span>
      ${button('retry-answer', '重试', 'link', turn.index)}` :
      `${preview ? '<span>正在生成…</span>' : thinking}${button('cancel-answer', '取消', 'link', turn.index)}`;
    return `<div class="reply-state">${status}</div>${note}${preview}`;
  }
  const sources = turn.sources.length ? `<div class="sources">回答来源
    ${turn.sources.map(s => external(s.url, s.title)).join('')}</div>` : '';
  const label = motionFor(turn.gear) ? '三维演示' : '教程';
  const lesson = turn.gear ? button('find-course', `<span>查看 ${h(turn.gear)} ${label}</span>${icon('arrow')}`, 'lesson-link', turn.index) : '';
  return `${note}<p dir="auto">${h(turn.answer)}</p>${sources}${lesson}`;
}

const waiting = turn => !turn.answer && !turn.problem && !turn.draft;
const exchange = turn => `<article class="exchange">
  <div class="question"><span class="sr">我：</span><p dir="auto">${h(turn.question)}</p></div>
  <div class="reply${waiting(turn) ? ' waiting' : ''}">${logo}<div class="reply-content">${replyView(turn)}</div></div></article>`;

function signFirstReply(brand, from) {
  if (!from?.width || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const to = brand.getBoundingClientRect();
  if (!to.width) return;
  const dx = from.left + from.width / 2 - to.left - to.width / 2;
  const dy = from.top + from.height / 2 - to.top - to.height / 2;
  brand.animate?.([{ transform:`translate(${dx}px,${dy}px) scale(${from.width / to.width})` },
    { transform:'none' }], { duration:360, easing:'cubic-bezier(.22,.72,.22,1)' });
}

export function conversation({ verify, update, review, consent, warning }) {
  const turns = [];
  let active, record, scope = 0;
  let list, newer, position = 0, pinned = true;

  const atBottom = () => list.scrollHeight - list.clientHeight - list.scrollTop <= 2;
  function remember() {
    position = list.scrollTop;
    pinned = atBottom();
    if (pinned) newer.hidden = true;
  }
  function revealReply() {
    const reply = list.lastElementChild.querySelector('.reply');
    // For a long reply, land on its first line rather than its last screen.
    list.scrollTop += reply.getBoundingClientRect().top - list.getBoundingClientRect().top - 8;
    newer.hidden = true;
    remember();
  }
  function draw(turn) {
    if (!list) return;
    const row = list.children[turn.index];
    const follow = atBottom();
    const origin = !row && !turn.index && list.closest('.home').querySelector('.greeting .brand').getBoundingClientRect();
    if (!turn.draft) update();
    if (!row) {
      list.insertAdjacentHTML('beforeend', exchange(turn));
      list.scrollTop = list.scrollHeight;
      if (origin) signFirstReply(list.firstElementChild.querySelector('.brand'), origin);
    } else {
      const before = row.getBoundingClientRect();
      const reply = row.querySelector('.reply');
      const pending = waiting(turn);
      // A fast answer can arrive while the signature is still crossing the text area.
      if (!turn.index && !pending && reply.classList.contains('waiting')) {
        reply.querySelector('.brand').getAnimations?.()[0]?.finish();
      }
      reply.classList.toggle('waiting', pending);
      const preview = turn.draft && row.querySelector('[data-draft]');
      if (preview) preview.textContent = turn.draft;
      else row.querySelector('.reply-content').innerHTML = replyView(turn);
      if (row === list.lastElementChild && follow) revealReply();
      else if (before.bottom <= list.getBoundingClientRect().top) list.scrollTop += row.offsetHeight - before.height;
      else if (row === list.lastElementChild && turn.answer) newer.hidden = false;
    }
    remember();
  }

  function mount(root) {
    list = root.querySelector('.messages');
    newer = root.querySelector('.new-reply');
    list.innerHTML = turns.map(exchange).join('');
    list.scrollTop = pinned ? list.scrollHeight : position;
    list.addEventListener('scroll', remember);
    const resize = new ResizeObserver(() => {
      if (pinned) list.scrollTop = list.scrollHeight;
    });
    resize.observe(list);
    return () => {
      resize.disconnect();
      list.removeEventListener('scroll', remember);
      remember();
      list = newer = null;
      cancel('离开首页，已取消。');
    };
  }

  function cancel(message = '已取消。') {
    if (!active) return;
    const { controller, turn } = active;
    active = null;
    controller.abort();
    turn.draft = '';
    turn.problem = message;
    turn.cancelled = true;
    draw(turn);
  }
  function clear() {
    cancel();
    record = null;
    turns.length = 0;
    scope++;
    position = 0;
    pinned = true;
    if (list) {
      list.replaceChildren();
      newer.hidden = true;
      update();
    }
  }

  function resume(saved) {
    clear();
    record = { id:saved.id, updated:saved.updated };
    const allowed = saved.consent && saved.consent === consent();
    for (const { question, answer, inScope } of saved.turns) {
      turns.push({ question, answer, index:turns.length, sources:[],
        scope:allowed && inScope === true ? scope : null });
    }
  }

  async function send(question, retry) {
    if (active || (retry && (!retry.problem || turns[retry.index] !== retry))) return;
    const turn = retry || { question, index:turns.length };
    if (!retry) turns.push(turn);
    turn.problem = turn.note = turn.draft = '';
    turn.cancelled = false;
    const controller = new AbortController();
    const { signal } = controller;
    active = { turn, controller };
    draw(turn);
    let reselect = false;
    try {
      const status = await verify(signal);
      signal.throwIfAborted();
      if (!status) {
        turn.problem = '发送范围已改变，问题未发送。';
        reselect = true;
      } else {
        const previous = turns.slice(0, turn.index).filter(t => t.scope === scope && t.answer);
        const body = askQuery(status, turn.question, previous);
        if (supportsContext(status) && previous.length && !body.history) {
          turn.note = '最近一轮过长，本次未附带上文。';
          draw(turn);
        }
        let queued = false;
        const result = await request('ask', body, signal, draft => {
          if (signal.aborted) return;
          turn.draft = draft;
          if (!list || queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            if (!signal.aborted && turn.draft) draw(turn);
          });
        });
        signal.throwIfAborted();
        Object.assign(turn, answer(result), { scope });
      }
    } catch (error) {
      if (signal.aborted) return;
      if (error.code === 'CHAT_CONTEXT_UNAVAILABLE' || error.code === 'CONSENT_REQUIRED') scope++;
      turn.problem = error.message;
    }
    turn.draft = '';
    active = null;
    if (turn.answer && consent) {
      try {
        record = saveChat(record, turns, scope, consent());
      } catch (error) {
        if (error instanceof ChatRecordError) warning(`${error.message}本次回答未保存。`);
        else if (error instanceof SyntaxError || ['SecurityError', 'QuotaExceededError'].includes(error.name)) {
          warning('历史对话未保存，请检查记录、浏览器存储权限或剩余空间。');
        } else throw error;
      }
    }
    draw(turn);
    if (reselect) review(turn);
  }

  return {
    turns, mount, send, cancel, clear, resume, revealReply,
    get id() { return record?.id; },
    get busy() { return Boolean(active); },
    inScope:turn => turn.scope === scope,
    forgetContext() { scope++; }
  };
}
