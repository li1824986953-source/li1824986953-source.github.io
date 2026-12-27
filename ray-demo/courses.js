import { button, clock, digits, external, foot, h, heading, icon, pressed, primary, safeUrl, screen, top } from './ui.js';
import { partsForTip, photoView } from './photo.js';
import { lessonPlayer, playerLimit } from './studio.js';
import { canEmbedVideo, canImportVideo, videoSource } from './video-link.js';

const text = value => typeof value === 'string' ? value.trim() : '';
export const textLesson = item => item.tags.includes('文字说明');

export function searchScope(provider) {
  if (provider === 'catalog') return '公开动作目录 · 按名称匹配，非全网或同型号保证。';
  if (provider === 'copilot') return 'Copilot 联网检索 · 需要授权，请到原站核对型号。';
  return '';
}

export function tutorials(response, searchProvider = null) {
  if (!Array.isArray(response?.tutorials)) throw new Error('没有收到有效的教程列表，请重试。');
  const items = [];
  for (const item of response.tutorials) {
    const url = videoSource(item?.url)?.url || safeUrl(item?.url);
    const title = text(item?.title);
    if (!url || !title || items.some(t => t.url === url)) continue;
    const durationSeconds = Number.isFinite(item.durationSeconds) && item.durationSeconds > 0 ? item.durationSeconds : null;
    const tags = Array.isArray(item.tags) ? [...new Set(item.tags.map(text).filter(Boolean))] : [];
    const match = item.match === 'related' || tags.includes('同类参考') ? 'related' : item.match === 'name' ? 'name' : null;
    if (match === 'related' && !tags.includes('同类参考')) tags.push('同类参考');
    const steps = searchProvider === 'catalog' && Array.isArray(item.steps) ? item.steps.map(text).filter(Boolean) : [];
    const chapters = [];
    for (const ch of Array.isArray(item.chapters) ? item.chapters : []) {
      if (!text(ch?.title) || !Number.isFinite(ch.time) || ch.time < 0 || (durationSeconds && ch.time >= durationSeconds) ||
          chapters.some(c => c.time === ch.time)) continue;
      chapters.push({ title:text(ch.title), time:ch.time });
    }
    chapters.sort((a, b) => a.time - b.time);
    items.push({ title, url, searchProvider, match, steps, source:text(item.source) || new URL(url).hostname, author:text(item.author),
      durationSeconds, description:text(item.description), audience:text(item.audience), depth:text(item.depth), tags, chapters });
  }
  if (response.tutorials.length && !items.length) throw new Error('结果里没有可用的原站链接，请换个名称再试。');
  return items;
}

const topics = [
  ['回程', /回程|还原|放回|下放|离心|收回/, /回程|还原|带回|回到|缓慢打开|下放/],
  ['起始', /起始|起点|准备|调座|调节|座椅高度/, /起始|起点|座椅|调座|坐稳|先找到/],
  ['转折', /转折|换向|最低点|最高点/, /转折|换向|最低点|最高点/],
  ['握法', /握法|怎么握|手腕|握距/, /握好|握住|手腕|握稳|握距/],
  ['发力', /推起|推开|蹬出|发力|向心/, /同步推|推开|向上推|蹬开|带动|合拢/]
];

// Keep the reading cue separate from the public lookup and the saved lesson.
export function lessonIntent(gear, question = '') {
  if (!question || gear === question) {
    const split = gear.match(/^([\p{Script=Han}A-Za-z0-9 -]{1,32}?(?:机|器|椅|架|凳))\s*的?(回程|还原|下放|起始|调座|握法|发力|转折)/u);
    if (split) {
      question = gear;
      gear = split[1];
    }
  }
  const concern = question.replace(gear, '').trim();
  const topic = topics.find(([, pattern]) => pattern.test(concern));
  return { gear, focus:topic?.[0] || (concern.length <= 32 ? concern : '') };
}

export function course(search, index, store, opened = false) {
  const item = search.items[index];
  const previous = item && store.opened(search.gear, item.url);
  const source = videoSource(item?.url);
  const cue = topics.find(([name]) => name === search.focus)?.[2];
  const focusIndex = search.focus && item?.steps ?
    item.steps.findIndex(line => cue ? cue.test(line) : line.includes(search.focus)) : -1;
  return {
    name:'course', search, index, item, opened, source, activeTip:focusIndex, focusIndex,
    showPhoto:Boolean(search.photo && (!opened || !source || textLesson(item) || playerLimit(source) || previous?.unavailable)),
    chapter:previous?.chapter ?? null, position:previous?.position ?? null,
    unavailable:previous?.unavailable || false, listScroll:0
  };
}

