// Map positions are for the front-view selector only. The overlay uses the lesson's 3D tracks.
const landmarks = [
  ['头',72,16], ['颈',72,35], ['肩',49,43,30], ['胸椎',72,57],
  ['肘',43,74,30], ['腰',72,79], ['腕',39,103,30], ['髋',58,102],
  ['骨盆',72,105], ['膝',58,145,34], ['踝',58,187], ['前脚掌',51,198]
];
const figureWidth = 144;
const chains = [['头','颈','胸椎','腰','骨盆']];
for (const side of ['_r','_l']) {
  chains.push(['颈','肩'+side,'肘'+side,'腕'+side],
    ['骨盆','髋'+side,'膝'+side,'踝'+side,'前脚掌'+side]);
}

const part = name => name.split('_')[0];
const mapX = (name, x) => name.endsWith('_l') ? figureWidth - x : x;
const positions = new Map(landmarks.map(([name, x, y]) => [name, [x, y]]));
const bonePaths = chains.map(chain => 'M' + chain.map(name => {
  const [x, y] = positions.get(part(name));
  return `${mapX(name, x)} ${y}`;
}).join(' ')).join(' ');
const figure = `<svg viewBox="0 0 ${figureWidth} 208" aria-hidden="true">
  <path id="joint-side" d="M72 4C65 4 61 9 62 17Q62 24 67 28L67 32Q63 35 51 37
    Q44 38 43 47L38 71Q36 81 35 102L32 112Q32 119 35 119Q38 118 39 113
    L42 107Q46 89 48 76L51 56Q54 66 55 77Q55 86 51 97Q49 106 51 121
    L53 146Q50 154 54 175L54 186Q53 191 48 194Q44 197 46 201Q50 204 62 200
    Q65 199 63 191L62 185 63 171Q67 157 64 147L68 120Q69 113 72 111Z"/>
  <use href="#joint-side" transform="translate(${figureWidth} 0) scale(-1 1)"/>
  <path class="joint-bones" d="${bonePaths}"/>
</svg>`;

export function jointGroups(key, joints) {
  const names = Object.keys(joints);
  const focus = key === 'hip' ? ['髋'] : key === 'leg' ? ['膝','踝'] : ['肘','腕'];
  const groups = new Map([['重点', names.filter(k => focus.includes(part(k)))], ['全部', names]]);
  for (const [label] of landmarks) {
    const tracks = names.filter(k => part(k) === label);
    if (tracks.length) groups.set(label, tracks);
  }
  return groups;
}

function mountPicker(root, groups, onSelect) {
  const label = name => [...new Set(groups.get(name).map(part))].join('、');
  root.innerHTML = `<small>点选人体关节</small><span class="joint-name"></span>
    <div class="joint-modes">
      <button type="button" role="radio" data-joint="重点" aria-label="重点 · ${label('重点')}">重点</button>
      <button type="button" role="radio" data-joint="全部">全部</button>
    </div>
    <div class="joint-figure">${figure}</div>`;
  const map = root.querySelector('.joint-figure');
  const readout = root.querySelector('.joint-name');
  for (const [name,x,y,diameter = 24] of landmarks) {
    const tracks = groups.get(name);
    if (!tracks) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'joint-pin';
    button.dataset.joint = name;
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('role', 'radio');
    // Both sides are one choice, with two separate hit areas and one keyboard stop.
    const pinXs = tracks.map(k => mapX(k, x));
    button.style.left = `${pinXs[0]}px`;
    button.style.top = `${y}px`;
    button.style.width = button.style.height = `${diameter}px`;
    for (const position of pinXs) {
      const pin = document.createElement('span');
      pin.style.left = `${position - pinXs[0]}px`;
      button.append(pin);
    }
    map.append(button);
  }
  const options = [...root.querySelectorAll('[data-joint]')];
  function choose(button) {
    const name = button.dataset.joint;
    const selected = groups.get(name);
    for (const option of options) {
      option.tabIndex = option === button ? 0 : -1;
      option.setAttribute('aria-checked', String(option === button));
      option.classList.toggle('is-lit', selected.some(k => part(k) === option.dataset.joint));
    }
    readout.textContent = name === '全部' ? '全部关节' : label(name);
    onSelect(name);
  }
  for (const button of options) button.onclick = () => choose(button);
  root.onkeydown = event => {
    const index = options.indexOf(event.target);
    let next;
    switch (event.key) {
      case 'ArrowUp': case 'ArrowLeft': next = (index + options.length - 1) % options.length; break;
      case 'ArrowDown': case 'ArrowRight': next = (index + 1) % options.length; break;
      case 'Home': next = 0; break;
      case 'End': next = options.length - 1; break;
      default: return;
    }
    event.preventDefault();
    choose(options[next]);
    options[next].focus();
  };
  choose(options[0]);
  root.parentElement.hidden = false;
}

