import { button, errorLine, foot, heading, icon, screen, top } from './ui.js';

function frame(source, longest, photo = false) {
  const w = source.videoWidth || source.naturalWidth || source.width;
  const h = source.videoHeight || source.naturalHeight || source.height;
  if (!w || !h) throw new Error('还没有可用画面。请重新拍摄或换个文件。');
  const scale = Math.min(1, longest / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext('2d', photo ? { alpha:false, willReadFrequently:true } : { alpha:false });
  if (photo) ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fafaf8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// Re-encoding the decoded pixels removes EXIF, location, file name and other metadata.
function encode(canvas, byteLimit, quality = .9) {
  for (let q = quality; q >= .42; q -= .12) {
    const data = canvas.toDataURL('image/jpeg', q);
    if (data.startsWith('data:image/jpeg;base64,') && data.length * .75 <= byteLimit) return data;
  }
  throw new Error('画面太大或无法转换，请降低拍摄分辨率后重试。');
}

export function jpeg(source, longest, byteLimit, quality = .9) {
  return encode(frame(source, longest), byteLimit, quality);
}

export async function preparePhoto(source) {
  const local = source instanceof Blob;
  if (local && (!source.size || source.size > 32 * 1024 * 1024 || source.type === 'image/svg+xml')) {
    throw new Error('请选择 32 MB 以内的相机照片，如 JPEG 或 PNG。');
  }
  const image = local ? new Image() : source;
  try {
    if (local) await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('读不出这张照片，请换一张 JPEG、PNG 或 WebP。'));
      image.src = URL.createObjectURL(source);
    });
    const pixels = frame(image, 1920, true);
    const limit = 3 * 1024 * 1024;
    const photo = {
      data: encode(pixels, limit),
      thumb: jpeg(pixels, 160, 32 * 1024, .67),
      parts: [], bounds: null
    };
    const upload = Math.max(pixels.width, pixels.height) > 1536 ?
      encode(frame(pixels, 1536, true), limit) : photo.data;
    // Result and tutorial views copy the photo by spread; keep the upload on the capture only.
    Object.defineProperty(photo, 'upload', { value:upload });
    return photo;
  } finally {
    if (local) URL.revokeObjectURL(image.src);
  }
}

export function cameraScreen(mode) {
  return screen(`${top('网页相机', '')}${heading(mode === 'image' ? '拍清主体，避开旁人。' : '固定机位，拍完整一次。', '只在此页预览，离开即关闭。')}
    <div class="camera-well"><video playsinline muted autoplay></video><small role="status">正在请求相机权限…</small></div>
    <div class="pad">${errorLine()}</div>`,
    foot(button('back', '取消', 'link') + button('snap', `${icon('camera')}<span>${mode === 'image' ? '拍照' : '开始录制'}</span>`, 'action', '', 'disabled')), 'camera');
}

export function mountCamera(root, mode, done, showError) {
  const video = root.querySelector('video');
  const shutter = root.querySelector('[data-a=snap]');
  const info = root.querySelector('[role=status]');
  let stream, recorder, interval, disposed = false;
  const release = () => {
    disposed = true;
    clearInterval(interval);
    if (recorder?.state === 'recording') recorder.stop();
    stream?.getTracks().forEach(track => track.stop());
    video.srcObject = null;
    document.removeEventListener('visibilitychange', hidden);
  };
  function hidden() {
    if (document.hidden) {
      release();
      shutter.disabled = true;
      info.textContent = '相机已关闭，请返回后重新开启。';
    }
  }
  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || (mode === 'video' && !window.MediaRecorder)) {
      throw new Error('此浏览器不支持网页拍摄。请返回，使用系统相机或从相册选择。');
    }
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
    if (disposed) return release();
    video.srcObject = stream;
    await video.play();
    if (disposed) return;
    info.textContent = mode === 'video' ? '最长 60 秒 · 不录声音' : '确认画面中没有旁人';
    shutter.disabled = false;
  }
  function stop() {
    shutter.disabled = true;
    clearInterval(interval);
    recorder.stop();
    info.textContent = '正在整理视频…';
  }
  shutter.onclick = async () => {
    try {
      if (mode === 'image') {
        const photo = await preparePhoto(video);
        if (!disposed) done(photo);
        return;
      }
      if (recorder?.state === 'recording') return stop();
      recorder = new MediaRecorder(stream);
      const chunks = [];
      const startTime = performance.now();
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onerror = () => {
        release();
        showError('录制中断，请返回后重新录制。');
      };
      recorder.onstop = () => {
        if (disposed) return;
        const blob = new Blob(chunks, { type: recorder.mimeType });
        done(blob, (performance.now() - startTime) / 1000);
      };
      recorder.start();
      shutter.querySelector('span').textContent = '停止录制';
      interval = setInterval(() => {
        const elapsed = (performance.now() - startTime) / 1000;
        info.textContent = `正在录制 ${Math.floor(elapsed)} / 60 秒`;
        if (elapsed >= 60 && recorder.state === 'recording') stop();
      }, 200);
    } catch (error) {
      showError(error instanceof DOMException ? '相机不能录制此格式，请返回并使用系统相机。' : error.message);
    }
  };
  document.addEventListener('visibilitychange', hidden);
  start().catch(error => {
    if (disposed) return;
    release();
    info.textContent = '没有开启相机';
    showError(error.name === 'NotAllowedError' ? '未获得相机权限。请在浏览器允许访问，或返回选已有文件。' :
      error instanceof DOMException ? '没有可用相机。请检查设备是否被占用，或返回选已有文件。' : error.message);
  });
  return release;
}
