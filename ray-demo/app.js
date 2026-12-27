import { button, composer, errorLine, fitQuery, foot, h, heading, icon, logo, mountViewport, moveTab, openingMode, revealQuery, screen, tabs, top, clock } from './ui.js';
import { request, searchProvider, supportsContext, tutorialQuery } from './api.js';
import { conversation } from './chat.js';
import { deleteChat, isChatKey, listChats } from './chat-history.js';
import { activeTip, bookmark, course, courseScreen, lessonIntent, mountPuller, refreshLesson, searchScope,
  switchVisual, tutorials, updateTip } from './courses.js';
import { library, libraryScreen } from './library.js';
import { journalScreen, mountJournal } from './journal.js';
import { motionFor } from './motion-catalog.js';
import { captureScreen, identifyScreen, mountPhoto, photoView, recognition, thumbOption, zoomPhoto } from './photo.js';
import { cameraScreen, mountCamera, preparePhoto } from './media.js';
import { studio } from './studio.js';
import { loadTheme } from './theme.js';
import { mountPersonalization, personalization } from './personalize.js';

const app = document.querySelector('#app');
const panel = document.querySelector('#panel');
const live = document.querySelector('#live');
const warning = document.querySelector('#storage-warning');
const store = library(message => {
  warning.textContent = message;
  warning.hidden = !message;
});
let service, statusError, timer, pending, dispose, disposePanel, choices;
let themeSaved = false;
let themeCover, themeFrame;
let scene, disposeVideo, sheet;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let statusId = 0;
let draft = '';
const libraryEntry = location.search === '?tab=library';
let token = Date.now(), stack = [{ name:libraryEntry ? 'library' : rootTab(history.state) }], at = 0;
if (stack[0].name === 'journal') stack[0].date = history.state.journalDate;
const current = () => stack[at];
const chat = conversation({
  verify:signal => checkTextMode('ask', signal), update:updateHomeSource,
  consent:() => store.textMode(service) === 'ask' ? store.state.chatConsent || store.state.textChoice : null,
  warning:notice,
  review:turn => chooseTextMode(turn.question, turn)
});
const videos = studio({
  go, replace, render:renderVideo, work, showError, prompt,
  status:() => service, reduced:() => store.state.still || reducedMotion()
});

function notice(text) {
  clearTimeout(timer);
  live.textContent = text;
  live.hidden = !text;
  timer = setTimeout(() => { live.hidden = true; }, 4200);
}

function showError(message) {
  const line = (panel.open ? panel : app).querySelector('.error[role=alert]');
  if (!line) return notice(message);
  line.textContent = message;
  line.hidden = false;
  const input = line.closest('.ask')?.querySelector('#query');
  if (input) revealQuery(input);
  else line.scrollIntoView({ block:'nearest' });
}

let onDismiss;
function closePanel() {
  onDismiss = null;
  pending?.abort();
  pending = null;
  disposePanel?.();
  disposePanel = null;
  choices = null;
  panel.close();
  panel.replaceChildren();
  panel.className = '';
  panel.style.removeProperty('--chat-list-start-x');
  panel.style.removeProperty('--chat-list-start-opacity');
}

function dismissPanel() {
  if (onDismiss) return onDismiss();
  if (!panel.classList.contains('chat-list') || store.state.still || reducedMotion()) return closePanel();
  if (panel.classList.contains('chat-list-closing')) return;
  const { transform, opacity } = getComputedStyle(panel);
  panel.style.setProperty('--chat-list-start-x', transform);
  panel.style.setProperty('--chat-list-start-opacity', opacity);
  panel.classList.add('chat-list-closing');
}

function prompt(title, content, actions = [], variant = '', dismiss = null) {
  closePanel();
  onDismiss = dismiss;
  choices = actions;
  if (variant) panel.classList.add(variant);
  panel.innerHTML = `<div class="panel-head"><h2 id="panel-title">${h(title)}</h2>
    ${button('dismiss', icon('close'), '', '', 'aria-label="关闭"')}</div>
    <div class="group">${content}</div>${errorLine()}
    <div class="panel-actions">${button('dismiss', '取消', 'subtle')}${actions.map(([label,, cls], i) =>
      button('choice', h(label), cls || 'action', i)).join('')}</div>`;
  panel.showModal();
}

panel.addEventListener('cancel', event => { event.preventDefault(); dismissPanel(); });
for (const type of ['animationend', 'animationcancel']) {
  panel.addEventListener(type, event => {
    if (event.target === panel && event.animationName === 'chat-list-exit' &&
        panel.classList.contains('chat-list-closing')) closePanel();
  });
}
panel.addEventListener('click', event => {
  if (panel.classList.contains('chat-list-closing')) return;
  if (event.target === panel && panel.matches('.chat-list, .journal-day-panel, .journal-period-panel')) {
    const bounds = panel.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dismissPanel();
    return;
  }
  const target = event.target.closest('[data-a]');
  if (!target) return;
  if (target.dataset.a === 'dismiss') dismissPanel();
  if (target.dataset.a === 'choice') {
    const action = choices[Number(target.dataset.v)][1];
    const fields = Object.fromEntries(Array.from(panel.querySelectorAll('input'), i => [i.name, i.value]));
    if (action(fields) !== false && panel.contains(target)) closePanel();
  }
});

async function work(title, run, success, failed = showError) {
  if (pending) return;
  const owner = current();
  const controller = new AbortController();
  prompt(title, '<progress max="1"></progress><small role="status">可以取消，取消不会清空当前选择。</small>');
  pending = controller;
  const update = (message, fraction) => {
    if (pending !== controller) return;
    panel.querySelector('small').textContent = message;
    if (Number.isFinite(fraction)) panel.querySelector('progress').value = fraction;
  };
  let result;
  try {
    result = await run(controller.signal, update);
  } catch (error) {
    if (controller.signal.aborted || current() !== owner) return;
    pending = null;
    closePanel();
    failed(error.message, error);
    return;
  }
  if (controller.signal.aborted || current() !== owner) return;
  pending = null;
  closePanel();
  success(result);
}

