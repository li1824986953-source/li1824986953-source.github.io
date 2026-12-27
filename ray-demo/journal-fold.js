const duration = 1120;
const ease = 'cubic-bezier(.37,.02,.2,1)';

export function calendarSource(body, opening) {
  const heading = body.querySelector('.journal-heading');
  const grid = body.querySelector(opening ? '.year-grid' : '.weekdays');
  if (!heading || !grid) return null;
  return { heading, grid, title:heading.getBoundingClientRect(), bounds:grid.getBoundingClientRect() };
}

// The year's real dots travel in both directions. Only the target month spans the entire timeline.
export function foldCalendar(body, scroll, source, before, after, date, opening, progress) {
  const year = opening ? before : after;
  const month = opening ? after : before;
  const yearGrid = opening ? source.grid : body.querySelector('.year-grid');
  const heading = body.querySelector('.journal-heading');
  const bounds = body.getBoundingClientRect();
  const viewport = scroll.getBoundingClientRect();
  const cx = bounds.left + bounds.width / 2;
  const cy = viewport.top + viewport.height * .55;
  const selected = year.get(date);
  if (!selected || !month.has(date)) return;
  const index = Number(date.slice(5, 7)) - 1;
  const row = Math.floor(index / 3);
  const layer = document.createElement('div');
  layer.className = 'calendar-fold';
  layer.inert = true;
  layer.style.top = `${viewport.top - bounds.top}px`;
  layer.style.height = `${viewport.height}px`;
  for (const [node, box] of [[source.heading, source.title], [source.grid, source.bounds]]) {
    Object.assign(node.style, { left:`${box.left - bounds.left}px`, top:`${box.top - viewport.top}px`,
      width:`${box.width}px`, height:`${box.height}px` });
    layer.append(node);
  }
  body.append(layer);
  const tiles = Array.from(yearGrid.querySelectorAll('.day-grid'), grid => grid.getBoundingClientRect());
  const oldSelection = yearGrid.querySelector('.selected');
  const oldRect = oldSelection && year.get(oldSelection.dataset.point).rect;
  if (opening && oldSelection !== selected.dot) {
    oldSelection?.classList.remove('selected');
    selected.dot.classList.add('selected');
  }
  const animations = [];
  const play = (node, frames) => {
    const animation = node.animate(frames, { duration, direction:opening ? 'reverse' : 'normal', fill:'both' });
    if (progress != null) animation.currentTime = (opening ? 1 - progress : progress) * duration;
    animations.push(animation);
    return animation;
  };
  const fade = (node, start, end, show) => play(node, [
    { opacity:show ? 0 : 1, offset:0 }, { opacity:show ? 0 : 1, offset:start },
    { opacity:show ? 1 : 0, offset:end }, { opacity:show ? 1 : 0, offset:1 }
  ]);
  const monthTitle = opening ? heading : source.heading;
  const yearTitle = opening ? source.heading : heading;
  const slide = (node, from, to) => play(node, [
    { transform:from, offset:0 }, { transform:from, offset:.08, easing:ease },
    { transform:to, offset:.38 }, { transform:to, offset:1 }
  ]);
  slide(monthTitle.querySelector('h2 button'), 'none', 'translateY(-115%)');
  slide(yearTitle.querySelector('h2 button'), 'translateY(115%)', 'none');
  const title = heading.getBoundingClientRect();
  const shift = `translateY(${source.title.top - title.top + (source.title.height - title.height) / 2}px)`;
  for (const control of heading.querySelectorAll(':scope > button')) {
    slide(control, opening ? 'none' : shift, opening ? shift : 'none');
  }
  fade(opening ? body.querySelector('.weekdays') : source.grid, 0, .16, false);
  if (opening) {
    play(body.querySelector('.journal-calendar .day-grid'), [{ opacity:0 }, { opacity:0 }]);
    const memo = body.querySelector('[data-j=memo]');
    if (memo) fade(memo, 0, .15, false);
  }
  for (const label of yearGrid.querySelectorAll('strong')) fade(label, .84, 1, true);
  const number = document.createElement('span');
  number.className = 'fold-number';
  number.textContent = selected.dot.dataset.number;
  number.style.transform = `scale(${selected.rect.width / month.get(date).rect.width})`;
  selected.dot.append(number);
  fade(number, .02, .16, false);

  for (const [iso, { dot, rect }] of year) {
    const i = Number(iso.slice(5, 7)) - 1;
    const tile = tiles[i];
    const dx = cx - tile.left - tile.width / 2;
    const dy = cy - tile.top - tile.height / 2;
    const primary = i === index;
    const inRow = Math.floor(i / 3) === row;
    const start = month.get(iso)?.rect;
    const pose = (offset, x, y, sx, sy, opacity) => ({
      offset, transform:`translate(${x}px,${y}px) scale(${sx},${sy})`, opacity, easing:ease
    });
    const frames = [];
    if (start) {
      const scale = start.width / rect.width;
      frames.push(pose(0, start.left - rect.left + (start.width - rect.width) / 2,
        start.top - rect.top + (start.height - rect.height) / 2, scale, scale, 1));
    } else frames.push(pose(0, dx, dy, 1, 1, 0));
    frames.push(pose(.31, dx, dy, 1, 1, primary ? 1 : 0));
    if (inRow) frames.push(pose(.435, dx * .52, dy, 1.28, .89, 1));
    // Unfold the extra rows from narrow horizontal pleats before restoring their full spacing.
    const localY = rect.top + rect.height / 2 - tile.top - tile.height / 2;
    const band = Math.floor(i / 3) - 1.5;
    frames.push(pose(.56, 0, inRow ? dy : dy - localY * .88, 1, inRow ? 1 : .32, inRow ? 1 : 0));
    frames.push(pose(.69, 0, dy + band * tile.height * .94 - localY * .31, 1, .85, 1));
    const distance = Math.abs(band);
    frames.push(pose(.85 + distance * .04, 0, 0, 1, 1, 1));
    if (opening && iso === date && oldRect && oldSelection !== dot) {
      frames.push(pose(1, oldRect.left - rect.left, oldRect.top - rect.top, 1, 1, 1));
    } else frames.push(pose(1, 0, 0, 1, 1, 1));
    if (start && dot.classList.contains('today')) {
      frames[0].outlineWidth = frames[0].outlineOffset = `${2 * rect.width / start.width}px`;
      frames[1].outlineWidth = '1.5px';
      frames[1].outlineOffset = '1px';
    }
    play(dot, frames);
  }

  const clock = animations[0];
  const listeners = new AbortController();
  function stop(nextDate) {
    if (listeners.signal.aborted) return;
    const position = clock.effect.getComputedTiming().progress;
    listeners.abort();
    for (const animation of animations) animation.cancel();
    animations.length = 0;
    number.remove();
    layer.remove();
    if (nextDate === date) return position;
  }
  clock.onfinish = stop;
  window.addEventListener('resize', stop, { signal:listeners.signal });
  return { stop };
}
