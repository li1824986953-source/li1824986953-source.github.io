export const h = value => String(value ?? '').replace(/[&<>"']/g, k =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k]);
export const icon = key => `<svg class="ico" aria-hidden="true"><use href="#i-${key}"/></svg>`;
export const logo = `<svg class="brand" viewBox="0 0 76 36" role="img" aria-label="Ray"><use href="#ray"/><circle class="dot" cx="38.3" cy="17.5" r="2.3"/></svg>`;
export const pressed = on => `aria-pressed="${Boolean(on)}"`;
export const button = (action, content, cls = '', value = '', attrs = '') =>
  `<button type="button" data-a="${action}" data-v="${h(value)}" class="${cls}" ${attrs}>${content}</button>`;
export const primary = (action, label, value = '', symbol = 'arrow') =>
  button(action, label + (symbol ? icon(symbol) : ''), 'action', value);
export const row = (action, label, note, value = '', art = '', end = icon('arrow')) =>
  button(action, `${art}<span class="rowtext"><strong>${h(label)}</strong>${note ? `<small>${h(note)}</small>` : ''}</span>${end}`, 'row', value);
export const top = (label, tools = button('home', '先到这', 'small')) =>
  `<header class="tools">${button('back', icon('left'), 'back', '', 'aria-label="返回"')}<strong>${h(label)}</strong><div>${tools}</div></header>`;
export const heading = (title, note = '', context = '') =>
  `<div class="reading">${context ? `<small>${h(context)}</small>` : ''}<h1>${h(title)}</h1>${note ? `<p>${h(note)}</p>` : ''}</div>`;
export const foot = html => `<footer class="foot">${html}</footer>`;
export const screen = (content, pinned = '', cls = '') =>
  `<div class="screen ${cls}"><div class="scroll"><div class="stack">${content}</div></div>${pinned}</div>`;
export const errorLine = text => `<p class="error" role="alert"${text ? '' : ' hidden'}>${h(text)}</p>`;
export const digits = text => `<span class="digits">${h(text)}</span>`;

export function revealQuery(input) {
  const scroll = input.closest('.scroll');
  const { top, bottom } = scroll.getBoundingClientRect();
  const start = input.form.getBoundingClientRect().top;
  const end = input.getBoundingClientRect().bottom;
  // Keep the error above the field visible when it fits, without scrolling the document.
  const shift = Math.max(end - bottom + 8, Math.min(0, start - top));
  if (shift) scroll.scrollTop += shift;
}

export function openingMode(win) {
  const entry = win.performance.getEntriesByType('navigation')[0];
  if (entry?.type === 'back_forward') return null;
  if (entry?.type === 'reload') return 'opening';
  // Some mobile browsers omit the redirect count after a native form POST.
  const sources = [win.document.referrer, win.navigation?.activation?.from?.url];
  const fromLogin = sources.some(url => url?.split(/[?#]/, 1)[0] === `${win.location.origin}/login`);
  return entry?.redirectCount || fromLogin ? 'login' : 'opening';
}

export function mountViewport(win) {
  const viewport = win.visualViewport;
  if (!viewport) return;
  const root = win.document.documentElement;
  let frame;
  function fit() {
    frame = null;
    const { height, offsetTop, scale } = viewport;
    if (scale !== 1 || height <= 0) return;
    // iOS may pan the visible area after the keyboard has already resized it.
    const covered = Math.max(0, root.clientHeight - height);
    const top = Math.min(covered, Math.max(0, offsetTop));
    root.style.setProperty('--viewport', `${height}px`);
    root.style.setProperty('--viewport-top', `${top}px`);
    root.style.setProperty('--viewport-bottom', `${covered - top}px`);
    const input = win.document.activeElement;
    if (input?.id === 'query') revealQuery(input);
  }
  function schedule() {
    if (frame == null) frame = win.requestAnimationFrame(fit);
  }
  for (const target of [win, viewport]) {
    target.addEventListener('resize', schedule);
    target.addEventListener('scroll', schedule);
  }
  win.addEventListener('pageshow', schedule);
  win.addEventListener('focusin', schedule);
  win.addEventListener('focusout', schedule);
  fit();
}

export function clock(seconds, precise = false) {
  if (!Number.isFinite(seconds) || seconds < 0) return '时长未知';
  const tenths = precise ? Math.round(seconds * 10) : Math.floor(seconds) * 10;
  const mm = String(Math.floor(tenths / 600)).padStart(2, '0');
  const ss = String(Math.floor(tenths / 10) % 60).padStart(2, '0');
  return `${mm}:${ss}${precise ? `.${tenths % 10}` : ''}`;
}

export function safeUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return '';
  try {
    const url = new URL(value);
    return url.username || url.password ? '' : url.href;
  } catch (error) {
    if (error instanceof TypeError) return '';
    throw error;
  }
}

export const external = (url, text, cls = 'link', attrs = '') => {
  const target = safeUrl(url);
  return target ? `<a href="${h(target)}" target="_blank" rel="noopener noreferrer" class="${cls}" ${attrs}>${h(text)}${icon('out')}</a>` :
    '<span class="error">原地址不可用，请换一条教程。</span>';
};

const touchDevice = () => navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches;

export function picker(kind, label, camera = false, cls = 'outline') {
  if (camera && !touchDevice()) {
    return button('camera', icon('camera') + (kind === 'image' ? '用摄像头拍照' : '用摄像头录制'), cls, kind);
  }
  return `<label class="pick-file ${cls}">${icon(camera ? 'camera' : kind === 'image' ? 'photo' : 'film')}${h(label)}
    <input type="file" data-file="${kind}" accept="${kind}/*" ${camera ? 'capture="environment"' : ''} aria-label="${h(label)}"></label>`;
}

export function cameraOption(kind) {
  return touchDevice() ? button('camera', '使用网页相机', 'subtle', kind) : '';
}

export const mainTabs = [['home', 'Ray'], ['library', '学习库'], ['journal', '记录'], ['me', '我的']];
export const tabs = name => `<nav class="tabs" aria-label="主导航">${mainTabs.map(([id, label]) =>
  button('tab', `<span>${label}</span>`, 'tab', id, name === id ? 'aria-current="page"' : '')).join('')}</nav>`;

// Positions are in tab widths so a rapid reversal can start from both moving edges.
const tabMotion = new WeakMap();
export const tabDuration = 510;
export function moveTab(previous, current) {
  if (!current) return;
  const from = Array.from(previous.parentNode.children).indexOf(previous);
  const to = Array.from(current.parentNode.children).indexOf(current);
  const motion = tabMotion.get(previous) || { left:from, right:from };
  if (from === to && motion.start === undefined) return;
  if (from !== to) {
    Object.assign(motion, { start:performance.now(), a:motion.left, b:motion.right });
  }
  tabMotion.set(current, motion);
  const nav = current.parentNode;
  const width = current.offsetWidth;
  if (!width) return;
  current.insertAdjacentHTML('afterbegin', '<svg class="tab-drop" aria-hidden="true" viewBox="-40 -19 80 38" preserveAspectRatio="none"><path/></svg>');
  const svg = current.firstElementChild;
  const spacing = previous.parentNode === nav && from !== to
    ? (current.offsetLeft - previous.offsetLeft) / (to - from) : width;
  const step = spacing * 80 / svg.getBoundingClientRect().width;
  nav.classList.add('switching');
  function ease(t) {
    const u = Math.max(0, Math.min(1, t));
    return u * u * (3 - 2 * u);
  }
  function draw(now) {
    if (!current.isConnected) return;
    const t = (now - motion.start) / tabDuration;
    if (t >= 1) {
      nav.classList.remove('switching');
      svg.remove();
      tabMotion.delete(current);
      return;
    }
    // Hold the trailing edge, then snap it forward and briefly squash on arrival.
    const lead = ease(t / .61);
    const tail = ease((t - .33) / .33);
    const bounce = Math.sin(Math.PI * ease((t - .61) / .39));
    motion.left = motion.a + (to - motion.a) * (to < motion.a ? lead : tail);
    motion.right = motion.b + (to - motion.b) * (to > motion.b ? lead : tail);
    const l = (motion.left - to) * step - 21 + 5 * bounce;
    const r = (motion.right - to) * step + 21 - 5 * bounce;
    const mid = (l + r) / 2;
    const h = 19 + 2 * bounce;
    const neck = h - 16.75 * ease((r - l - 42) / Math.min(80, step * .62));
    const shoulder = Math.min(44, (r - l) * .26);
    svg.firstElementChild.setAttribute('d', `M${l} ${-h}
      C${l+shoulder} ${-h} ${l+shoulder*.7} ${-neck} ${mid} ${-neck} S${r-shoulder} ${-h} ${r} ${-h}
      a19 ${h} 0 0 1 0 ${2*h}
      C${r-shoulder} ${h} ${r-shoulder*.7} ${neck} ${mid} ${neck} S${l+shoulder} ${h} ${l} ${h}
      a19 ${h} 0 0 1 0 ${-2*h}Z`);
    requestAnimationFrame(draw);
  }
  draw(performance.now());
}

export function fitQuery(input) {
  // Measuring a shorter textarea must not temporarily enlarge and scroll the message list.
  const field = input.parentElement;
  field.style.height = `${field.offsetHeight}px`;
  input.style.height = 'auto';
  input.style.height = `${input.scrollHeight + input.offsetHeight - input.clientHeight}px`;
  field.style.height = '';
}

const mediaPicker = `<div class="media-picker">
  ${button('add-media', icon('plus'), 'add-media', '', 'aria-label="添加照片或教学视频" aria-controls="media-options" aria-expanded="false"')}
  <div id="media-options" class="media-options" role="group" aria-label="照片和教学视频" inert>
    ${button('photo', icon('camera') + '拍照认器械')}
    ${button('teach', icon('film') + '发教学视频')}
  </div>
</div>`;

export function composer(text, home = false) {
  const field = home ? `<textarea id="query" rows="1" maxlength="800" enterkeyhint="send" autocomplete="off" placeholder=" ">\n${h(text)}</textarea>
        <label for="query" data-question>输入器械名或问题</label>` :
    `<input id="query" name="query" maxlength="80" enterkeyhint="search" placeholder=" " value="${h(text)}">
        <label for="query">器械名称</label>`;
  return `<form class="ask" autocomplete="off" aria-label="${home ? '问 Ray' : '按名称找教程'}">
    ${errorLine()}
    <div class="composer">
      <span class="plate" aria-hidden="true"><svg viewBox="0 0 100 100"><use href="#socket-cut"/></svg></span>
      ${home ? mediaPicker : ''}
      <div class="field">
        ${field}
        ${button('erase', icon('close'), 'erase', '', 'aria-label="清空输入"')}
      </div>
      <button type="submit" class="round send" aria-label="${home ? '问 Ray' : '按名称找教程'}">${icon(home ? 'out' : 'arrow')}</button>
      ${home ? button('cancel-answer', '<span></span>', 'round stop', '', 'aria-label="停止回答" hidden') : ''}
    </div>
  </form>`;
}
