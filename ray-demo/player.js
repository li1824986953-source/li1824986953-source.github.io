import { angle, difference, jointName, joints, phaseFrame, phases, shiftPhase, trackIssue } from './movement.js';
import { drawFrame, openVideo, releaseVideo, seek } from './video.js';
import { button, clock, digits, h, icon, pressed } from './ui.js';

const switcher = (key, title, active) => `<button type="button" data-layer="${key}" ${pressed(active)}>${icon(key === 'trail' ? 'path' : 'bones')}${title}</button>`;
const figure = (name, clip, pair) => `<figure style="--ratio:${clip.width / clip.height}">
  ${!pair && (clip.choose || clip.region || trackIssue(clip)) ? `<div class="subject-frame"><canvas aria-label="${name}的本机采样回放"></canvas><div class="pins"></div><div class="crop-box" hidden></div></div>` :
    `<canvas aria-label="${name}的本机采样回放"></canvas>`}
  <figcaption><span>${name}</span><span class="digits"></span>${pair ? '<strong></strong>' : ''}</figcaption></figure>`;

export function playerMarkup(v, reduced) {
  const { clip, compare, reference } = v;
  const { track } = clip;
  const issue = trackIssue(clip);
  const max = compare ? 2 : clip.frames.length - 1;
  const wide = compare && [reference.clip, clip].some(c => c.width >= c.height * 1.2);
  const markers = phases.map((name, i) => {
    const time = clip.frames[track.marks[i]]?.t;
    return `<button type="button" data-jump="${i}" ${pressed(compare && v.position === i)}>
      ${name}${compare ? '' : digits(Number.isFinite(time) ? clock(time, true) : '—')}</button>`;
  }).join('');
  const chapters = `<div class="chapters" role="group" aria-label="观察阶段">${markers}</div>`;
  return `<div class="playback">
    ${!compare && clip.choose ? `<p class="small">${clip.confirmed ? '已选橙色标记的人物。' : '检测到多人，请点画面中的编号确认人物。'}拖动进度条可换人或选择另一段。</p>` : ''}
    <div class="viewer${compare ? ' pair' : ''}${wide ? ' wide' : ''}">${compare ? figure('示范', reference.clip, true) : ''}${figure(reference ? '练习' : '示范', clip, compare)}</div>
    ${!compare && (clip.choose || clip.region || issue) ? `<div class="between">
      <button type="button" class="link" data-crop>${clip.region ? '重新框选' : '框选人物重识别'}</button>
      <button type="button" class="link" data-crop-apply hidden>按选框分析</button>
      <small data-crop-tip hidden>在画面上拖出矩形，框住整次动作的范围。仅在本机分析，不会裁掉原片中的旁人。</small>
    </div>` : ''}
    <div class="controller"><button type="button" data-play aria-label="${reduced ? '下一阶段' : '播放'}" class="round" disabled>${icon(reduced ? 'arrow' : 'play')}</button>
      <input aria-label="${compare ? '同步阶段' : '逐帧查看'}" type="range" min="0" max="${max}" step="${compare ? '.001' : '1'}" value="${v.position}">
    </div>
    ${compare ? chapters : ''}
    <div class="between layers">
      ${compare ? `<button type="button" data-expand ${pressed(v.expanded)}>${icon('focus')}<span>${v.expanded ? '收起对照' : '放大对照'}</span></button>` :
        '<small>本机采样 · 10 帧/秒</small>'}<div class="inline">${switcher('bones', '骨骼', v.bones)}${switcher('trail', '轨迹', v.trail)}</div>
    </div>
    ${compare ? '' : chapters}
    <p class="measurement small muted"${compare ? '' : ' role="status"'}>正在读取画面…</p>
    ${!compare ? `<div class="between adjust">
      <label>观察关节 <select name="joint" ${reference ? 'disabled' : ''}>
        ${joints.map((_, i) => [0,1].map(side => `<option value="${i}:${side}" ${track.joint === i && track.side === side ? 'selected' : ''}>${jointName({ joint:i, side })}</option>`).join('')).join('')}
      </select></label>
      ${button('edit-marks', v.editing ? '收起标记' : '校准阶段', 'link')}
      </div>
      ${v.editing ? `<small>拖动到要标的画面，依次设为起始、转折和回程结束。</small><div class="inline">${phases.map((name, i) =>
        button('set-mark', `设为${name}`, 'tag', i)).join('')}</div>` : ''}
      ${issue ? `<p class="error">${h(issue)}</p>` : `<p>${jointName(track)}角度　${track.marks.map(i => `${Math.round(track.angles[i])}°`).join(' → ')}</p>`}
      ${clip.choose ? '<small>仅跟踪连续可辨认的片段。遮挡、切镜或人物重叠后请重新点选。</small>' : ''}` : ''}
  </div>`;
}

export function summary(v) {
  const { clip, reference, position } = v;
  const phase = Math.round(position);
  const delta = difference(reference.clip, clip, position);
  const subject = `${phases[phase]} · ${jointName(clip.track)}投影角`;
  if (delta === null) return '这帧看不清，暂不比较。';
  if (Math.abs(delta) < 3) return `${subject}接近。`;
  return `${subject}相差约 ${Math.round(Math.abs(delta))}°。`;
}