const searchLabel = () => service?.searchProvider === 'catalog' ? 'Wger 公开动作目录' :
  service?.searchProvider === 'copilot' ? 'Copilot 联网检索' : '';
const nameLabel = () => service?.searchProvider === 'catalog' ? '按名称匹配' :
  service?.searchProvider === 'copilot' ? '只按名称搜' : '按名称查找';
const modeLabel = mode => mode === 'ask' ? '问 Ray' : mode === 'name' ? nameLabel() : '查找方式';
const statusText = () => service ? '公开演示 · 本机功能 · AI 未开放' :
  statusError || '正在检查服务';
function nameNotice() {
  const first = '优先打开匹配的三维演示。未匹配时，';
  if (service?.searchProvider === 'catalog') return first + '名称只发给 Ray 匹配公开目录，Wger 不会收到你的输入。';
  if (service?.searchProvider === 'copilot') return first + '按名称查找只把器械名交给 Copilot 联网检索。';
  return first + '可手动查找，不会自动访问外站。';
}
function updateTextModeRow() {
  const row = app.querySelector('[data-a="text-mode"]');
  const mode = store.textMode(service);
  const detail = mode === 'ask' && !supportsContext(service) ? '仅单轮' : searchLabel();
  row.disabled = service === undefined;
  row.setAttribute('aria-haspopup', 'dialog');
  row.querySelector('small').textContent = row.disabled ? '正在检查服务' :
    [mode ? modeLabel(mode) : '未选择', detail].filter(Boolean).join(' · ');
}
function updateHomeSource() {
  const mode = store.textMode(service);
  const chatting = chat.turns.length > 0;
  app.querySelector('.home').classList.toggle('chatting', chatting);
  const byName = mode === 'name' || (service?.searchProvider === 'catalog' && !service.ai);
  app.querySelector('[data-question]').textContent = byName ? '输入器械名' :
    chatting && mode === 'ask' ? '继续问 Ray' : '输入器械名或问题';
  const input = app.querySelector('#query');
  const hint = byName ? 'search' : 'send';
  if (input.enterKeyHint !== hint) input.enterKeyHint = hint;
  input.form.setAttribute('aria-label', byName ? nameLabel() : '问 Ray');
  const send = app.querySelector('.send');
  send.setAttribute('aria-label', byName ? nameLabel() : '问 Ray');
  send.disabled = chat.busy;
  if (send.hidden !== chat.busy) {
    const stop = app.querySelector('.stop');
    send.hidden = chat.busy;
    stop.hidden = !chat.busy;
    if (!reducedMotion()) (chat.busy ? stop : send).firstElementChild.animate?.(
      [{ opacity:.35, transform:'scale(.6)' }, { opacity:1, transform:'none' }], { duration:150, easing:'ease-out' });
  }
}
async function refreshStatus(signal) {
  const id = ++statusId;
  try {
    const result = await request('status', undefined, signal);
    if (signal?.aborted || id !== statusId) return;
    if (typeof result.ai !== 'boolean' || typeof result.search !== 'boolean') throw new Error('服务状态格式有误。');
    service = { ...result, searchProvider:searchProvider(result) };
    if (store.state.textChoice && !store.textMode(service)) chat.forgetContext();
    statusError = '';
  } catch (error) {
    if (signal?.aborted || id !== statusId) return;
    service = null;
    statusError = error.message;
  }
  if (current().name === 'home') updateHomeSource();
  if (['me', 'capture'].includes(current().name) && !panel.open) render();
  return service;
}

function home() {
  return screen(`<header class="tools">
    ${button('chat-history', icon('history'), 'chat-history', '', 'aria-label="历史对话" aria-haspopup="dialog" title="历史对话"')}
    <div>${button('new-chat', icon('plus') + '新对话', 'new-chat small')}${button('privacy', icon('lock'), '', '', 'aria-label="隐私与记录"')}</div></header>
    <div class="greeting"><h1>${logo}<span>输入器械名，学动作。</span></h1><p class="demo-label">公开演示 · 无需登录 · 本机体验</p><a class="demo-motion" href="assets/motion/index.html?v=20261223-proportions">体验三维动作库 ↗</a></div>
    <div class="conversation">
      <div class="messages" role="log" aria-label="与 Ray 的对话" tabindex="0"></div>
      ${button('latest', '看新回复' + icon('down'), 'new-reply', '', 'hidden')}
    </div>
    ${composer(draft, true)}`, tabs('home'), 'home');
}

function page(v) {
  switch (v.name) {
    case 'home': return home();
    case 'journal': return journalScreen();
    case 'personalize': return personalization();
    case 'capture': return captureScreen(v, service?.ai);
    case 'camera': return cameraScreen(v.mode);
    case 'identify': return identifyScreen(v, nameNotice());
    case 'rename':
      return screen(`${top(v.old ? '纠正本次识别' : '输入器械名', '')}
        ${heading('按名称找教程', `${nameNotice()}不发送照片。`)}
        ${v.photo ? photoView(v.photo) : ''}${composer(v.query)}
        <div class="pad space">${v.photo?.thumb ? thumbOption(v.thumb) : ''}
          <small>${v.old ? '新名称确认后只移除本次误加的空记录。已有学习记录不受影响。' : '确认的名称会记入本机学习库。'}</small></div>
        ${foot(button('back', '取消', 'link') + button('photo', icon('camera') + '拍照认器械', 'subtle'))}`, '', 'naming');
    case 'course': return courseScreen(v);
    case 'drawer': return courseScreen(v.course);
    case 'studio': return videos.screen(v);
    default: return libraryScreen(v, store, statusText());
  }
}