// Four lessons retrace a one-way mesh. Keep the outbound portion muted as the return unfolds.
export function jointTrace(line, lo, current, returning) {
  const forward = line.slice(0, lo + 1).concat([current]);
  return returning ? { previous:forward, trail:line.slice(lo + 1).reverse().concat([current]) } : { trail:forward };
}

export function jointLayer(canvas, joints, key) {
  const layer = document.querySelector('#overlay'), ctx = layer.getContext('2d');
  if (!ctx) throw Error('关节图层不可用');
  const points = document.querySelector('#points'), paths = document.querySelector('#paths');
  const picker = document.querySelector('#joint');
  const theme = getComputedStyle(picker);
  const accent = theme.getPropertyValue('--joint-accent').trim();
  const edge = theme.getPropertyValue('--joint-edge').trim();
  const groups = jointGroups(key, joints);
  const names = groups.get('全部');
  const on = button => button.getAttribute('aria-pressed') === 'true';
  let selection;

  function draw(t, lo, hi, c, s, a, b, origin, size, returning) {
    if (layer.width !== canvas.width || layer.height !== canvas.height) {
      layer.width = canvas.width;
      layer.height = canvas.height;
    }
    ctx.clearRect(0, 0, layer.width, layer.height);
    const showPoints = on(points), showPaths = on(paths);
    if (!showPoints && !showPaths) return;
    const unit = layer.width / canvas.clientWidth;
    const active = groups.get(selection);
    const all = selection === '全部';
    // Match the vertex shader's orthographic projection and interpolated pose.
    function project([x,y,z]) {
      x -= origin[0]; y -= origin[1]; z -= origin[2];
      return [(layer.width + size * (x*s - y*c)) / 2, (layer.height - size * (b*(x*c + y*s) + z*a)) / 2];
    }
    const current = {};
    for (const k of names) {
      const track = joints[k];
      current[k] = project(track[lo].map((v,i) => v + (track[hi][i] - v) * (t - lo)));
    }
    function stroke(line, color, width) {
      ctx.beginPath();
      ctx.moveTo(...line[0]);
      for (let i = 1; i < line.length; i++) ctx.lineTo(...line[i]);
      ctx.strokeStyle = color;
      ctx.lineWidth = width * unit;
      ctx.stroke();
    }
    function trace(line) {
      if (!line.some(([x,y]) => Math.hypot(x - line[0][0], y - line[0][1]) > .5 * unit)) return;
      stroke(line, '#ffffffdd', 5);
      stroke(line, edge, 3.3);
      stroke(line, accent, 2.2);
    }
    function dot(k, lit) {
      const radius = lit ? (all ? 3.5 : 5) : 2.4;
      ctx.beginPath();
      ctx.arc(...current[k], radius * unit, 0, 2 * Math.PI);
      ctx.fillStyle = lit ? accent : '#24292a';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5 * unit;
      ctx.stroke();
      if (lit) {
        ctx.beginPath();
        ctx.arc(...current[k], (radius + 1.3) * unit, 0, 2 * Math.PI);
        ctx.strokeStyle = edge;
        ctx.lineWidth = unit;
        ctx.stroke();
      }
    }
    ctx.lineCap = ctx.lineJoin = 'round';
    if (showPoints) {
      ctx.globalAlpha = all ? .8 : .42;
      for (const chain of chains) {
        const line = chain.map(k => current[k]);
        if (!line.every(Boolean)) continue;
        stroke(line, '#fff', 2.4);
        stroke(line, '#22292f', 1);
      }
      for (const k of names) if (!active.includes(k)) dot(k, false);
      ctx.globalAlpha = 1;
    }
    if (showPaths) for (const k of active) {
      const { previous, trail } = jointTrace(joints[k].map(project), lo, current[k], returning);
      if (previous) {
        ctx.globalAlpha = .35;
        trace(previous);
        ctx.globalAlpha = 1;
      }
      trace(trail);
    }
    if (showPoints) for (const k of active) dot(k, true);
  }

  function bind(refresh) {
    mountPicker(picker, groups, name => {
      selection = name;
      refresh();
    });
    for (const button of [points, paths]) button.onclick = () => {
      button.setAttribute('aria-pressed', String(!on(button)));
      refresh();
    };
  }
  return { draw, bind };
}