export const facets = [
  ['时长', l => textLesson(l) ? [] : [!l.durationSeconds ? '时长未知' : l.durationSeconds <= 120 ? '2 分钟以内' : l.durationSeconds <= 600 ? '2–10 分钟' : '超过 10 分钟']],
  ['适用人群', l => [l.audience]],
  ['教学内容', l => l.tags],
  ['讲解深度', l => [l.depth]],
  ['来源', l => [l.source]]
];
export function match(items, filters) {
  return items.filter(item => facets.every(([, options], i) => !filters[i] || options(item).includes(filters[i])));
}

export function bookmark(input, duration) {
  const parts = input.trim().match(/^(\d{1,4}):([0-5]\d)$/);
  if (!parts) return null;
  const sec = Number(parts[1]) * 60 + Number(parts[2]);
  return duration && sec > duration ? null : sec;
}

export function originalUrl(url, time) {
  if (!Number.isFinite(time) || time < 0 || !safeUrl(url)) return url;
  const target = new URL(url);
  if (/(^|\.)(bilibili\.com|youtube\.com|youtu\.be)$/.test(target.hostname)) {
    target.searchParams.set('t', String(Math.floor(time)));
  }
  return target.href;
}

const byline = item => [item.source, item.author && `${textLesson(item) ? '原文' : '原片'}作者：${item.author}`].filter(Boolean).join(' · ');
const tags = item => [...new Set([item.audience, ...item.tags, item.depth].filter(Boolean))].join(' · ');
function time({ durationSeconds }) {
  if (!durationSeconds || Number.isInteger(durationSeconds)) return digits(clock(durationSeconds));
  const hundredths = Math.round(durationSeconds * 100);
  return digits(`${clock(hundredths / 100)}.${String(hundredths % 100).padStart(2, '0')}`);
}

const progress = v => {
  const current = v.item.chapters.find(c => c.time === v.chapter);
  return [current?.title, Number.isFinite(v.position) ? `手记位置 ${clock(v.position)}` :
    current ? `起点 ${clock(current.time)}` : ''].filter(Boolean).join(' · ');
};
const original = v => external(originalUrl(v.embed?.url || v.source?.url || v.item.url, v.position ?? v.chapter),
  '核对来源', 'subtle', 'data-original');

export function answer(response) {
  const content = text(response?.answer), gear = text(response?.equipment);
  if (!content || content.length > 2400 || gear.length > 80) throw new Error('没有收到有效解答，请重试。');
  const sources = Array.isArray(response.sources) ? response.sources.filter(s => safeUrl(s?.url) && text(s?.title)) : [];
  return { answer:content, gear, sources };
}

function blank(search) {
  const manual = new URL('https://search.bilibili.com/all');
  manual.searchParams.set('keyword', `${search.gear} 使用教程`);
  const empty = search.searchProvider === 'catalog' ?
    '公开目录没有匹配的动作。可核对铭牌，去掉品牌或型号后用通用名再找。' : '没有找到可打开的教程。请核对铭牌或试试器械通用名。';
  return screen(`${top('找教程', button('rename', '换个名称', 'small'))}
    ${heading(search.gear)}
    ${search.photo ? photoView(search.photo) : ''}
    <div class="pad space group">
    ${search.searchProvider ? `<small>${searchScope(search.searchProvider)}</small>` : ''}
    <p class="${search.failure ? 'error' : 'muted'}">${h(search.failure || empty)}</p>
    ${primary('course-link', '粘贴教学视频链接', '', 'film')}
    ${button('teach', '使用自己的教学视频', 'outline')}
    <details><summary>其他查找方式</summary>
      <small>点外部链接后才把器械名交给原站。</small>
      ${external(manual.href, '去哔哩哔哩手动搜')}
    </details></div>${foot(button('home', '回到 Ray', 'link') + primary('search-again', '重新检索', '', 'again'))}`, '', 'course-empty');
}

export const activeTip = v => v.item?.steps?.[v.activeTip] || '';

