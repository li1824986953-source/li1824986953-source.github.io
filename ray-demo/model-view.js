import { button, clock, errorLine, heading, icon, pressed, screen, top } from './ui.js';
import { jointName, phases } from './movement.js';

export function modelScreen({ hip }, reduced) {
  const title = hip ? '本片驱动 · 三维估计' : '臀推教学示意 · 非原片';
  return screen(`${top('三维臀推')}${heading(title, hip ?
    `取${jointName(hip)}一侧的肩、髋、膝、踝方向。双腿对称演示，脚踝固定，头臂为预设，不代表全身实测。` :
    '预设人台演示一次臀推，不读取你的视频，也不参与动作对照。')}
    <div class="pad group">
      <canvas class="mannequin" aria-label="三维人台，拖动或使用方向键旋转" tabindex="0"></canvas>
      <div class="between"><small data-readout role="status">正在载入本机人台…</small>
        <button type="button" data-reset>还原视角</button></div>
      <div class="controller"><button type="button" class="round" data-play disabled aria-label="${reduced ? '下一阶段' : '播放'}">${icon(reduced ? 'arrow' : 'play')}</button>
        <input type="range" min="0" max="30" value="0" disabled aria-label="人台逐帧回放"></div>
      <div class="chapters">${phases.map((p,i) => `<button type="button" disabled data-phase="${i}">${p}</button>`).join('')}</div>
      <div class="between layers"><button type="button" data-path ${pressed(false)}>人台髋轨迹</button>
        ${reduced ? '' : `<button type="button" data-slow ${pressed(false)}>0.5× 慢放</button>`}</div>
      <small>拖动人台旋转 · 拖动进度条逐帧查看。轨迹仅表示人台髋部移动，不是原片实测距离。</small>
      ${errorLine()}${hip ? button('hip-demo', '切换到独立教学示意', 'outline') : ''}
    </div>`, '', 'studio');
}

export function mountModel(root, { clip, hip }, reduced, fail) {
  const controller = new AbortController();
  const { signal } = controller;
  const canvas = root.querySelector('.mannequin');
  const play = root.querySelector('[data-play]');
  const range = root.querySelector('.controller input');
  const slow = root.querySelector('[data-slow]');
  const path = root.querySelector('[data-path]');
  const readout = root.querySelector('[data-readout]');
  const jumps = [...root.querySelectorAll('[data-phase]')];
  const [start, turn, end] = hip?.marks ?? [0,15,30];
  let view, poses, timer, drag, yaw = .32, pitch = .12;
  function draw() {
    const index = Number(range.value);
    view.draw(poses[index], yaw, pitch, path.getAttribute('aria-pressed') === 'true' ? poses : null, index);
    const time = clip ? clip.frames[index + start].t : index / 10;
    readout.textContent = `${hip ? '原片时刻' : '示意'} · ${clock(time,true)}`;
    jumps.forEach((btn,i) => btn.setAttribute('aria-pressed', String(index === [0,turn-start,end-start][i])));
  }
  function pause() {
    clearTimeout(timer);
    timer = undefined;
    play.innerHTML = icon(reduced ? 'arrow' : 'play');
    play.setAttribute('aria-label', reduced ? '下一阶段' : '播放');
  }
  function move(i) {
    pause();
    range.value = i;
    draw();
  }
  function tick() {
    draw();
    if (range.value === range.max) return pause();
    timer = setTimeout(() => {
      range.stepUp();
      tick();
    }, slow?.getAttribute('aria-pressed') === 'true' ? 200 : 100);
  }
  async function load() {
    const { loadRig, renderer, hipPose, examplePose } = await import('./mannequin.js');
    if (signal.aborted) return;
    poses = Array.from({ length:end-start+1 }, (_,i) => hip ?
      hipPose(clip.frames[start+i], hip.side) : examplePose(i/15));
    const missing = poses.indexOf(null);
    if (missing >= 0) {
      throw new Error(`${clock(clip.frames[start+missing].t,true)} 的肩、髋、膝或踝空间方向不清。请换侧、重选片段，或看独立示意。`);
    }
    const response = await fetch('./assets/rig/KinemIQ_Mannequin.glb', { signal });
    if (!response.ok || response.headers.get('content-type') !== 'model/gltf-binary') {
      throw new Error('人台资源不可用。请确认已重新启动新版 Ray 服务。');
    }
    const rig = await loadRig(await response.arrayBuffer());
    if (signal.aborted) return;
    view = renderer(canvas, rig, poses[0], !hip);
    range.max = poses.length-1;
    draw();
    range.disabled = play.disabled = false;
    range.oninput = () => move(range.value);
    jumps.forEach((btn,i) => {
      btn.disabled = false;
      btn.onclick = () => move([0,turn-start,end-start][i]);
    });
    play.onclick = () => {
      if (timer !== undefined) return pause();
      if (reduced) return move([turn-start,end-start].find(i => i > Number(range.value)) ?? 0);
      if (range.value === range.max) range.value = 0;
      play.setAttribute('aria-label','暂停');
      play.innerHTML = icon('pause');
      tick();
    };
    if (slow) slow.onclick = () => slow.setAttribute('aria-pressed', String(slow.getAttribute('aria-pressed') !== 'true'));
    path.onclick = () => {
      path.setAttribute('aria-pressed', String(path.getAttribute('aria-pressed') !== 'true'));
      draw();
    };
    root.querySelector('[data-reset]').onclick = () => { yaw = .32; pitch = .12; draw(); };
    function rotate(dx, dy) {
      yaw += dx;
      pitch = Math.max(-1.35, Math.min(1.35, pitch+dy));
      draw();
    }
    canvas.onpointerdown = e => {
      if (!e.isPrimary) return;
      canvas.setPointerCapture(e.pointerId);
      drag = e;
    };
    canvas.onpointermove = e => {
      if (drag?.pointerId !== e.pointerId) return;
      rotate((e.clientX-drag.clientX)*.012, (e.clientY-drag.clientY)*.012);
      drag = e;
    };
    canvas.onlostpointercapture = () => { drag = null; };
    canvas.onkeydown = e => {
      const delta = { ArrowLeft:[-.2,0], ArrowRight:[.2,0], ArrowUp:[0,.2], ArrowDown:[0,-.2] }[e.key];
      if (delta) { e.preventDefault(); rotate(...delta); }
    };
    document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); }, { signal });
  }
  load().catch(error => {
    if (signal.aborted) return;
    readout.textContent = '未生成三维动作';
    canvas.hidden = true;
    fail(/WebGL/i.test(error.message) ? '无法使用 WebGL 2，请换支持三维渲染的浏览器。' : error.message);
  });
  return () => {
    controller.abort();
    pause();
    view?.dispose();
  };
}
