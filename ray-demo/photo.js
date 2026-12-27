import { button, cameraOption, errorLine, foot, h, heading, icon, picker, pressed, primary, screen, top } from './ui.js';
import { motionFor } from './motion-catalog.js';

const unit = n => Number.isFinite(n) && n >= 0 && n <= 1;
const label = value => typeof value === 'string' ? value.trim() : '';
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function evidence(result) {
  const b = result?.bounds;
  const bounds = b && [b.x, b.y, b.width, b.height].every(unit) && b.width && b.height &&
    b.x + b.width <= 1 && b.y + b.height <= 1 ? { x:b.x, y:b.y, width:b.width, height:b.height } : null;
  const parts = [];
  for (const p of Array.isArray(result?.parts) ? result.parts : []) {
    if (!unit(p?.x) || !unit(p.y) || !label(p.label) || !label(p.evidence)) continue;
    if (bounds && (p.x < b.x || p.y < b.y || p.x > b.x + b.width || p.y > b.y + b.height)) continue;
    if (parts.some(other => Math.hypot(p.x - other.x, p.y - other.y) < .025)) continue;
    parts.push({ label:label(p.label), evidence:label(p.evidence), x:p.x, y:p.y });
    if (parts.length === 3) break;
  }
  return { bounds, parts };
}

export function recognition(result) {
  if (!Array.isArray(result?.candidates) || !label(result?.reason)) {
    throw new Error('没有收到可核对的识别依据，请重试或换张照片。');
  }
  const name = label(result.equipment);
  const equipment = name && name.length <= 80 ? name : null;
  const candidates = [...new Set(result.candidates.map(label).filter(n => n && n.length <= 80 && n !== equipment))].slice(0, 3);
  return { equipment, candidates, reason:label(result.reason), ...evidence(result) };
}

const partNames = [
  ['握把', '把手', '手柄', '握柄'], ['靠背', '靠垫', '背垫'], ['坐垫', '座垫'],
  ['脚踏板', '踏板'], ['挂片杆', '配重片挂杆']
];

// Match the observed label, not a neighbouring object mentioned in its evidence.
export function partsForTip(photo, tip) {
  const bounds = photo.manualBounds || photo.bounds;
  return photo.parts.filter(p => {
    if (bounds && (p.x < bounds.x || p.x > bounds.x + bounds.width ||
        p.y < bounds.y || p.y > bounds.y + bounds.height)) return false;
    if (!tip) return true;
    if (!p.evidence || /疑似|可能|看不清|看不到|遮挡|被挡|遮住|不确定|未确认|无法(?:辨认|确认)/.test(p.label + p.evidence)) return false;
    const name = p.label.replace(/^(?:[左右]侧?|两侧|双侧)/, '');
    if (name.length < 2) return false;
    const names = partNames.find(group => group.includes(name)) || [name];
    const term = names.find(word => tip.includes(word));
    if (!term) return false;
    const side = tip.slice(0, tip.indexOf(term)).match(/([左右])(?:(?:侧|边)[^左右，。；、]*|的)?$/)?.[1];
    return !side || p.label.startsWith(side);
  });
}

export function photoView(photo, size = '') {
  const parts = photo.parts.map(p => p.label).join('、');
  return button('zoom', `<canvas aria-hidden="true"></canvas><span>${icon('focus')}</span>`, `photo-zone ${size}`, '',
    `aria-label="放大我的照片${parts ? `，标出${h(parts)}` : ''}"`);
}

export const thumbOption = checked => `<label class="check"><input type="checkbox" name="thumb" ${checked ? 'checked' : ''}>仅在本机保留小缩略图，方便凭图找回</label>`;

export function captureScreen(view, ai) {
  const { plate, photo } = view;
  const title = plate ? '补拍铭牌' : '认器械';
  const lead = photo ? '确认这张照片。' : plate ? '让铭牌上的字清晰入镜。' : '让整台器械入镜。';
  const tip = photo ? '点图放大核对。每次发送都要先确认。' : plate ? '避开反光。只识别铭牌，不替换整机照片。' : '拍到把手和靠垫，避开旁人。';
  const frame = photo ? photoView(photo, 'preview') :
    `<div class="framing"><div class="corners"></div>${icon('camera')}<span>${plate ? '铭牌近照' : '整机照片'}</span></div>`;
  return screen(`${top(title, button('rename', icon('edit') + '手动输入', 'small'))}
    ${heading(lead, tip)}${frame}
    <div class="pad center">${errorLine()}${photo && !ai ?
      '<small>AI 尚未接通，照片不会上传。可照着铭牌手动输入。</small>' : photo ?
      `<small>同意后仅发送去除定位信息的压缩图给 AI 识别。请避开人脸和个人资料，发出后不能撤回。</small>` :
      `<small>先在本机预览，未经同意不上传。</small>`}
      <div class="inline">${picker('image', '从相册选', false, 'subtle')}${cameraOption('image')}</div>
    </div>${foot(photo ? picker('image', '重拍', true, 'link') + (ai ? primary('identify', '同意并识别') : primary('rename', '手动输入名称')) :
      picker('image', '用系统相机拍照', true, 'action'))}`, '', 'capture');
}