function tipHint(v) {
  const tip = activeTip(v);
  if (!tip) return '点要点，对照照片';
  const names = partsForTip(v.search.photo, tip).map(p => p.label);
  return names.length ? `图中 · ${names.join('、')}` : '照片中暂无对应标注';
}

function keyPoints(v) {
  const { item, search } = v;
  if (!Array.isArray(item.steps) || !item.steps.length) return '';
  const linked = search.photo?.parts.length;
  return `<section class="lesson-notes"><div class="notes-title"><h2>中文要点${linked ? ' <small>Ray 整理</small>' : ''}</h2>
    ${linked ? `<small role="status" data-tip-hint>${h(tipHint(v))}</small>` : '<small>Ray 独立整理</small>'}</div>
    <ol>${item.steps.map((step, i) => {
      const current = v.activeTip === i;
      return `<li${current ? ' class="current-tip"' : ''}>${linked ?
        button('tip', h(step), '', i, pressed(current)) : `<span>${h(step)}</span>`}</li>`;
    }).join('')}</ol></section>`;
}

export function updateTip(root, v, scene) {
  scene?.focus(activeTip(v));
  for (const tip of root.querySelectorAll('[data-a=tip]')) {
    const current = Number(tip.dataset.v) === v.activeTip;
    tip.closest('li').classList.toggle('current-tip', current);
    tip.setAttribute('aria-pressed', String(current));
  }
  const hint = root.querySelector('[data-tip-hint]');
  if (hint) hint.textContent = tipHint(v);
}

export function switchVisual(root, v, photo) {
  v.showPhoto = photo;
  const media = root.querySelector('.lesson-media');
  if (media) {
    if (photo) media.querySelector('video')?.pause();
    media.hidden = photo;
  }
  root.querySelector('.lesson-photo').hidden = !photo;
  for (const tab of root.querySelectorAll('[data-a=visual]')) {
    tab.setAttribute('aria-pressed', String((tab.dataset.v === 'photo') === photo));
  }
}

function actions(v) {
  const { item, source } = v;
  const limit = playerLimit(source);
  const article = textLesson(item);
  const playable = !article && !limit && (canEmbedVideo(source) || canImportVideo(source?.url));
  if (v.unavailable) return `<div class="group space"><p class="error">你标记了原站无法打开。链接可能受限或已失效，原记录仍保留。</p>
    ${primary('search-again', '找其他来源')}${button('restore-source', '重新核对原链接', 'link')}</div>`;
  if (!v.opened) return `<div class="between transport">
    ${button('open-lesson', `<span class="round">${icon(playable ? 'play' : 'arrow')}</span>${playable ? '站内看教程' : '查看详情'}`, 'launch')}
    ${original(v)}</div>`;
  const mark = progress(v);
  const chapters = item.chapters.map(ch => button('chapter',
    `${digits(clock(ch.time))} ${h(ch.title)}`, '', ch.time, pressed(v.chapter === ch.time))).join('');
  return `${chapters ? `<div class="chapters" role="group" aria-label="选择原片章节">${chapters}</div>` : ''}
    ${mark ? `<small>${h(mark)}。手记仅供找回，不代表已播放。</small>` : ''}
    <div class="between">${article ? '' : button('bookmark', icon('edit') + '记录看到哪', 'subtle')}${v.imported ? '' : original(v)}</div>
    <div class="between">${button('lost', '原站打不开？', 'link')}${button('teach', (v.clip ? '用本片跟练' : limit ? '用本地视频跟练' : '跟着练') + icon('arrow'), 'subtle')}</div>`;
}

export function refreshLesson(root, v, media = true, writing = false) {
  const scroll = root.querySelector('.course .scroll');
  const notesTop = () => scroll.querySelector('.lesson-notes')?.getBoundingClientRect().top;
  const reading = writing || scroll.scrollTop > 0 ? notesTop() : undefined;
  const slot = scroll.querySelector('.lesson-media');
  if (media && slot) slot.innerHTML = lessonPlayer(v);
  scroll.querySelector('.lesson-actions').innerHTML = actions(v);
  if (reading !== undefined) {
    const stack = scroll.querySelector('.stack');
    stack.style.minHeight = '';
    const target = scroll.scrollTop + notesTop() - reading;
    // A short lesson may have fitted without scrolling when the note editor opened.
    if (target > scroll.scrollHeight - scroll.clientHeight) stack.style.minHeight = `calc(100% + ${target}px)`;
    scroll.scrollTop = target;
  }
}

