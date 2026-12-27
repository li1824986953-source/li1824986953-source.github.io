import { button, foot, mainTabs, screen, top } from './ui.js';
import { defaultColor, fromHSV, loadTheme, palette, saveTheme, toHSV, validColor } from './theme.js';

export function personalization() {
  return screen(`${top('个性化', '')}
    <div class="pad theme-editor">
      <div class="between"><h1>主题色</h1><button type="button" class="subtle muted" data-reset>恢复默认</button></div>
      <div class="color-plane" tabindex="0" role="group" aria-label="选色区域，左右调节饱和度，上下调节明度" aria-describedby="color-levels">
        <span></span>
      </div>
      <input class="hue" type="range" aria-label="色相" min="0" max="360" step="any">
      <div class="between color-values">
        <label><span class="swatch"></span>HEX<input type="text" maxlength="7" autocomplete="off" spellcheck="false" aria-label="HEX 色值"></label>
        <small id="color-levels"></small>
      </div>
      <p class="error" role="alert" hidden></p>
      <div class="theme-preview">${mainTabs.map(([, label]) => `<span>${label}</span>`).join('')}</div>
      <small>拖动色板选色，下方彩虹条调色相。主题色仅保存在当前浏览器。</small>
    </div>`, foot(button('back', '取消', 'subtle') + '<button type="button" class="action" data-save>保存主题色</button>'), 'personalize');
}

export function mountPersonalization(root, done) {
  const page = root.querySelector('.personalize');
  const plane = page.querySelector('.color-plane');
  const hue = page.querySelector('.hue');
  const input = page.querySelector('input[type=text]');
  const save = page.querySelector('[data-save]');
  const error = page.querySelector('.error');
  const levels = page.querySelector('#color-levels');
  let hsv = toHSV(loadTheme());
  function show(message = '') {
    error.textContent = message;
    error.hidden = !message;
  }
  function paint(editing = false) {
    const { saturation, value } = hsv;
    const color = fromHSV(hsv);
    if (!editing) input.value = color;
    input.removeAttribute('aria-invalid');
    save.disabled = false;
    show();
    hue.value = hsv.hue;
    page.style.setProperty('--hue', hsv.hue);
    page.style.setProperty('--spot', color);
    page.style.setProperty('--spot-ink', palette(color)['--spot-ink']);
    plane.firstElementChild.style.left = `${saturation * 100}%`;
    plane.firstElementChild.style.top = `${(1 - value) * 100}%`;
    levels.textContent = `饱和度 ${Math.round(saturation * 100)}% · 明度 ${Math.round(value * 100)}%`;
  }
  const clamp = n => Math.max(0, Math.min(1, n));
  function pick(event) {
    const bounds = plane.getBoundingClientRect();
    hsv.saturation = clamp((event.clientX - bounds.left) / bounds.width);
    hsv.value = clamp(1 - (event.clientY - bounds.top) / bounds.height);
    paint();
  }
  plane.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    plane.setPointerCapture(event.pointerId);
    pick(event);
  };
  plane.onpointermove = event => {
    if (plane.hasPointerCapture(event.pointerId)) pick(event);
  };
  plane.onkeydown = event => {
    const step = event.shiftKey ? .1 : .01;
    switch (event.key) {
      case 'ArrowLeft': hsv.saturation = clamp(hsv.saturation - step); break;
      case 'ArrowRight': hsv.saturation = clamp(hsv.saturation + step); break;
      case 'ArrowUp': hsv.value = clamp(hsv.value + step); break;
      case 'ArrowDown': hsv.value = clamp(hsv.value - step); break;
      default: return;
    }
    event.preventDefault();
    paint();
  };
  hue.oninput = () => { hsv.hue = hue.valueAsNumber; paint(); };
  input.oninput = () => {
    const color = input.value.replace(/^#?/, '#');
    if (!validColor(color)) {
      input.setAttribute('aria-invalid', 'true');
      save.disabled = true;
      return show(`请输入六位十六进制色值，例如 ${defaultColor}。`);
    }
    hsv = toHSV(color);
    paint(true);
  };
  page.querySelector('[data-reset]').onclick = () => { hsv = toHSV(defaultColor); paint(); };
  save.onclick = () => {
    try {
      saveTheme(fromHSV(hsv));
    } catch (error) {
      if (!['SecurityError', 'QuotaExceededError'].includes(error.name)) throw error;
      return show('未能保存主题色，请检查浏览器存储权限和剩余空间。');
    }
    save.disabled = true;
    done();
  };
  paint();
}