function visiblePhoto(v) {
  return v.photo || v.search?.photo || v.course?.search.photo;
}
function capture() {
  const v = current();
  v.scroll = app.querySelector('.scroll')?.scrollTop || 0;
  if (v.name === 'drawer') {
    const pos = app.querySelector('.scroller').scrollTop;
    if (v.filtering) v.filterScroll = pos;
    else v.course.listScroll = pos;
  }
  const focus = document.activeElement;
  if (app.contains(focus) && focus.dataset.a) v.focus = [focus.dataset.a, focus.dataset.v];
}
function detach() {
  sheet?.dispose();
  dispose?.();
  scene?.dispose();
  disposeVideo?.();
  dispose = scene = disposeVideo = sheet = null;
}
function switchTabPage(previous, direction, content) {
  const outgoing = previous.closest('.screen');
  const nav = previous.parentElement;
  const height = nav.offsetHeight;
  outgoing.inert = true;
  outgoing.classList.add('tab-exit');
  app.insertAdjacentHTML('afterbegin', content);
  moveTab(previous, app.querySelector('.tab[aria-current]'));
  nav.remove();
  outgoing.style.paddingBottom = `${height}px`;

  const incoming = app.firstElementChild.querySelector('.scroll');
  incoming.animate([
    { opacity:0, transform:`translateX(${direction * 12}%)` },
    { opacity:1, transform:'none' }
  ], { delay:85, duration:265, easing:'cubic-bezier(.22,.72,.24,1)', fill:'backwards' });
  const leaving = outgoing.querySelector('.scroll');
  const { opacity, transform } = getComputedStyle(leaving);
  const exit = leaving.animate([
    { opacity, transform },
    { opacity:0, transform:`translateX(${-direction * 7}%)` }
  ], { duration:110, easing:'ease-out', fill:'forwards' });
  exit.onfinish = exit.oncancel = () => outgoing.remove();
}
function render(restore = false) {
  closePanel();
  const v = current();
  const drawer = v.name === 'drawer';
  const pageView = drawer ? v.course : v;
  // A history step for the sheet should not become a navigation for the media.
  if (sheet?.course === pageView && sheet.open !== drawer) return sheet.show(drawer ? v : null);
  detach();
  if (restore && v.name === 'course' && v.item) {
    const saved = store.opened(v.search.gear, v.item.url);
    if (saved) {
      v.chapter = saved.chapter;
      v.position = saved.position;
      v.unavailable = saved.unavailable;
    }
  }
  app.querySelector('.tab-exit')?.remove();
  const previousTab = store.state.still || reducedMotion() ? null : app.querySelector('.tab[aria-current]');
  const tabs = previousTab ? Array.from(previousTab.parentElement.children) : [];
  const nextIndex = tabs.findIndex(tab => tab.dataset.v === v.name);
  const content = page(v);
  if (nextIndex >= 0 && previousTab !== tabs[nextIndex] && app.animate) {
    switchTabPage(previousTab, Math.sign(nextIndex - tabs.indexOf(previousTab)), content);
  } else {
    app.innerHTML = content;
    if (previousTab) moveTab(previousTab, app.querySelector('.tab[aria-current]'));
  }
  if (v.name === 'me') updateTextModeRow();
  if (v.name === 'journal') {
    dispose = mountJournal(app, v, {
      panel, prompt, closePanel, showError, reduced:() => store.state.still || reducedMotion(),
      remember:() => history.replaceState(state(), '')
    });
  }
  if (v.name === 'personalize') mountPersonalization(app, () => leaveWithSavedTheme(v));
  if (v.name === 'home') {
    updateHomeSource();
    fitQuery(app.querySelector('#query'));
    dispose = chat.mount(app);
  }
  const photo = visiblePhoto(v);
  const canvas = app.querySelector('.photo-zone canvas');
  if (photo && canvas) scene = mountPhoto(canvas, photo, false, activeTip(pageView));
  if (v.name === 'camera' && v.start) {
    v.start = false;
    dispose = mountCamera(app, v.mode, (file, seconds) => {
      if (v.mode === 'image') replace({ ...v.target, photo:file });
      else videos.load(v.target, file, seconds, true);
    }, showError);
  } else if (v.name === 'camera') {
    app.querySelector('[role=status]').textContent = '相机已关闭，请返回后重新开启。';
  } else if (v.name === 'studio' || (pageView.name === 'course' && pageView.opened)) {
    disposeVideo = videos.mount(app, pageView);
  }
  const scroll = app.querySelector('.scroll');
  if (scroll) scroll.scrollTop = pageView.scroll || 0;
  if (v.name === 'course' && !restore && !v.opened && v.focusIndex >= 0) {
    app.querySelector('.current-tip')?.scrollIntoView({ block:'nearest' });
  }
  if (pageView.name === 'course' && pageView.item) {
    sheet = mountPuller(app, pageView, () => openDrawer(false), notice);
    if (drawer) sheet.show(v, false);
  }
  const focus = restore && v.focus && Array.from(app.querySelectorAll('[data-a]')).find(el =>
    el.dataset.a === v.focus[0] && el.dataset.v === v.focus[1]);
  (focus || (drawer && app.querySelector('.puller')) || app).focus({ preventScroll:true });
  const section = app.firstElementChild.querySelector('.tools strong,.root-title')?.textContent ||
    (v.search || drawer ? '教程' : '健身学习助手');
  document.title = `${section} · Ray`;
}
function rootTab(entry) {
  return entry?.at === 0 && ['library', 'journal', 'me'].includes(entry.tab) ? entry.tab : 'home';
}
function state() {
  // Keep the root tab when a cross-document Back reloads Ray without its in-memory stack.
  if (!at && current().name === 'journal') return { ray:token, at, tab:'journal', journalDate:current().date };
  return at === 0 ? { ray:token, at, tab:current().name } : { ray:token, at };
}
function go(next) {
  stopThemeReveal();
  capture();
  stack.splice(++at, Infinity, next);
  history.pushState(state(), '');
  render();
}
function replace(next) {
  stopThemeReveal();
  stack[at] = next;
  history.replaceState(state(), '');
  render();
}
function back() {
  if (panel.open) closePanel();
  else if (at) history.back();
  else replace({ name:'home' });
}
function clearChat() {
  draft = '';
  chat.clear();
  if (current().name === 'home') clearQuery(app.querySelector('#query'));
}
function showChats() {
  let records;
  try {
    records = listChats();
  } catch (error) {
    if (error.name !== 'SecurityError') throw error;
    return notice('无法读取历史对话，请检查浏览器的站点存储权限。');
  }
  const rows = records.map(({ id, updated, turns }, index) => {
    const title = turns[0]?.question || '此记录无法读取';
    const date = new Date(updated).toLocaleString('zh-CN', { month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit' });
    const note = turns.length ? `${id === chat.id ? '当前 · ' : ''}${date} · ${turns.length} 轮` : '可删除此记录';
    return `<div class="chat-record">
      ${button('open-chat', `<strong>${h(title)}</strong><small>${note}</small>`, 'chat-title', index, turns.length ? '' : 'disabled')}
      ${button('delete-chat', '删除', 'small muted', index, `aria-label="删除对话：${h(title.slice(0, 30))}"`)}</div>`;
  }).join('');
  prompt('历史对话', `<small>仅保存在当前浏览器。打开不会发送消息，继续提问时按原授权使用本段对话。</small>
    <div class="chat-records">${rows || '<p>还没有历史对话。问 Ray 并收到完整回答后，会显示在这里。</p>'}</div>`,
    [], 'chat-list');
  panel.classList.toggle('chat-list-static', store.state.still);
  panel.querySelector('.chat-records').addEventListener('click', event => {
    if (panel.classList.contains('chat-list-closing')) return;
    const target = event.target.closest('button');
    if (!target) return;
    const saved = records[Number(target.dataset.v)];
    if (target.dataset.a === 'delete-chat') {
      return prompt('删除这段对话？', `<p>将从当前浏览器删除${saved.turns.length} 轮问答，无法撤销。</p>`,
        [['确定删除', () => {
          try {
            deleteChat(saved.id);
          } catch (error) {
            if (error.name !== 'SecurityError') throw error;
            showError('未能删除，请检查站点存储权限。');
            return false;
          }
          if (chat.id === saved.id) chat.clear();
          showChats();
        }, 'danger']]);
    }
    if (chat.id === saved.id) return dismissPanel();
    const open = () => {
      draft = '';
      chat.resume(saved);
      render();
      if (store.textMode(service) === 'name') notice('当前按名称查找。要继续对话，请在「我的 → 文字查找方式」改选「问 Ray」。');
    };
    if (draft.trim()) return prompt('切换对话？', '<p>当前未发送的草稿会被清除。</p>', [['切换对话', open]]);
    open();
  });
}
function end(name = 'home', clear = false) {
  if (clear) clearChat();
  token++;
  at = 0;
  stack = [];
  replace({ name });
}
function stopThemeReveal() {
  cancelAnimationFrame(themeFrame);
  themeCover?.remove();
  themeCover = null;
}
function animateThemeCircle(view, selector, outward, done) {
  const cover = themeCover;
  app.querySelector(selector)?.scrollIntoView({ block:'nearest' });
  let started;
  const draw = now => {
    if (current() !== view) return stopThemeReveal();
    const dot = app.querySelector(selector)?.getBoundingClientRect();
    if (!dot?.width || reducedMotion()) {
      stopThemeReveal();
      return done();
    }
    const { left, top, width, height } = cover.getBoundingClientRect();
    const x = dot.left + dot.width / 2 - left;
    const y = dot.top + dot.height / 2 - top;
    const full = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 1;
    started ??= now;
    const progress = Math.max(0, Math.min(1, (now - started) / (outward ? 390 : 650)));
    const amount = outward ? 1 - (1 - progress) ** 2.4 : (1 - progress) ** 2.4;
    const radius = dot.width / 2 + (full - dot.width / 2) * amount;
    cover.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
    if (progress === 1) done();
    else themeFrame = requestAnimationFrame(draw);
  };
  if (outward) draw(performance.now());
  else themeFrame = requestAnimationFrame(draw);
}
function leaveWithSavedTheme(view) {
  stopThemeReveal();
  const exit = () => {
    // Keep the viewport covered during the history step, then reuse the same layer.
    if (themeCover) themeCover.style.clipPath = 'none';
    themeSaved = true;
    back();
  };
  if (store.state.still || reducedMotion() || !CSS.supports('clip-path', 'circle(10px at 10px 10px)')) return exit();
  themeCover = document.createElement('div');
  themeCover.className = 'theme-reveal';
  themeCover.setAttribute('aria-hidden', 'true');
  document.body.append(themeCover);
  animateThemeCircle(view, '.color-plane > span', true, exit);
}
window.addEventListener('popstate', event => {
  const savedTheme = themeSaved;
  themeSaved = false;
  capture();
  if (event.state?.ray !== token || !stack[event.state.at]) {
    stopThemeReveal();
    return end(rootTab(event.state));
  }
  at = event.state.at;
  render(true);
  if (savedTheme && current().name === 'me') {
    if (themeCover) animateThemeCircle(current(), '[data-a="personalize"] .swatch', false, stopThemeReveal);
    notice('主题色已保存。');
  } else stopThemeReveal();
});
window.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || panel.open) return;
  if (current().name === 'drawer') back();
  else if (!event.isComposing) closeMedia();
});
window.addEventListener('storage', event => {
  if (isChatKey(event.key) || event.key === null) {
    if (chat.id && (event.key === null || (isChatKey(event.key, chat.id) && !event.newValue))) {
      chat.clear();
      notice('这段对话已在其他页面删除。');
    }
    if (panel.classList.contains('chat-list')) showChats();
  }
  if (event.key === store.key || event.key === null) {
    const revoked = store.checkTextChoice(event.newValue);
    if (revoked) {
      chat.forgetContext();
      chat.cancel('其他页面已更改文字选择，本次已取消。');
      if (current().name === 'home' || panel.classList.contains('text-mode')) closePanel();
      if (current().name === 'me') updateTextModeRow();
    }
    if (current().name === 'home') updateHomeSource();
    notice(revoked ? '其他页面更改了文字选择。请重新选择后再发送。' : '其他页面更改了学习库。请刷新以同步。');
  }
});
window.addEventListener('pagehide', () => {
  themeSaved = false;
  stopThemeReveal();
  closePanel();
  clearChat();
  detach();
});
window.addEventListener('pageshow', event => {
  if (event.persisted) { render(true); refreshStatus(); }
});