function lessonName({ search, item }) {
  if (/\p{Script=Han}/u.test(search.gear)) return search.gear;
  if (/\p{Script=Han}/u.test(item.title)) return item.title;
  const action = item.steps?.length && item.description?.replace(/^同类参考，不代表同一机型。/, '').split('。')[0];
  return action || (textLesson(item) ? '动作说明' : '动作示范');
}

function feature(v) {
  const { search, item, opened, showPhoto, source } = v;
  const article = textLesson(item);
  const photo = search.photo;
  const limit = article ? '' : playerLimit(source);
  const media = opened && !v.unavailable && source && !article && !limit;
  const related = item.match === 'related' || item.tags.includes('同类参考');
  const description = related ? text(item.description).replace(/^同类参考，不代表同一机型。/, '') : item.description;
  return `<div class="answer${item.steps?.length ? ' guided' : ''}">
    <div class="lesson-heading">
      <h1>${h(lessonName(v))}</h1>
      ${search.focus ? `<p class="lesson-question">你问的 · ${h(search.focus)}${v.focusIndex >= 0 ? `　/　第 ${v.focusIndex + 1} 步` : ''}</p>` : ''}
      ${related ? '<small class="related">同类参考 · 不代表同一机型</small>' : ''}
    </div>
    ${photo && media ? `<div class="inline switches">
      ${button('visual', photo.miniature ? '本机缩略图' : '我的照片', '', 'photo', pressed(showPhoto))}
      ${button('visual', '示范视频', '', 'lesson', pressed(!showPhoto))}
    </div>` : ''}
    ${photo ? `<div class="lesson-photo"${showPhoto || !media ? '' : ' hidden'}>${photoView(photo, 'hero')}</div>` : ''}
    ${description ? `<p class="reason prose">${h(description)}</p>` : ''}
    <div class="details">
      ${limit ? `<small>${h(limit)}可选择其他教程或使用本地视频。</small>` : ''}
      ${media ? `<div class="lesson-media"${showPhoto ? ' hidden' : ''}>${lessonPlayer(v, limit)}</div>` : ''}
      ${keyPoints(v)}
      ${!source && !item.steps?.length ? `<small>${article ? '没有可在站内展示的正文，可核对来源或选择其他教程。' :
        '这条来源没有可用的站内播放器。可选其他教程，或使用有权使用的教学视频。'}</small>` : ''}
      <div class="byline">
        <small>来源 · ${h(item.title)}${!article && item.durationSeconds ? `　${time(item)}` : ''}</small>
        <small>${h(byline(item))}</small>
        ${!related && item.searchProvider ? `<small>${searchScope(item.searchProvider)}</small>` : ''}
      </div>
      <div class="lesson-actions">${actions(v)}</div>
    </div>
  </div>`;
}

function videoHint(v) {
  const { items, filters } = v.search;
  const count = match(items, filters).filter(other => other !== v.item && other.tags.includes('动作视频')).length;
  return count ? `含 ${count} 段视频` : '';
}

function filterLabel(v, filtering) {
  const count = Object.keys(v.search.filters).length;
  return filtering ? icon('left') + '看列表' : `${icon('tune')}筛选${count ? ` ${count}` : ''}`;
}

export function courseScreen(v) {
  const { search, item } = v;
  if (!item) return blank(search);
  const withPhoto = search.photo && !search.photo.miniature;
  const section = `${top('', (withPhoto ? button('plate', '补拍铭牌', 'small') : '') +
    button('rename', icon('edit') + (withPhoto ? '纠正识别' : '改名称'), 'small') +
    button('home', '先到这', 'small'))}${feature(v)}`;
  const heading = button('drawer', `<strong>其他教程</strong><small>${videoHint(v)}</small>${icon('down')}`, 'puller', '',
    'aria-expanded="false" aria-controls="options"');
  const toggle = button('filters', filterLabel(v, false), 'tune', '', 'aria-expanded="false" aria-controls="options"');
  return `<div class="screen course ${v.opened ? 'opened' : ''}">
    <div class="scroll"><div class="stack">${section}</div></div>
    ${button('back', `<span class="landing"></span><span class="now-copy">
      <span class="now-heading"><strong>${h(lessonName(v))}</strong><small></small></span>
      <span class="now-note"></span></span>`, 'now', '', 'aria-label="回到当前教程" inert')}
    <aside class="drawer" aria-label="其他教程">
      <div class="drawer-bar">${heading}${toggle}</div>
      <div class="drawer-content" id="options" inert>${sheetContents({ course:v })}</div>
    </aside></div>`;
}

