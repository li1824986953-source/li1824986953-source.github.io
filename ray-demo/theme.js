const key = 'ray.demo.theme.v1';
export const defaultColor = '#FF5F00';
export const validColor = color => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color);

function rgb(hex) {
  return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
}
function hex(channels) {
  return '#' + channels.map(n => Math.round(n).toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function toHSV(color) {
  const [r, g, b] = rgb(color);
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  const sector = !delta ? 0 : max === r ? (g - b) / delta :
    max === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
  return { hue:(sector + 6) % 6 * 60, saturation:max ? delta / max : 0, value:max / 255 };
}

export function fromHSV({ hue, saturation, value }) {
  return hex([5, 3, 1].map(offset => {
    const k = (offset + hue / 60) % 6;
    return 255 * value * (1 - saturation * Math.max(0, Math.min(k, 4 - k, 1)));
  }));
}

function luminance(channels) {
  return channels.reduce((sum, n, i) => {
    const c = n / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  }, 0);
}

// Keep the exact swatch for fills. Adjust the same hue only where text needs contrast.
export function palette(color) {
  const channels = rgb(color);
  const light = luminance(channels);
  function readable(target, threshold) {
    for (let i = 0; i <= 20; i++) {
      const mix = channels.map(n => Math.round(n + (target - n) * i / 20));
      if (target ? luminance(mix) >= threshold : luminance(mix) <= threshold) return hex(mix);
    }
  }
  return {
    '--spot':color, '--spot-ink':light > .18 ? '#000000' : '#FFFFFF',
    '--ray-orange':color, '--signal':readable(0, .17), '--deck-accent':readable(255, .28)
  };
}

export function applyTheme(color) {
  const style = document.documentElement.style;
  for (const [name, value] of Object.entries(palette(color))) {
    style.setProperty(name, value);
  }
}

export function loadTheme() {
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch (error) {
    if (error.name !== 'SecurityError') throw error;
    console.warn('无法读取浏览器的主题色设置。', error);
  }
  if (saved && !validColor(saved)) console.warn('主题色格式无效，已使用默认颜色。');
  const color = validColor(saved) ? saved.toUpperCase() : defaultColor;
  applyTheme(color);
  return color;
}

export function saveTheme(color) {
  if (!validColor(color)) throw new Error('请输入六位 HEX 色值。');
  if (color === defaultColor) localStorage.removeItem(key);
  else localStorage.setItem(key, color);
  applyTheme(color);
}