export function identifyScreen(view, nameNotice) {
  const { photo, result, plate } = view;
  const { equipment, candidates, reason } = result;
  const motion = motionFor(equipment);
  const accept = motion ? '看三维演示' : '看教程';
  const title = equipment || (candidates.length ? '还不能确定具体类型' : '暂时无法确认器械');
  const context = equipment ? '最可能的器械 · 具体型号和变式未确认' : '';
  const tip = plate ? '避开反光，正对铭牌拍清文字。也可以退后几步，拍全整台器械。' :
    '从侧前方拍全把手、靠垫和阻力装置，或靠近拍清铭牌上的字。';
  const details = photo.parts.length ? `<details class="evidence"><summary>查看${plate ? '整机' : ''}标注依据</summary>
    ${photo.parts.map(p => `<p><strong>${h(p.label)}</strong> · ${h(p.evidence)}</p>`).join('')}</details>` : '';
  const plateLabel = plate ? '重拍铭牌' : '补拍铭牌';
  return screen(`${top(plate ? '铭牌识别 · 图为整机' : '识别结果', button('rename', icon('edit') + (equipment ? '纠正名称' : '手动输入'), 'small'))}
    ${heading(title, reason, context)}
    ${photoView(photo)}<div class="pad">
      ${details}
      ${equipment ? `${thumbOption(view.thumb)}
        <small>点「${accept}」才记录器械名，不重传照片。${motion ? `已匹配「${motion.title}」，无需联网搜教程。` : h(nameNotice)}</small>` :
      `<p class="muted center">${tip}</p>`}
      ${errorLine()}
    </div>${foot(button('retake', '重拍整机', 'link') +
      button('plate', icon('camera') + plateLabel, equipment ? 'subtle' : 'action') +
      (equipment ? primary('accept', accept) : ''))}`, '', 'identify');
}

