export function mountPeriodWheel(panel, first, last, initial, month, apply, size, origin) {
  const wheel = panel.querySelector('.journal-period-wheel');
  const track = wheel.firstElementChild;
  const count = last - first + 1;
  let choice = initial, row, activeSize, rendered, settle;
  const label = value => month ? String(value).padStart(2, '0') : String(value);
  const clamp = value => Math.max(first, Math.min(last, value));

  function draw(value) {
    choice = clamp(value);
    if (rendered === choice) return;
    rendered = choice;
    track.innerHTML = '';
    for (let i = Math.max(first, choice - 6); i <= Math.min(last, choice + 6); i++) {
      const option = document.createElement('div');
      option.id = `journal-period-${i}`;
      option.className = 'journal-period-option';
      option.dataset.value = i;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', String(i === choice));
      option.setAttribute('aria-label', `${label(i)} ${month ? '月' : '年'}`);
      option.style.top = `${(i - first + 2) * row}px`;
      option.textContent = label(i);
      track.append(option);
    }
    wheel.setAttribute('aria-activedescendant', `journal-period-${choice}`);
  }

  function select(value) {
    draw(value);
    wheel.scrollTop = (choice - first) * row;
  }

  function resize() {
    if (!wheel.isConnected || !wheel.clientHeight) return;
    const height = wheel.clientHeight / 5;
    if (height === row) return;
    row = height;
    activeSize = Math.min(row * 1.6, Math.max(row * .9, size * 1.12));
    rendered = null;
    wheel.style.setProperty('--period-row', `${row}px`);
    wheel.style.setProperty('--period-active', `${activeSize}px`);
    track.style.height = `${(count + 4) * row}px`;
    select(choice);
  }

  const settleScroll = () => select(first + Math.round(wheel.scrollTop / row));
  wheel.addEventListener('scroll', () => {
    draw(first + Math.round(wheel.scrollTop / row));
    if (!('onscrollend' in wheel)) {
      clearTimeout(settle);
      settle = setTimeout(settleScroll, 160);
    }
  });
  wheel.addEventListener('scrollend', settleScroll);
  wheel.addEventListener('click', event => {
    const option = event.target.closest('[data-value]');
    apply(option ? Number(option.dataset.value) : initial);
  });
  wheel.addEventListener('keydown', event => {
    const changes = { ArrowUp:-1, ArrowDown:1, PageUp:-5, PageDown:5 };
    if (Object.hasOwn(changes, event.key)) select(choice + changes[event.key]);
    else if (event.key === 'Home') select(first);
    else if (event.key === 'End') select(last);
    else if (event.key === 'Enter' || event.key === ' ') apply(choice);
    else return;
    event.preventDefault();
  });
  const observer = new ResizeObserver(resize);
  observer.observe(wheel);
  const cleanup = () => {
    if (wheel.isConnected && panel.open) return;
    observer.disconnect();
    clearTimeout(settle);
    panel.removeEventListener('close', cleanup);
  };
  panel.addEventListener('close', cleanup);
  resize();
  wheel.focus({ preventScroll:true });
  if (origin) {
    const box = track.querySelector('[aria-selected=true]').getBoundingClientRect();
    const flight = document.createElement('div');
    flight.setAttribute('aria-hidden', 'true');
    flight.className = 'journal-period-flight';
    flight.textContent = label(choice);
    Object.assign(flight.style, {
      left:`${box.left}px`, top:`${box.top}px`, width:`${box.width}px`, height:`${box.height}px`,
      fontSize:`${activeSize}px`
    });
    panel.append(flight);
    wheel.classList.add('journal-period-flying');
    const x = origin.left + origin.width / 2 - box.left - box.width / 2;
    const y = origin.top + origin.height / 2 - box.top - box.height / 2;
    const scale = Math.min(.98, size / activeSize);
    const animation = flight.animate([{ transform:`translate(${x}px,${y}px) scale(${scale})` },
      { transform:'none' }], { duration:310, easing:'cubic-bezier(.2,.8,.24,1)' });
    animation.onfinish = animation.oncancel = () => {
      wheel.classList.remove('journal-period-flying');
      flight.remove();
    };
  }
}