export function sheetContents(drawer) {
  const { course:v, filtering } = drawer;
  const { items, filters } = v.search;
  const filtered = Object.keys(filters).length > 0;
  const hits = match(items, filters);
  const clear = filtered ? button('reset-filters', '清空筛选', 'link') : '';
  const empty = '<p class="muted space">没有同时符合的教程。请清空或放宽筛选条件。</p>';
  if (filtering) {
    const groups = facets.map(([name, options], i) => {
      const values = [...new Set(items.flatMap(options).filter(Boolean))];
      if (!values.length) return '';
      return `<fieldset><legend>${name}</legend>${values.map(value =>
        button('filter', h(value), 'tag', value, `data-group="${i}" ${pressed(filters[i] === value)}`)).join('')}</fieldset>`;
    }).join('');
    return `<div class="scroller"><div class="between"><small>每组可选一项 · 仅列已知信息</small>${clear}</div>${groups}</div>
      <div class="between filter-summary" role="status">${hits.length ? `${button('filters', `查看 ${hits.length} 条`)}${primary('choose', '打开首条', items.indexOf(hits[0]))}` : empty + clear}</div>`;
  }
  const list = filtered ? hits : hits.filter(item => item !== v.item);
  return `<div class="scroller"><div class="between"><small>${filtered ? h(Object.values(filters).join(' · ')) : `其他 ${list.length} 条 · 选择后打开`}</small>${clear}</div>
    ${list.map(item => {
      const title = item.steps?.length && item.description?.replace(/^同类参考，不代表同一机型。/, '').split('。')[0];
      return button('choose', `<span class="option-time">${textLesson(item) ? icon('shelf') : time(item)}</span><span class="rowtext">
        <strong>${h(title || item.title)}</strong><small>${title ? `${h(item.title)} · ` : ''}${h(byline(item))}</small>
        ${tags(item) ? `<small>${h(tags(item))}</small>` : ''}</span>${item === v.item ? '<small>当前</small>' : icon('arrow')}`,
      'row option', items.indexOf(item));
    }).join('')}
    ${list.length ? '' : filtered ? empty : `<p class="muted space">这次只找到当前一条。</p>${button('search-again', '重新检索', 'link')}`}
  </div>`;
}