async function submitQuestion(text) {
  const motion = motionFor(text);
  if (motion) return openMotion(motion);
  if (service === undefined) {
    const input = app.querySelector('#query');
    app.querySelector('.send').disabled = true;
    await initialStatus;
    if (!input.isConnected || input.value.trim() !== text || panel.open) return;
  }
  const mode = store.textMode(service);
  if (mode) return sendQuestion(text, mode);
  chooseTextMode(text);
}

function chooseTextMode(text, retry) {
  const status = service;
  const provider = status?.searchProvider;
  const mode = store.textMode(status);
  const choose = next => {
    closePanel();
    chat.cancel('文字选择已改变，本次已取消。');
    chat.forgetContext();
    if (status || store.state.textChoice) store.setTextMode(next, status);
    if (current().name === 'me') updateTextModeRow();
    else updateHomeSource();
    if (text) sendQuestion(text, next, retry);
  };
  const actions = [];
  if (!text && store.state.textChoice) actions.push(['撤回选择', () => choose(null), 'link']);
  if (!retry && (text || (status && mode !== 'name'))) {
    actions.push([nameLabel(), () => choose('name'), status?.ai && mode !== 'ask' ? 'link' : 'action']);
  }
  if (status?.ai && mode !== 'ask') actions.push(['同意，问 Ray', () => choose('ask')]);
  if ((!status && !text) || (retry && !status?.ai)) actions.push(['重新检查', () => { refreshStatus(); }]);
  const ai = !status?.ai ? '公开演示未开放 AI。' :
    `问 Ray 会把问题发给 AI${status.provider ? `（${h(status.provider)}）` : ''}解答，` +
    (provider === 'copilot' ? '并允许 Copilot 用本次问题或器械名进行全网检索。' : '不做全网检索。') +
    (supportsContext(status) ? '追问时会一并发送本次对话最近至多 4 组成功问答，不含来源、媒体或草稿。' :
      '当前服务仅支持单轮，追问请补充背景。');
  const nextTime = status?.ai || provider ? '之后提交文字将按此方式直接发送。' : '之后直接进入手动查找，不自动外发。';
  const remember = status ? `${store.blocked ? '仅本页' : '本浏览器'}会记住你的选择，${nextTime}可在「我的 → 文字查找方式」更改或撤回。` :
    '服务未就绪，暂不保存发送方式。';
  prompt(text ? '选择如何查找' : '文字查找方式', `<p class="prose">${text ? h(text) : `当前：${mode ? modeLabel(mode) : '未选择'}。更改设置不会发送当前输入。`}</p>
    ${provider ? `<small>${searchScope(provider)}${nameNotice()}</small>` : `<p class="error">${nameNotice()}</p>`}
    <small>${ai}完整文字问答保存在本浏览器，可从首页左上角删除。确认的器械名会记入本机学习库。请勿包含个人信息。</small>
    <p>${remember}</p>`, actions);
  panel.classList.add('text-mode');
}

