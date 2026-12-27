const turn = Math.PI * 2;
const front = Math.PI / 2;
const cx = 80, cy = 35, rx = 63, ry = 25;
const presets = [
  ['side', '侧面', 0],
  ['oblique', '斜侧', .88],
  ['front', '正面', front],
  ['back', '背面', -front],
  ['reset']
];
const normalize = angle => (angle % turn + turn) % turn;
const degrees = angle => Math.round(normalize(angle) * 180 / Math.PI) % 360;
const point = (angle, scale = 1) => [cx + rx * scale * Math.sin(angle), cy - ry * scale * Math.cos(angle)];

export function mountViewDial(nav, setYaw) {
  const buttons = nav.querySelectorAll('button');
  if (buttons.length !== presets.length || !nav.querySelector('#reset')) return () => {};
  const dial = document.createElement('div');
  const ticks = Array.from({ length:24 }, (_, i) => {
    const angle = i * turn / 24;
    const inner = point(angle, i % 6 === 0 ? .8 : .9);
    const outer = point(angle, 1);
    return `M${inner.join(' ')}L${outer.join(' ')}`;
  }).join('');
  dial.className = 'view-dial__ring';
  dial.tabIndex = 0;
  dial.setAttribute('role', 'slider');
  dial.setAttribute('aria-label', '水平视角');
  dial.setAttribute('aria-valuemin', '0');
  dial.setAttribute('aria-valuemax', '359');
  dial.innerHTML = `<svg viewBox="0 0 160 70" preserveAspectRatio="none" aria-hidden="true">
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>
    <path d="${ticks}"/>
    <circle cx="${cx}" cy="${cy}" r="2.5"/>
    <line class="view-dial__needle" x1="${cx}" y1="${cy}"/>
    <circle class="view-dial__tip" r="4"/>
  </svg>`;
  const needle = dial.querySelector('line');
  const tip = dial.querySelector('.view-dial__tip');
  buttons.forEach((button, i) => { button.dataset.direction = presets[i][0]; });
  nav.classList.add('view-dial');
  nav.prepend(dial);

  let yaw, pointer;
  function sync(next) {
    if (yaw === next) return;
    yaw = next;
    const [x, y] = point(yaw - front);
    needle.setAttribute('x2', x);
    needle.setAttribute('y2', y);
    tip.setAttribute('cx', x);
    tip.setAttribute('cy', y);
    const value = degrees(yaw - front);
    const preset = presets.slice(0, 4).find(([, , angle]) => degrees(angle - front) === value);
    dial.setAttribute('aria-valuenow', value);
    dial.setAttribute('aria-valuetext', `${preset ? `${preset[1]}，` : ''}${value} 度`);
  }
  function aim(event) {
    const rect = dial.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width * 160 - cx) / rx;
    const y = ((event.clientY - rect.top) / rect.height * 70 - cy) / ry;
    if (Math.hypot(x, y) >= .18) setYaw(front + Math.atan2(x, -y));
  }
  dial.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || pointer !== undefined) return;
    pointer = event.pointerId;
    dial.focus({ preventScroll:true });
    dial.setPointerCapture(pointer);
    aim(event);
  });
  dial.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) aim(event);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    dial.addEventListener(type, event => {
      if (event.pointerId === pointer) pointer = undefined;
    });
  }
  dial.addEventListener('keydown', event => {
    const step = Math.PI / 180;
    const current = normalize(yaw - front);
    let next;
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowDown': next = current - 5 * step; break;
      case 'ArrowRight': case 'ArrowUp': next = current + 5 * step; break;
      case 'PageDown': next = current - 45 * step; break;
      case 'PageUp': next = current + 45 * step; break;
      case 'Home': next = 0; break;
      case 'End': next = 359 * step; break;
      default: return;
    }
    event.preventDefault();
    setYaw(front + next);
  });
  sync(0);
  return sync;
}