export function mountPuller(root, v, toggle, notify) {
  const screen = root.querySelector('.course');
  const scroll = screen.querySelector('.scroll');
  const now = screen.querySelector('.now');
  const sheet = screen.querySelector('.drawer');
  const handle = sheet.querySelector('.puller');
  const content = sheet.querySelector('.drawer-content');
  const tune = sheet.querySelector('.tune');
  let open = false, filtering = false, lift = 0, frame, drag, swiped, media, resume;
  content.querySelector('.scroller').scrollTop = v.listScroll;

  function options(drawer) {
    filtering = Boolean(drawer?.filtering);
    const previous = content.contains(document.activeElement) && document.activeElement.dataset;
    content.innerHTML = sheetContents(drawer || { course:v });
    content.querySelector('.scroller').scrollTop = filtering ? drawer.filterScroll || 0 : v.listScroll;
    tune.innerHTML = filterLabel(v, filtering);
    tune.setAttribute('aria-expanded', String(filtering));
    handle.querySelector('small').textContent = videoHint(v);
    if (previous) {
      const choice = [...content.querySelectorAll('button')].find(el => el.dataset.a === previous.a &&
        el.dataset.v === previous.v && el.dataset.group === previous.group);
      (choice || tune).focus({ preventScroll:true });
    }
  }

  // Keep the actual media in its scroll layout; only its painted rectangle travels to the landing area.
  function reflow() {
    if (!scroll.inert) return;
    media?.classList.remove('carried');
    const video = screen.querySelector('.lesson-media:not([hidden]) video');
    const asset = video || screen.querySelector('.lesson-photo:not([hidden]) .photo-zone');
    if (video && media !== video) {
      resume = !video.paused && !video.ended;
      video.pause();
      video.controls = false;
    }
    media = asset;
    now.classList.toggle('with-media', Boolean(asset));
    const { item, source } = v;
    const external = source && !canImportVideo(source.url);
    const pendingFrame = video && (video.seeking ? 'seeked' : video.readyState < 2 ? 'loadeddata' : '');
    if (pendingFrame) video.addEventListener(pendingFrame, reflow, { once:true });
    now.querySelector('small').textContent = pendingFrame ? '正在定位…' : video ? clock(video.currentTime, true) :
      asset ? (v.search.photo.miniature ? '本机缩略图' : '我的照片') : external ? item.source : progress(v) || '当前教程';
    now.querySelector('.now-note').textContent = external && !asset ? `${item.title} · ${byline(item)}` :
      activeTip(v) || item.steps?.[0] || item.description || `${item.title} · ${byline(item)}`;
    if (!asset) return;
    const from = asset.getBoundingClientRect();
    const to = now.querySelector('.landing').getBoundingClientRect();
    if (!from.width || !from.height) return;
    const scale = Math.min(1, to.width / from.width, to.height / from.height);
    asset.style.setProperty('--dx', `${to.left + to.width / 2 - from.left - from.width / 2}px`);
    asset.style.setProperty('--dy', `${to.top + to.height / 2 - from.top - from.height / 2}px`);
    asset.style.setProperty('--shrink', 1 - scale);
    asset.classList.add('carried');
  }
  function engage() {
    content.inert = now.inert = true;
    if (scroll.inert) return;
    scroll.inert = true;
    reflow();
  }
  function paint(value) {
    lift = Math.max(0, Math.min(1, value));
    screen.style.setProperty('--lift', lift);
  }
  function finish() {
    if (open) {
      content.inert = now.inert = false;
      return;
    }
    scroll.inert = false;
    media?.classList.remove('carried');
    if (media?.tagName === 'VIDEO') {
      const video = media;
      video.controls = true;
      if (resume) video.play().catch(() => {
        if (video.isConnected && !scroll.inert) notify('未能自动续播，请点原片播放。');
      });
    }
    media = resume = null;
    if (filtering) options(null);
  }
  function settle(animate = true) {
    cancelAnimationFrame(frame);
    const start = lift, distance = Number(open) - start;
    if (!distance || !animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(Number(open));
      return finish();
    }
    const duration = 280 * Math.sqrt(Math.abs(distance));
    const then = performance.now();
    function tick(time) {
      const t = Math.max(0, Math.min(1, (time - then) / duration));
      paint(start + distance * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
      else finish();
    }
    frame = requestAnimationFrame(tick);
  }
  function show(drawer, animate = true) {
    drag = null;
    open = Boolean(drawer);
    if (open && filtering !== drawer.filtering) options(drawer);
    handle.setAttribute('aria-expanded', String(open));
    handle.setAttribute('aria-label', open ? '收起其他教程' : '其他教程');
    if (document.activeElement !== tune) handle.focus({ preventScroll:true });
    engage();
    settle(animate);
  }
  handle.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame);
    handle.setPointerCapture(event.pointerId);
    swiped = false;
    const travel = sheet.getBoundingClientRect().height - handle.parentElement.getBoundingClientRect().height -
      parseFloat(getComputedStyle(sheet).paddingBottom);
    drag = { id:event.pointerId, y:event.clientY, time:event.timeStamp, travel:Math.max(1, travel) };
  };
  handle.onpointermove = event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dy = drag.y - event.clientY;
    if (!swiped && Math.abs(dy) < 5) return;
    if (!swiped) engage();
    swiped = true;
    drag.speed = dy / Math.max(1, event.timeStamp - drag.time);
    drag.time = event.timeStamp;
    drag.y = event.clientY;
    paint(lift + dy / drag.travel);
  };
  function release(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const flick = event.timeStamp - drag.time < 90 && Math.abs(drag.speed) > .5;
    const beyond = Math.abs(Number(open) - lift) * drag.travel > 28;
    const next = flick && beyond ? drag.speed > 0 : lift >= (open ? .6 : .4);
    drag = null;
    if (event.type === 'pointerup' && swiped && open !== next) toggle();
    else settle();
  }
  handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = release;
  handle.onclick = event => {
    if (swiped && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  const resize = new ResizeObserver(reflow);
  resize.observe(screen);
  return { course:v, get open() { return open; }, show, options, reflow,
    dispose() { cancelAnimationFrame(frame); resize.disconnect(); } };
}