async function checkTextMode(mode, signal) {
  const choice = store.state.textChoice;
  const status = await refreshStatus(signal);
  signal.throwIfAborted();
  if (!status) throw new Error(statusError || '未能核对服务，请重试。');
  if (store.checkTextChoice()) {
    chat.forgetContext();
    updateHomeSource();
  }
  return choice === store.state.textChoice && store.textMode(status) === mode ? status : null;
}

function clearQuery(input) {
  input.value = '';
  input.dispatchEvent(new Event('input', { bubbles:true }));
}
function sendQuestion(text, mode, retry) {
  if (mode === 'name') return text.length <= 80 ?
    search({ ...lessonIntent(text), unconfirmed:true }, service && (signal => checkTextMode('name', signal))) :
    go({ name:'rename', query:'' });
  if (!retry) {
    const input = app.querySelector('#query');
    if (input.value.trim() === text) clearQuery(input);
    input.focus({ preventScroll:true });
  }
  return chat.send(text, retry);
}

function openMotion(motion, { photo, thumb, old } = {}) {
  const prior = store.state.records.find(r => motionFor(r.name) === motion);
  store.search(prior?.name || motion.title, thumb && photo?.thumb, old);
  location.assign(motion.href);
}

function search(input, check) {
  const { gear, photo, thumb, old } = input;
  const motion = motionFor(gear);
  if (motion) return openMotion(motion, input);
  const provider = service?.searchProvider;
  const result = { gear, photo, focus:input.focus, searchProvider:provider, filters:{}, items:[] };
  const finish = () => {
    if (!input.unconfirmed && (!result.failure || input.confirmed)) {
      result.created = store.search(gear, thumb && photo?.thumb, old, Boolean(result.failure));
    }
    const from = photo && result.items.length && !reducedMotion() &&
      app.querySelector('.identify .photo-zone')?.getBoundingClientRect();
    go(course(result, 0, store));
    if (from) {
      const target = app.querySelector('.lesson-photo');
      const to = target.getBoundingClientRect();
      target.animate?.([{ marginTop:`${from.top - to.top}px`, height:`${from.height}px` },
        { marginTop:'0px', height:`${to.height}px` }], { duration:340, easing:'cubic-bezier(.2,.76,.26,1)' });
    }
  };
  work(provider === 'catalog' ? '正在匹配公开动作目录' : '正在检索原教程', async signal => {
    if (check && !await check(signal)) return null;
    const query = tutorialQuery(service, gear);
    return tutorials(await request('tutorials', query, signal), provider);
  },
  items => {
    if (items === null) return input.fromChat ? searchAgain({ gear }) : chooseTextMode(gear);
    result.items = items;
    if (input.exclude) {
      result.items = items.filter(i => i.url !== input.exclude);
      if (!result.items.length) result.failure = '没有找到其他来源，请换个名称再试。';
    }
    finish();
  }, message => { result.failure = message; finish(); });
}
function searchAgain(v) {
  const lesson = v.course || v;
  const gear = lesson.gear || lesson.search.gear;
  if (motionFor(gear)) return search({ gear });
  const confirm = () => prompt('重新检索', `<p>${h(gear)}</p><small>${nameNotice()}不发送照片或历史。</small>`,
    [[service?.searchProvider ? '同意并检索' : '手动查找',
      () => search({ gear, focus:lesson.search?.focus, photo:lesson.search?.photo, exclude:lesson.unavailable && lesson.item?.url })]]);
  if (!service?.searchProvider) return work('正在检查服务', refreshStatus, confirm);
  confirm();
}
function identify(v) {
  if (!service?.ai) {
    return showError('公开演示未开放 AI 识别，照片未发送。可点「手动输入」查看已收录动作。');
  }
  const data = { image:v.photo.upload, question:v.plate ? '这张是铭牌近照，请按铭牌辨认器械。' : '这是一张整机照片，请核对可见部件。', consent:true };
  work('识别器械', async (signal, update) => {
    const progress = panel.querySelector('progress');
    progress.setAttribute('aria-labelledby', 'panel-title');
    update('正在上传照片…');
    const result = await request('identify', data, signal, fraction => {
      if (fraction < 1) return update(`正在上传照片 · ${Math.floor(fraction * 100)}%`, fraction);
      progress.removeAttribute('value');
      update('照片已上传，正在等待识别结果。取消等待不能撤回照片。');
    });
    return recognition(result);
  }, result => {
    // Plate coordinates belong to the plate, never to the earlier full machine.
    const photo = v.plate ? v.base : { ...v.photo, parts:result.parts, bounds:result.bounds };
    go({ name:'identify', result, photo, plate:v.plate, thumb:false });
  });
}
function openDrawer(filtering) {
  const v = current();
  if (v.name === 'drawer') {
    if (!filtering) return back();
    capture();
    v.filtering = !v.filtering;
    sheet.options(v);
  } else go({ name:'drawer', course:v, filtering });
}
function openLesson(search, index) {
  const view = course(search, index, store, true);
  const preview = current().course || current();
  if (preview.search === search && preview.index === index) view.activeTip = preview.activeTip;
  if (!view.unavailable) store.remember(search.gear, view.item, view);
  go(view);
}
function renderVideo() {
  const v = current().course || current();
  if (v.name !== 'course') return render();
  // A slow player must not close a bookmark dialog or reset the reader to the top.
  disposeVideo?.();
  refreshLesson(app, v, true, panel.open);
  disposeVideo = videos.mount(app, v);
  sheet.reflow();
}
function savePosition(v) {
  store.remember(v.search.gear, v.item, v);
  const video = app.querySelector('.lesson-player video');
  if (video && v.preview <= video.duration) video.currentTime = v.preview;
  refreshLesson(app, v, false);
}
function reopen(gear, item) {
  const thumb = store.find(gear)?.thumb;
  const photo = thumb && { data:thumb, parts:[], miniature:true };
  openLesson({ gear, filters:{}, items:[item], photo }, 0);
}
function manage(v, action, value) {
  switch (action) {
    case 'archive': return go({ name:'archive', gear:value });
    case 'reopen': return reopen(v.gear, store.find(v.gear).items[Number(value)]);
    case 'privacy': case 'prefs': case 'diet': case 'personalize': return go({ name:action });
    case 'setting':
      store.state[value] = !store.state[value];
      store.save();
      capture();
      return render(true);
    case 'status': return prompt('服务状态', `<p>${h(statusText())}</p>
      ${service?.searchProvider ? `<small>${searchScope(service.searchProvider)}${nameNotice()}</small>` : ''}
      <small>${service?.provider ? `AI 服务：${h(service.provider)}。` : ''}已配置不表示请求一定成功。照片和视频仅在本机预览和分析，不发送至服务器。</small>`,
    [['重新检查', () => { refreshStatus(); }]]);
    case 'end': return end('home', true);
    case 'delete': case 'clear': {
      const name = action === 'delete' ? v.gear : '';
      return prompt(name ? '删除这台器械？' : '清空学习库？',
        `<p>将删除${name ? `「${h(name)}」的` : '全部'}学习记录与缩略图，${name ? '' : '关闭当前对话、清除草稿，重置首页文字查找方式，'}并释放本次媒体。历史对话、日历手记和训练数据需单独删除。此操作不可撤销，不会改动系统相册。</p>`,
        [['确定删除', () => {
          if (!store.remove(name)) {
            showError('未能删除，请检查站点存储权限。');
            return false;
          }
          end('library', !name);
          notice('已从本机学习库删除。');
        }]]);
    }
    case 'logout': return prompt('退出登录？', '<p>当前对话将关闭，草稿和本次媒体将释放。此浏览器的历史对话、学习库、日历手记和训练数据不会自动删除。</p>',
      [['退出登录', () => work('正在退出', signal => request('logout', {}, signal), result => {
        if (result.ok !== true) return notice('退出未获确认，请重试。');
        end('home', true);
        location.replace('./');
      })]]);
  }
}