export function mountPlayer(root, v, reduced, fail, analyzeRegion) {
  const { compare, clip, reference } = v;
  const clips = compare ? [reference.clip, clip] : [clip];
  const figures = [...root.querySelectorAll('.viewer figure')];
  const control = root.querySelector('[data-play]');
  const range = root.querySelector('.controller input');
  const jumps = [...root.querySelectorAll('[data-jump]')];
  const measure = root.querySelector('.measurement');
  const pins = root.querySelector('.pins');
  const controller = new AbortController();
  const { signal } = controller;
  const videos = [];
  const marks = clips.map(c => c.track.marks);
  let drawing = false, playing = false, timer, displayed, hold;
  const frameAt = (c, value) => compare ? phaseFrame(c.track.marks, value) : value;
  function pause() {
    if (!playing) return;
    clearTimeout(timer);
    playing = false;
    control.setAttribute('aria-label', reduced ? '下一阶段' : '播放');
    control.innerHTML = icon(reduced ? 'arrow' : 'play');
  }
  function play() {
    playing = true;
    control.setAttribute('aria-label', '暂停');
    control.innerHTML = icon('pause');
    paint();
  }
  function display() {
    const pos = v.position;
    displayed = pos;
    const labels = [];
    for (let i = 0; i < clips.length; i++) {
      const c = clips[i], index = frameAt(c, pos), frame = c.frames[index];
      drawFrame(figures[i].querySelector('canvas'), videos[i], c, index, v);
      if (pins && clip.choose) {
        pins.innerHTML = frame.people.map(p => button('subject', String(p.id + 1), 'subject-pin', p.id,
          `${pressed(c.subject === p.id)} aria-label="选择人物片段 ${p.id + 1}" style="left:${100*p.x/c.width}%;top:${100*p.y/c.height}%"`)).join('');
      }
      figures[i].querySelector('.digits').textContent = clock(frame.t, true);
      const value = angle(frame.points, c.track.joint, c.track.side);
      const label = value === null ? '不可见' : `${Math.round(value)}°`;
      if (compare) figures[i].querySelector('strong').textContent = label;
      labels.push(compare ? `${clock(frame.t, true)} ${label}` : label);
    }
    jumps.forEach((btn, i) => btn.setAttribute('aria-pressed', String(compare ? Math.round(pos) === i : clip.track.marks[i] === pos)));
    if (compare) {
      measure.textContent = `按住定格，左右拖看${v.trail ? ' · 虚线仅为可见历史' : reduced ? ' · 逐阶段查看' : ''}`;
      range.setAttribute('aria-valuetext', `${jointName(clip.track)} · 示范 ${labels[0]}，练习 ${labels[1]}`);
      root.querySelector('[data-difference]').textContent = summary(v);
      const adopt = root.querySelector('[data-a=adopt]');
      adopt.hidden = Math.round(pos) === v.goal;
      adopt.textContent = `改练${phases[Math.round(pos)]}`;
      adopt.dataset.v = String(Math.round(pos));
    } else measure.textContent = `${jointName(clip.track)} · ${labels[0]}${v.trail ? '　虚线仅显示已观察到的路径' : ''}`;
    range.value = pos;
  }
  // A scrub or page change invalidates both pending seeks. Paint both sides atomically.
  async function paint() {
    if (drawing || videos.length !== clips.length || signal.aborted) return;
    drawing = true;
    try {
      while (!signal.aborted) {
        const requested = v.position;
        await Promise.all(clips.map((c, i) => seek(videos[i], c.frames[frameAt(c, requested)].t, signal)));
        if (signal.aborted) return;
        if (v.position !== requested) continue;
        display();
        break;
      }
      if (playing) {
        if (v.position >= Number(range.max) - 1e-8) pause();
        else timer = setTimeout(() => {
          v.position = compare ? shiftPhase(marks, v.position, 1) : v.position + 1;
          paint();
        }, 100);
      }
    } catch (error) {
      if (!signal.aborted) { pause(); fail(error.message); }
    } finally {
      drawing = false;
    }
  }
  function move(position) {
    pause();
    v.position = position;
    range.value = position;
    paint();
  }
  range.oninput = () => move(Number(range.value));
  if (pins) {
    const area = pins.parentElement;
    const box = area.querySelector('.crop-box');
    const toggle = root.querySelector('[data-crop]');
    const apply = root.querySelector('[data-crop-apply]');
    const tip = root.querySelector('[data-crop-tip]');
    const label = toggle.textContent;
    let start, region;
    toggle.onclick = () => {
      pause();
      const active = area.classList.toggle('framing');
      pins.hidden = active;
      toggle.textContent = active ? '取消框选' : label;
      tip.hidden = !active;
      box.hidden = apply.hidden = true;
      start = region = null;
    };
    function cursor(e) {
      const bounds = area.getBoundingClientRect();
      const clamp = x => Math.min(1, Math.max(0, x));
      return { x:clamp((e.clientX-bounds.left)/bounds.width), y:clamp((e.clientY-bounds.top)/bounds.height) };
    }
    area.onpointerdown = e => {
      if (!pins.hidden || !e.isPrimary || e.button !== 0) return;
      pause();
      area.setPointerCapture(e.pointerId);
      start = cursor(e);
      box.hidden = apply.hidden = true;
    };
    area.onpointermove = e => {
      if (!start || !e.isPrimary) return;
      const end = cursor(e);
      const x = Math.min(start.x,end.x), y = Math.min(start.y,end.y);
      const width = Math.abs(end.x-start.x), height = Math.abs(end.y-start.y);
      Object.assign(box.style, { left:`${100*x}%`, top:`${100*y}%`, width:`${100*width}%`, height:`${100*height}%` });
      box.hidden = false;
      region = { x:x*clip.width, y:y*clip.height, width:width*clip.width, height:height*clip.height };
    };
    area.onpointerup = e => {
      if (!start || !e.isPrimary) return;
      area.onpointermove(e);
      start = null;
      if (Math.min(region.width,region.height) < 48) {
        box.hidden = true;
        return fail('选框太小，请拖出能覆盖整次动作的范围。');
      }
      apply.hidden = false;
    };
    area.onpointercancel = () => { start = null; box.hidden = true; };
    apply.onclick = () => analyzeRegion(region);
  }
  if (compare) {
    const viewer = root.querySelector('.viewer');
    const expand = root.querySelector('[data-expand]');
    const screen = root.querySelector('.compare');
    const scroll = screen.querySelector('.scroll');
    let reading = 0;
    function resize() {
      if (!v.expanded) reading = scroll.scrollTop;
      v.expanded = !v.expanded;
      screen.classList.toggle('expanded', v.expanded);
      expand.setAttribute('aria-pressed', String(v.expanded));
      expand.querySelector('span').textContent = v.expanded ? '收起对照' : '放大对照';
      scroll.scrollTop = v.expanded ? 0 : reading;
    }
    expand.onclick = resize;
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && v.expanded && !document.querySelector('dialog[open]')) resize();
    }, { signal });
    range.onkeydown = event => {
      const step = { ArrowRight:1, ArrowUp:1, ArrowLeft:-1, ArrowDown:-1 }[event.key];
      if (!step) return;
      event.preventDefault();
      move(shiftPhase(marks, v.position, step));
    };
    viewer.oncontextmenu = event => event.preventDefault();
    viewer.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || event.target.tagName !== 'CANVAS' || displayed === undefined) return;
      viewer.setPointerCapture(event.pointerId);
      hold = { id:event.pointerId, x:event.clientX, y:event.clientY, position:displayed, playing, moved:false };
      pause();
      // A seek for the next pair may still be pending. Freeze the pair actually on the screen.
      v.position = displayed;
      range.value = displayed;
    };
    viewer.onpointermove = event => {
      if (!hold || hold.id !== event.pointerId) return;
      const dx = event.clientX - hold.x;
      if (!hold.moved && (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - hold.y))) return;
      hold.moved = true;
      const target = shiftPhase(marks, hold.position, Math.round(dx / 10));
      if (target !== v.position) move(target);
    };
    function release(event) {
      if (!hold || hold.id !== event.pointerId) return;
      const { moved, playing:resume, position } = hold;
      hold = null;
      if (event.type === 'pointerup' && moved) return;
      if (moved) move(position);
      if (resume && !document.hidden) play();
    }
    viewer.onpointerup = viewer.onpointercancel = viewer.onlostpointercapture = release;
  }
  control.onclick = () => {
    if (hold) return;
    if (playing) return pause();
    if (reduced) {
      const points = compare ? [0,1,2] : clip.track.marks.filter(Number.isInteger);
      return move(points.find(i => i > v.position) ?? points[0] ?? ((v.position + 1) % clip.frames.length));
    }
    if (v.position >= Number(range.max) - 1e-8) v.position = 0;
    play();
  };
  jumps.forEach((btn, i) => {
    const index = compare ? i : clip.track.marks[i];
    btn.disabled = !Number.isInteger(index);
    btn.onclick = () => move(index);
  });
  for (const btn of root.querySelectorAll('[data-layer]')) btn.onclick = () => {
    const key = btn.dataset.layer;
    v[key] = !v[key];
    btn.setAttribute('aria-pressed', String(v[key]));
    clearTimeout(timer);
    paint();
  };
  async function start() {
    for (const c of clips) {
      const video = await openVideo(c.file, signal);
      if (signal.aborted) return releaseVideo(video);
      videos.push(video);
    }
    control.disabled = false;
    await paint();
  }
  const visibility = () => { if (document.hidden) { hold = null; pause(); } };
  document.addEventListener('visibilitychange', visibility);
  start().catch(error => { if (!signal.aborted) fail(error.message); });
  return () => {
    controller.abort();
    pause();
    document.removeEventListener('visibilitychange', visibility);
    videos.forEach(releaseVideo);
  };
}