function drawMarks(ctx, parts, rect, w, h, font, compact, selected) {
  ctx.font = `500 ${font}px "Ray SC","Noto Sans SC",sans-serif`;
  ctx.textBaseline = 'middle';
  const rows = [], height = font + 8;
  const pins = parts.map(p => ({ label:p.label, x:rect.x + p.x * rect.w, y:rect.y + p.y * rect.h,
    active:!selected || selected.includes(p) }));
  if (selected) pins.sort((a, b) => b.active - a.active);
  for (const { label, x, y, active } of pins) {
    if (compact && rows.some(r => Math.hypot(r.x - x, r.y - y) < height + 4)) continue;
    const width = ctx.measureText(label).width + 12;
    if (width > w * .51) continue;
    const left = x < w / 2;
    const tx = left ? 3 : w - width - 3;
    let ty;
    for (let i = 0; i < h / height + 2; i++) {
      const yy = clamp(y + (i % 2 ? 1 : -1) * (Math.floor(i / 2) + 1) * (height + 4), height / 2, h - height / 2);
      if (rows.some(r => Math.abs(yy - r.ty) < height + 2) ||
          pins.some(p => p.x > tx - 8 && p.x < tx + width + 8 && Math.abs(p.y - yy) < height / 2 + 8)) continue;
      ty = yy;
      break;
    }
    if (ty === undefined) continue;
    const elbow = clamp(x + (left ? -1 : 1) * Math.abs(y - ty), 7, w - 7);
    if (compact && rows.some(r => Math.abs(r.y - ty) < 9 && (left ? r.x < elbow + 9 : r.x > elbow - 9))) continue;
    rows.push({ x, y, ty, active });
    ctx.globalAlpha = active ? 1 : .24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(elbow, ty);
    ctx.lineTo(tx + width / 2, ty);
    for (const [color, line] of [['#fafaf8', 3.7], ['#141413', 1.3]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = line;
      ctx.stroke();
    }
    ctx.fillStyle = '#fafaf8';
    ctx.fillRect(tx, ty - height / 2, width, height);
    ctx.fillStyle = '#141413';
    ctx.fillText(label, tx + 6, ty);
  }
  for (const { x, y, active } of rows) {
    ctx.globalAlpha = active ? 1 : .32;
    for (const [color, radius] of [['white', 7], ['#141413', 5.8], [active ? '#ef792d' : '#cececa', 4.5]]) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

// Feather outwards only: no pixel inside the observed or user-selected rectangle is softened.
function fadeEdges(ctx, frame, b) {
  const { x, y, w, h } = frame;
  const left = x + b.x * w, right = left + b.width * w;
  const top = y + b.y * h, bottom = top + b.height * h;
  const edge = Math.min(w, h) * .055;
  for (const line of [[left, 0, left - edge, 0], [right, 0, right + edge, 0],
    [0, top, 0, top - edge], [0, bottom, 0, bottom + edge]]) {
    const gradient = ctx.createLinearGradient(...line);
    gradient.addColorStop(0, 'rgba(250,250,248,0)');
    gradient.addColorStop(1, 'rgba(250,250,248,.76)');
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, w, h);
  }
}

export function mountPhoto(canvas, photo, zoomed = false, tip = '') {
  const image = new Image();
  const ctx = canvas.getContext('2d');
  let raw = false, frame = null, disposed = false;
  function paint() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (disposed || !image.naturalWidth || !w || !h) return;
    const scale = Math.min(3, devicePixelRatio, 3072 / Math.max(w, h));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.scale(scale, scale);
    ctx.imageSmoothingQuality = 'high';
    const margin = photo.parts.length && !raw ? 10 : 0;
    const ratio = Math.min((w - 2 * margin) / image.naturalWidth, (h - 2 * margin) / image.naturalHeight);
    const width = image.naturalWidth * ratio, height = image.naturalHeight * ratio;
    const x = (w - width) / 2, y = (h - height) / 2;
    frame = { x, y, w:width, h:height };
    ctx.drawImage(image, x, y, width, height);
    if (raw) return;
    const b = photo.manualBounds || photo.bounds;
    if (b) fadeEdges(ctx, frame, b);
    const visible = partsForTip(photo);
    const font = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const compact = canvas.matches('.identify canvas,.course canvas');
    drawMarks(ctx, visible, frame, w, h, Math.max(13, font * (zoomed ? 1 : .86)), compact,
      tip ? partsForTip(photo, tip) : null);
  }
  const observer = new ResizeObserver(paint);
  observer.observe(canvas);
  image.onload = paint;
  image.onerror = () => {
    if (!disposed) canvas.replaceWith('照片无法显示，请重选。');
  };
  image.src = photo.data;
  return {
    dispose() { disposed = true; observer.disconnect(); },
    focus(text) { tip = text; paint(); },
    original(on) { raw = on; paint(); },
    locate(event) {
      if (!frame) return null;
      const rect = canvas.getBoundingClientRect();
      return {
        x:clamp((event.clientX - rect.left - frame.x) / frame.w, 0, 1),
        y:clamp((event.clientY - rect.top - frame.y) / frame.h, 0, 1)
      };
    }
  };
}

export function zoomPhoto(panel, photo, tip) {
  panel.className = 'lightbox';
  panel.innerHTML = `<div class="panel-head"><h2 id="panel-title">${photo.miniature ? '本机缩略图 · 未保存原图' : '我的照片'}</h2>${button('dismiss', icon('close'), '', '', 'aria-label="关闭"')}</div>
    <div class="zoom-view"><canvas aria-label="本次照片"></canvas></div>
    <small role="status"></small>
    <div class="inline">${button('original', '看原图', 'subtle', '', pressed(false))}${button('box', '框选主体', 'subtle')}${button('enlarge', icon('plus') + '放大', 'subtle')}</div>`;
  panel.showModal();
  const canvas = panel.querySelector('canvas');
  const scene = mountPhoto(canvas, photo, true, tip);
  const info = panel.querySelector('small');
  const original = panel.querySelector('[data-a=original]');
  const box = panel.querySelector('[data-a=box]');
  let raw = false, corner, selecting = false;
  function reset(show) {
    selecting = false;
    info.textContent = '';
    raw = show;
    original.hidden = !(photo.manualBounds || photo.bounds || photo.parts.length);
    original.setAttribute('aria-pressed', String(raw));
    original.textContent = raw ? '看重点' : '看原图';
    box.textContent = photo.manualBounds ? '清除框选' : '框选主体';
    scene.original(raw);
  }
  reset(false);
  original.onclick = () => reset(!raw);
  box.onclick = () => {
    if (photo.manualBounds || selecting) {
      delete photo.manualBounds;
      reset(false);
      return;
    }
    reset(true);
    selecting = true;
    corner = null;
    box.textContent = '取消框选';
    info.textContent = '点器械外框的左上角；框外只在本机淡化，不裁掉原图。';
  };
  canvas.onclick = event => {
    if (!selecting) return;
    const point = scene.locate(event);
    if (!point) return;
    if (!corner) {
      corner = point;
      info.textContent = '再点器械外框的右下角。';
      return;
    }
    if (point.x - corner.x < .05 || point.y - corner.y < .05) {
      info.textContent = '框太小，请点第一个点的右下方。';
      return;
    }
    photo.manualBounds = { ...corner, width:point.x - corner.x, height:point.y - corner.y };
    reset(false);
  };
  panel.querySelector('[data-a=enlarge]').onclick = event => {
    const bigger = canvas.classList.toggle('enlarged');
    event.currentTarget.innerHTML = bigger ? `${icon('minus')}还原` : `${icon('plus')}放大`;
    const viewport = canvas.parentElement;
    viewport.scrollTo((viewport.scrollWidth - viewport.clientWidth) / 2, (viewport.scrollHeight - viewport.clientHeight) / 2);
  };
  return scene.dispose;
}