function toggleMedia(button) {
  const options = button.nextElementSibling;
  const open = options.hasAttribute('inert');
  button.setAttribute('aria-expanded', String(open));
  button.tabIndex = open ? -1 : 0;
  if (!open && options.contains(document.activeElement)) button.focus({ preventScroll:true });
  options.toggleAttribute('inert', !open);
  if (open && document.activeElement?.id !== 'query') options.firstElementChild.focus({ preventScroll:true });
}
function closeMedia(event) {
  const button = app.querySelector('.add-media[aria-expanded=true]');
  if (!button || (event && button.parentElement.contains(event.target))) return false;
  toggleMedia(button);
  return true;
}

function action(v, name, value, target) {
  switch (name) {
    case 'back': return back();
    case 'home': return end();
    case 'tab': if (v.name !== value) replace({ name:value }); return;
    case 'text-mode': return chooseTextMode();
    case 'chat-history': return chat.busy ? notice('请先等待回复或取消本次提问。') : showChats();
    case 'new-chat': return clearChat();
    case 'add-media': return toggleMedia(target);
    case 'latest': return chat.revealReply();
    case 'cancel-answer': return chat.cancel();
    case 'retry-answer': case 'find-course': {
      if (chat.busy) return notice('请先等待回复或取消本次提问。');
      const turn = chat.turns[Number(value)];
      if (name === 'retry-answer') {
        if (service && store.textMode(service) !== 'ask') return chooseTextMode(turn.question, turn);
        return chat.send(turn.question, turn);
      }
      return search({ ...lessonIntent(turn.gear, turn.question), unconfirmed:turn.gear === turn.question, fromChat:true },
        async signal => await checkTextMode('ask', signal) && chat.inScope(turn));
    }
    case 'erase': {
      const input = app.querySelector('#query');
      clearQuery(input);
      input.focus({ preventScroll:true });
      return;
    }
    case 'photo': case 'retake': return go({ name:'capture' });
    case 'plate': return go({ name:'capture', plate:true, base:visiblePhoto(v) });
    case 'camera': return go({ name:'camera', target:v, mode:value, start:true });
    case 'identify': return identify(v);
    case 'zoom': {
      const photo = visiblePhoto(v);
      const cleanup = zoomPhoto(panel, photo, activeTip(v));
      const previous = photo.manualBounds;
      disposePanel = () => {
        cleanup();
        const canvas = app.querySelector('.photo-zone canvas');
        if (canvas && previous !== photo.manualBounds) {
          scene?.dispose();
          scene = mountPhoto(canvas, photo, false, activeTip(v));
          if (v.name === 'course') updateTip(app, v, scene);
        }
      };
      return;
    }
    case 'accept':
      if (!v.result?.equipment) return showError('暂时无法确认器械，请补拍铭牌或重拍整机。');
      return search({ gear:v.result.equipment, photo:v.photo, thumb:v.thumb, confirmed:true });
    case 'rename': {
      const photo = v.base || visiblePhoto(v);
      return go({ name:'rename', old:v.search?.created, query:v.search?.gear || v.result?.equipment || '', concern:v.search?.focus,
        photo:photo && { ...photo, parts:[], bounds:null } });
    }
    case 'search-again': return searchAgain(v);
    case 'visual': return switchVisual(app, v, value === 'photo');
    case 'tip': {
      v.activeTip = v.showPhoto && v.activeTip === Number(value) ? -1 : Number(value);
      if (!v.showPhoto) switchVisual(app, v, true);
      updateTip(app, v, scene);
      const box = app.querySelector('.lesson-photo');
      const scroller = box.closest('.scroll');
      const frame = scroller.getBoundingClientRect();
      const shift = Math.min(box.getBoundingClientRect().top - frame.top,
        Math.max(0, target.getBoundingClientRect().bottom - frame.bottom + 8));
      if (shift) scroller.scrollBy({ top:shift, behavior:reducedMotion() ? 'instant' : 'smooth' });
      return;
    }
    case 'open-lesson': return openLesson(v.search, v.index);
    case 'course-link': return videos.start(null, 'link');
    case 'embed-video': case 'import-video': case 'open-player': case 'close-player': return videos.act(v, name, value);
    case 'drawer': return openDrawer(false);
    case 'filters': return openDrawer(true);
    case 'filter': case 'reset-filters': {
      capture();
      const { filters } = v.course.search;
      const group = target.dataset.group;
      if (name === 'reset-filters') v.course.search.filters = {};
      else if (filters[group] === value) delete filters[group];
      else filters[group] = value;
      v.course.listScroll = 0;
      return sheet.options(v);
    }
    case 'choose':
      if (v.course.opened && v.course.index === Number(value)) return back();
      return openLesson(v.course.search, Number(value));
    case 'chapter':
      if (v.chapter !== Number(value)) v.position = null;
      v.chapter = Number(value);
      v.preview = v.chapter;
      return savePosition(v);
    case 'bookmark': return prompt('手动记录位置', `<label class="group">看到的时间（分:秒）
      <input name="time" maxlength="7" placeholder="00:00" value="${Number.isFinite(v.preview ?? v.position) ? clock(v.preview ?? v.position) : ''}"></label>
      <small>仅供自己找回，不代表已播放。${v.item.durationSeconds ? `全长 ${clock(v.item.durationSeconds)}` : ''}</small>`,
    [['保存在本机', fields => {
      const pos = bookmark(fields.time, v.item.durationSeconds);
      if (pos === null) {
        showError('请使用 01:25 这样的格式，且不超过全长。');
        return false;
      }
      v.position = pos;
      v.preview = pos;
      v.chapter = v.item.chapters.filter(ch => ch.time <= pos).at(-1)?.time ?? null;
      savePosition(v);
    }]]);
    case 'lost': return prompt('原站暂时打不开', '<p>Ray 无法确认是下架、地区限制还是需要登录。可以标记为不可用，保留原记录并另找来源。</p>',
      [['标为打不开', () => {
        v.unavailable = true;
        store.remember(v.search.gear, v.item, v);
        render();
      }]]);
    case 'restore-source':
      v.unavailable = false;
      store.remember(v.search.gear, v.item, v);
      return render();
    case 'teach': return videos.start(v.name === 'course' && v.item ? v : null);
    default: return v.name === 'studio' ? videos.act(v, name, value) : manage(v, name, value);
  }
}

