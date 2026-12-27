import { loadTheme } from '../../theme.js';

loadTheme();
const standalone = document.body.classList.contains('motion-index');
const navigation = document.querySelector('.tabs');
const links = [...navigation.querySelectorAll('a')];
const current = links.findIndex(link => link.hasAttribute('aria-current'));
const exercises = {
  pulldown: '高位下拉', row: '坐姿划船', leg: '坐姿腿举', hip: '杠铃臀推', press: '坐姿推胸'
};
const entries = links.map(link => {
  const file = new URL(link.href).pathname.split('/').pop().replace(/\.html$/, '');
  return { link, title:exercises[file], cover:`${file}-cover.webp?v=2` };
});

function mountDeck() {
  const trigger = document.createElement('button');
  trigger.className = 'motion-more';
  trigger.type = 'button';
  trigger.textContent = '更多';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'motion-deck');
  trigger.setAttribute('aria-expanded', 'false');
  const dialog = document.createElement(standalone ? 'main' : 'dialog');
  dialog.id = 'motion-deck';
  dialog.className = standalone ? 'motion-deck deck-page' : 'motion-deck';
  dialog.setAttribute('aria-labelledby', 'motion-deck-title');
  dialog.innerHTML = `<div class="deck-top">
    ${standalone ? '<h1 id="motion-deck-title">三维动作库</h1><a href="../../?tab=library">返回学习库</a>' :
      '<h2 id="motion-deck-title">三维动作库</h2><button type="button" class="deck-close" autofocus>关闭</button>'}
  </div>
  <div class="deck-gallery">
    <div class="deck-names" aria-hidden="true"></div>
    <div class="deck-cards"></div>
  </div>
  <div class="deck-controls">
    <button type="button" data-step="-1" aria-label="上一个动作">←</button>
    <div class="deck-count"><span class="deck-announcement" role="status"></span><span aria-hidden="true"></span><small>左右滑动 · 点击打开</small></div>
    <button type="button" data-step="1" aria-label="下一个动作">→</button>
  </div>`;
  const names = dialog.querySelector('.deck-names');
  const cards = dialog.querySelector('.deck-cards');
  const gallery = dialog.querySelector('.deck-gallery');
  const status = dialog.querySelector('[role="status"]');
  const count = status.nextElementSibling;
  for (const { link, title } of entries) {
    const name = document.createElement('span');
    name.textContent = title;
    names.append(name);
    const card = link.cloneNode();
    const url = new URL(card.href);
    url.search = new URL(import.meta.url).search;
    card.href = url.href;
    card.removeAttribute('aria-current');
    card.className = 'deck-card';
    card.setAttribute('aria-label', `打开${title}`);
    const image = document.createElement('img');
    image.alt = '';
    image.draggable = false;
    card.append(image);
    cards.append(card);
  }
  const covers = [...cards.children];
  const labels = [...names.children];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = index => (index % entries.length + entries.length) % entries.length;
  let selection = current, pointer, suppressClick = false, busy = false, loaded = false;
  let flight;

  function draw(position) {
    const half = entries.length / 2;
    const center = wrap(Math.round(position));
    covers.forEach((card, index) => {
      labels[index].classList.toggle('is-current', index === center);
      const offset = wrap(index - position + half) - half;
      const distance = Math.abs(offset);
      for (const element of [card, labels[index]]) {
        element.style.setProperty('--offset', offset);
        element.style.setProperty('--distance', distance);
      }
      card.style.zIndex = Math.round((entries.length - distance) * 100);
    });
  }

  function select(index, focus = false) {
    selection = wrap(index);
    covers.forEach((card, i) => { card.tabIndex = i === selection ? 0 : -1; });
    count.textContent = `${selection + 1} / ${entries.length}`;
    status.textContent = `${entries[selection].title} · ${count.textContent}`;
    draw(selection);
    if (focus) covers[selection].focus({ preventScroll:true });
  }

  function showCovers() {
    if (loaded) return;
    covers.forEach((card, i) => { card.firstElementChild.src = entries[i].cover; });
    loaded = true;
  }

  function selectLandingCard() {
    const saved = history.state?.motionSelection;
    select(Number.isInteger(saved) && covers[saved] ? saved : 0);
  }

  function fold(direction, update) {
    if (reduced.matches || !document.startViewTransition) {
      update();
      return;
    }
    busy = true;
    root.dataset.deckFold = direction;
    const fit = () => {
      const box = cards.getBoundingClientRect();
      const { clientWidth:width, clientHeight:height } = root;
      const scale = .62;
      root.style.setProperty('--fold-scale', scale);
      root.style.setProperty('--fold-x', `${box.left + box.width / 2 - width / 2}px`);
      root.style.setProperty('--fold-y', `${box.top + box.height / 2 - height / 2}px`);
      root.style.setProperty('--fold-clip-x', `${Math.max(0, (width - box.width / scale) / 2)}px`);
      root.style.setProperty('--fold-clip-y', `${Math.max(0, (height - box.height / scale) / 2)}px`);
    };
    document.startViewTransition(() => {
      if (direction === 'close') fit();
      update();
      if (direction === 'open') fit();
    }).finished.catch(error => {
      console.error('动作库过渡失败', error);
    }).finally(() => {
      delete root.dataset.deckFold;
      busy = false;
    });
  }

  function open() {
    if (busy || dialog.open) return;
    showCovers();
    suppressClick = false;
    select(current);
    fold('open', () => {
      dialog.showModal();
      root.classList.add('deck-open');
      trigger.setAttribute('aria-expanded', 'true');
    });
  }

  function close() {
    if (busy || !dialog.open) return;
    fold('close', () => {
      dialog.close();
      root.classList.remove('deck-open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus({ preventScroll:true });
    });
  }

  function expand(card) {
    busy = true;
    const box = card.getBoundingClientRect();
    flight = document.createElement('div');
    flight.className = 'deck-flight';
    flight.setAttribute('aria-hidden', 'true');
    flight.append(...Array.from(card.children, child => child.cloneNode(true)));
    dialog.append(flight);
    dialog.classList.add('deck-leaving');
    const animation = flight.animate([
      { inset:`${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px`, borderRadius:'24px' },
      { inset:'0px', borderRadius:'0px' }
    ], { duration:360, easing:'cubic-bezier(.22,.74,.22,1)', fill:'both' });
    animation.onfinish = () => location.assign(card.href);
  }

  trigger.addEventListener('click', open);
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.querySelector('.deck-close')?.addEventListener('click', close);
  dialog.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    if (!busy) select(selection + Number(button.dataset.step));
  }));
  const keyboardTarget = standalone ? document : dialog;
  keyboardTarget.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (!busy) select(event.key === 'Home' ? 0 : event.key === 'End' ? entries.length - 1
      : selection + (event.key === 'ArrowLeft' ? -1 : 1), true);
  });
  gallery.addEventListener('click', event => {
    const card = event.target.closest('.deck-card');
    if (!card) return;
    if (busy || (suppressClick && event.detail)) { event.preventDefault(); return; }
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    if (card === covers[current]) {
      event.preventDefault();
      close();
    } else {
      if (standalone) history.replaceState({ motionSelection:covers.indexOf(card) }, '');
      if (!reduced.matches && card.animate) {
        event.preventDefault();
        expand(card);
      }
    }
  });
  gallery.addEventListener('pointerdown', event => {
    if (busy || !event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    pointer = { id:event.pointerId, x:event.clientX, moved:false };
  });
  gallery.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    const distance = pointer.x - event.clientX;
    if (!pointer.moved && Math.abs(distance) < 8) return;
    if (!pointer.moved) {
      pointer.moved = true;
      suppressClick = true;
      gallery.setPointerCapture(event.pointerId);
      gallery.classList.add('deck-dragging');
    }
    const stride = Math.max(75, cards.clientWidth * .4);
    pointer.steps = distance / stride;
    draw(selection + pointer.steps);
  });
  function release(event) {
    if (pointer?.id !== event.pointerId || (event.type === 'lostpointercapture' && event.target !== gallery)) return;
    const steps = pointer.steps || 0;
    const moved = pointer.moved;
    pointer = null;
    gallery.classList.remove('deck-dragging');
    if (moved) select(selection + (event.type === 'pointerup' && Math.abs(steps) >= .26
      ? Math.sign(steps) * Math.max(1, Math.round(Math.abs(steps))) : 0));
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    gallery.addEventListener(type, release);
  }
  gallery.addEventListener('dragstart', event => event.preventDefault());
  window.addEventListener('pageshow', event => {
    if (!event.persisted || (!standalone && !dialog.open)) return;
    busy = false;
    flight?.remove();
    dialog.classList.remove('deck-leaving');
    if (standalone) return selectLandingCard();
    dialog.close();
    root.classList.remove('deck-open');
    trigger.setAttribute('aria-expanded', 'false');
  });
  navigation.hidden = true;
  document.body.append(dialog);
  if (standalone) {
    document.querySelector('header').hidden = true;
    showCovers();
    selectLandingCard();
  } else navigation.after(trigger);
}

if (entries.every(entry => entry.title) && (standalone || (current >= 0 &&
    typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function'))) mountDeck();

if (!standalone) import(document.querySelector('link[rel="modulepreload"]').href).catch(error => {
  document.querySelector('#status').textContent = '三维人台加载失败，请刷新页面。';
  console.error(error);
});
