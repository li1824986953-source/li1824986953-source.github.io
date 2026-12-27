const range = document.querySelector('input[aria-label="动作进度"]');
const times = document.getElementById('times');
const marks = [...document.querySelectorAll('#marks button')];

function scale(seconds) {
  const major = seconds > 6 ? 2 : seconds > 3 ? 1 : .5;
  const ticks = [];
  for (let i = 0; i * major / 10 < seconds; i++) {
    const time = i * major / 10;
    const label = i % 10 === 0 && (seconds - time) / seconds >= .15;
    ticks.push(`<i class="${i % 10 === 0 ? 'long' : i % 5 === 0 ? 'medium' : ''}"
      style="left:${time / seconds * 100}%">${label ? `<span>${Number.isInteger(time) ? String(time).padStart(2, '0') : time}</span>` : ''}</i>`);
  }
  ticks.push(`<i class="long" style="left:100%"><span>${seconds.toFixed(2)}</span></i>`);
  return ticks.join('');
}

function mount({ duration, turn, phases }) {
  const seconds = duration / 1000;
  const stops = [0, turn, 1];
  const dial = document.createElement('div');
  dial.className = 'timeline';
  dial.innerHTML = `<div class="time-track" aria-hidden="true">
    <div class="time-scale">${scale(seconds)}</div>
    ${stops.map(value => `<b style="left:${value * 100}%"></b>`).join('')}
    <div class="time-cursor"></div><span class="time-readout"></span><span class="time-mode"></span>
  </div><span class="time-help" id="time-help">拖动定位，上移微调。方向键逐格调整，Home 和 End 跳至首尾。</span>`;
  // Keep scrubbing and the original transport in view with the model, above the joint map.
  document.querySelector('section .layers').before(dial, times.parentElement, document.getElementById('marks'));
  dial.append(range);
  range.setAttribute('aria-describedby', 'time-help');
  dial.title = '拖动定位 · 向上移或按住 Shift 微调';
  const track = dial.querySelector('.time-track');
  const readout = track.querySelector('.time-readout');
  const mode = track.querySelector('.time-mode');
  const nodes = track.querySelectorAll('b');
  let drag, phase = -1;

  function update() {
    const progress = range.valueAsNumber / Number(range.max);
    const time = times.textContent.split(' / ')[0];
    const active = marks.findIndex(mark => mark.getAttribute('aria-pressed') === 'true');
    track.style.setProperty('--position', `${progress * 100}%`);
    readout.textContent = time.padStart(5, '0');
    range.setAttribute('aria-valuetext', `${time} 秒，共 ${seconds.toFixed(2)} 秒，${phases[active][0]}`);
    if (phase !== active) {
      phase = active;
      nodes.forEach((node, index) => node.classList.toggle('active', index === active));
    }
  }

  function seek(event) {
    const { left, width } = drag.bounds;
    const fine = event.shiftKey || drag.y - event.clientY > 36;
    const dx = (event.clientX - drag.x) / width;
    drag.x = event.clientX;
    const absolute = (event.clientX - left) / width;
    const value = fine ? drag.value + dx / 6 : absolute + drag.offset;
    drag.value = Math.max(0, Math.min(1, value));
    if (fine) drag.offset = drag.value - absolute;
    const snap = fine ? -1 : stops.findIndex(stop => Math.abs(stop - drag.value) * width <= 7);
    dial.classList.toggle('snapped', snap !== -1);
    mode.classList.toggle('at-start', drag.value > .55);
    mode.textContent = fine ? '微调 1:6' : snap !== -1 ? phases[snap][0] : '';
    if (snap !== -1) {
      // The exact turn can fall between two steps of the native slider.
      if (drag.snap !== snap) marks[snap].click();
    } else {
      range.valueAsNumber = Math.round(drag.value * Number(range.max));
      range.dispatchEvent(new Event('input', { bubbles:true }));
    }
    drag.snap = snap;
  }

  dial.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    range.focus({ preventScroll:true });
    dial.setPointerCapture(event.pointerId);
    const bounds = track.getBoundingClientRect();
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, bounds, offset:0,
      value:(event.clientX - bounds.left) / bounds.width };
    dial.classList.add('scrubbing');
    seek(event);
  });
  dial.addEventListener('pointermove', event => {
    if (drag?.id === event.pointerId) seek(event);
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    if (event.type === 'pointerup') seek(event);
    drag = null;
    dial.classList.remove('scrubbing', 'snapped');
    mode.textContent = '';
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) dial.addEventListener(type, release);
  update();
  return update;
}

// The stage updates the range, phase and time in one render. Follow that frame, not a second clock.
let sync;
function onFrame() {
  if (sync) sync();
  else if (window.lesson && times.textContent) sync = mount(window.lesson);
}
new MutationObserver(onFrame).observe(times, { childList:true });
onFrame();