window.addEventListener('pointerdown', closeMedia);
window.addEventListener('focusin', closeMedia);
app.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  const editing = document.activeElement?.id === 'query';
  if ((editing && event.target.closest('.home .send,[data-a="cancel-answer"],.add-media')) ||
      ((editing || event.pointerType === 'touch') && event.target.closest('.media-options button'))) {
    // Keep focus and the mobile viewport in place until the option's click runs.
    event.preventDefault();
  }
});
app.addEventListener('click', event => {
  const v = current();
  const target = event.target.closest('[data-a],[data-original]');
  if (!target || pending) return;
  if (target.closest('.media-options')) closeMedia();
  if (target.hasAttribute('data-original')) {
    store.remember(v.search.gear, v.item, v);
    return;
  }
  action(v, target.dataset.a, target.dataset.v, target);
});
app.addEventListener('input', event => {
  const input = event.target;
  const v = current();
  if (input.id === 'query') {
    if (v.name === 'home') {
      closeMedia();
      draft = input.value;
      fitQuery(input);
    } else v.query = input.value;
    input.removeAttribute('aria-invalid');
    input.form.querySelector('.error').hidden = true;
  }
  if (input.name === 'thumb') v.thumb = input.checked;
});
app.addEventListener('compositionstart', event => {
  if (event.target.id === 'query') event.target.dataset.composing = 'true';
});
app.addEventListener('compositionend', event => {
  if (event.target.id === 'query') delete event.target.dataset.composing;
});
app.addEventListener('keydown', event => {
  const input = event.target;
  if (input.id !== 'query' || current().name !== 'home' || event.key !== 'Enter' || event.shiftKey ||
      event.isComposing || input.dataset.composing || event.keyCode === 229) return;
  event.preventDefault();
  if (!event.repeat && !closeMedia() && !input.form.querySelector('.send').disabled) input.form.requestSubmit();
});
app.addEventListener('change', event => {
  const input = event.target, file = input.files?.[0];
  if (!file || !input.dataset.file) return;
  input.value = '';
  const v = current();
  if (input.dataset.file === 'image') work('正在本机处理照片', () => preparePhoto(file), photo => {
    v.photo = photo;
    render();
  });
  else videos.load(v, file);
});
app.addEventListener('submit', event => {
  event.preventDefault();
  const input = event.target.querySelector('#query');
  if (!input || input.dataset.composing || pending || panel.open || event.target.querySelector('.send').disabled) return;
  const value = input.value.trim();
  if (!value || value.length > input.maxLength) {
    input.setAttribute('aria-invalid', 'true');
    input.focus({ preventScroll:true });
    return showError(value ? `请将文字精简到 ${input.maxLength} 字以内。` : '请输入器械名或问题。');
  }
  const v = current();
  if (v.name === 'home') submitQuestion(value);
  else search({ gear:value, focus:v.concern, old:v.old, photo:v.photo, thumb:v.thumb, confirmed:true });
});

loadTheme();
mountViewport(window);
history.replaceState(state(), '', libraryEntry ? location.pathname : undefined);
render();
const entryMode = current().name === 'home' && !store.state.still && !reducedMotion() && openingMode(window);
if (entryMode === 'login') {
  const root = document.documentElement;
  const brand = app.querySelector('.greeting .brand');
  const ink = document.getElementById('ray-ink');
  const wave = document.getElementById('login-wave');
  const compact = matchMedia('(pointer: coarse)').matches;
  const events = new AbortController();
  let frame, resize;
  const clearWave = () => {
    root.classList.remove('entering');
    document.body.classList.remove('login-circle');
    wave.setAttribute('hidden', '');
  };
  const finish = () => {
    events.abort();
    cancelAnimationFrame(frame);
    resize?.disconnect();
    clearWave();
    brand.classList.remove('awaiting-ink', 'signing', 'gliding');
    ink.classList.remove('writing');
  };
  const write = () => {
    if (events.signal.aborted || !brand.isConnected || reducedMotion()) return finish();
    if (!brand.getBoundingClientRect().width) return;
    resize.disconnect();
    brand.classList.remove('awaiting-ink');
    brand.classList.add(compact ? 'gliding' : 'signing');
    if (!compact) ink.classList.add('writing');
  };
  const complete = () => {
    if (events.signal.aborted || resize) return;
    clearWave();
    // Play on the live page once the keyboard no longer hides the mark.
    resize = new ResizeObserver(write);
    resize.observe(brand);
    write();
  };
  for (const type of ['keydown','pointerdown','pagehide','popstate']) {
    window.addEventListener(type, finish, { signal:events.signal });
  }
  for (const type of ['animationend','animationcancel']) {
    brand.addEventListener(type, event => {
      if (event.target === brand) finish();
    }, { signal:events.signal });
  }
  brand.classList.add('awaiting-ink');
  if (compact) {
    for (const type of ['animationend','animationcancel']) {
      app.addEventListener(type, event => {
        if (event.target === app && event.animationName === 'reveal-home') complete();
      }, { signal:events.signal });
    }
    document.body.classList.add('login-circle');
    if (getComputedStyle(app).animationName !== 'reveal-home') complete();
  } else {
    root.classList.add('entering');
    frame = requestAnimationFrame(start => {
      // A supported pagereveal event does not guarantee a running cross-document transition.
      const native = document.getAnimations?.().find(a => a.animationName === 'reveal-home');
      const local = () => {
        if (events.signal.aborted || reducedMotion()) return finish();
        cancelAnimationFrame(frame);
        root.classList.remove('entering');
        wave.removeAttribute('hidden');
        const reveal = wave.querySelector('.reveal');
        if (getComputedStyle(reveal).animationName !== 'reveal-home') return complete();
        reveal.addEventListener('animationend', complete, { signal:events.signal });
        reveal.addEventListener('animationcancel', complete, { signal:events.signal });
        // Resume rather than replay if a viewport change cancelled the native effect.
        if (native) {
          const elapsed = performance.now() - start;
          for (const animation of wave.getAnimations({ subtree:true })) animation.currentTime = elapsed;
        }
      };
      if (!native) return local();
      native.finished.then(complete, local);
    });
  }
}
if (entryMode === 'opening') {
  const dot = app.querySelector('.greeting .dot');
  const body = document.body;
  const events = new AbortController();
  let frame, previous;
  const finish = () => {
    cancelAnimationFrame(frame);
    events.abort();
    body.classList.remove('opening');
  };
  // Mobile browser chrome and late layout changes can move the mark during the reveal.
  const followDot = () => {
    const mark = dot?.getBoundingClientRect();
    if (!dot?.isConnected || current().name !== 'home') return finish();
    if (mark.width && (!previous || mark.left !== previous.left || mark.top !== previous.top || mark.width !== previous.width)) {
      body.style.setProperty('--x', `${mark.left + mark.width / 2}px`);
      body.style.setProperty('--y', `${mark.top + mark.height / 2}px`);
      body.style.setProperty('--radius', `${mark.width / 2}px`);
      previous = mark;
    }
    frame = requestAnimationFrame(followDot);
  };
  for (const type of ['keydown','pointerdown','pagehide','popstate']) {
    window.addEventListener(type, finish, { signal:events.signal });
  }
  body.addEventListener('animationend', event => {
    if (event.animationName === 'gather') cancelAnimationFrame(frame);
    if (event.animationName === 'arrive') finish();
  }, { signal:events.signal });
  body.addEventListener('animationcancel', event => {
    if (event.animationName === 'gather') finish();
  }, { signal:events.signal });
  body.classList.add('opening');
  followDot();
}
const initialStatus = refreshStatus();
