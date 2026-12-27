import { jpeg } from './media.js';
import { joints, trace } from './movement.js';
import { candidate, followSubjects } from './subjects.js';

const canDecode = '无法读取视频。请选可在本浏览器播放的 H.264 MP4 或 WebM。';
const fps = 10;

function waitForVideo(video, event, signal) {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const timer = setTimeout(() => finish(new Error('视频解码超时，请换成较短的 H.264 MP4。')), 15000);
    const ready = () => finish();
    const failed = () => finish(new Error(canDecode));
    const aborted = () => finish(signal.reason);
    function finish(error) {
      clearTimeout(timer);
      video.removeEventListener(event, ready);
      video.removeEventListener('error', failed);
      signal.removeEventListener('abort', aborted);
      if (error) reject(error);
      else resolve();
    }
    video.addEventListener(event, ready);
    video.addEventListener('error', failed);
    signal.addEventListener('abort', aborted);
  });
}

export function releaseVideo(video) {
  video.pause();
  URL.revokeObjectURL(video.src);
  video.removeAttribute('src');
  video.load();
}

export async function seek(video, time, signal) {
  signal.throwIfAborted();
  if (!video.seeking && Math.abs(time - video.currentTime) < .0001 && video.readyState >= 2) return;
  const ready = waitForVideo(video, 'seeked', signal);
  video.currentTime = time;
  await ready;
  if (video.readyState < 2) await waitForVideo(video, 'loadeddata', signal);
}

export async function openVideo(file, signal) {
  if (!file.size) throw new Error('这段视频为空，请重选或重新录制。');
  const video = document.createElement('video');
  video.muted = video.playsInline = true;
  video.preload = 'auto';
  const ready = waitForVideo(video, 'loadeddata', signal);
  video.src = URL.createObjectURL(file);
  try {
    await ready;
    return video;
  } catch (error) {
    releaseVideo(video);
    throw error;
  }
}

export async function inspectClip(file, signal, recordedSeconds) {
  const video = await openVideo(file, signal);
  try {
    if (!Number.isFinite(video.duration) && !recordedSeconds) await seek(video, 1e7, signal);
    const duration = Number.isFinite(video.duration) ? video.duration : recordedSeconds;
    if (!video.videoWidth || !video.videoHeight) throw new Error(canDecode);
    if (!Number.isFinite(duration) || duration < .7 || duration > 7200) {
      throw new Error('请选时长明确、至少 0.7 秒且不超过 2 小时的视频。建议只保留一次完整动作。');
    }
    return { file, duration, start:0, end:Math.min(60, duration), width:video.videoWidth, height:video.videoHeight };
  } finally {
    releaseVideo(video);
  }
}

export async function extract(clip, times, signal) {
  const video = await openVideo(clip.file, signal);
  try {
    const frames = [];
    for (const time of times) {
      await seek(video, time, signal);
      frames.push({ time, image:jpeg(video, 640, 512 * 1024, .77) });
    }
    return frames;
  } finally {
    releaseVideo(video);
  }
}

async function detector() {
  try {
    const { FilesetResolver, PoseLandmarker } = await import('./assets/pose/vision_bundle.mjs');
    const vision = await FilesetResolver.forVisionTasks('./assets/pose/wasm');
    return await PoseLandmarker.createFromOptions(vision, {
      baseOptions:{ modelAssetPath:'./assets/pose/pose_landmarker_lite.task', delegate:'CPU' },
      runningMode:'VIDEO', numPoses:2
    });
  } catch (cause) {
    throw new Error('本机姿态模型没有加载成功。请检查网络与浏览器的 WebGL、WASM 支持，换新版浏览器重试。', { cause });
  }
}

// Keep candidates local. A detector index is not a persistent person ID.
export async function detect(clip, signal, progress, wanted) {
  const video = await openVideo(clip.file, signal);
  let model;
  try {
    progress('正在载入本机姿态模型…', 0);
    model = await detector();
    signal.throwIfAborted();
    const { width, height, start, end } = clip;
    const region = clip.region ?? { x:0, y:0, width, height };
    const scale = Math.min(1, 768 / Math.max(region.width, region.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(region.width * scale);
    canvas.height = Math.round(region.height * scale);
    const ctx = canvas.getContext('2d');
    const frames = [];
    const count = Math.ceil((end - start) * fps - 1e-6);
    let crowded = false;
    for (let i = 0; i < count; i++) {
      const t = Math.round((start + i / fps) * 1000) / 1000;
      await seek(video, t, signal);
      signal.throwIfAborted();
      ctx.drawImage(video, region.x, region.y, region.width, region.height, 0, 0, canvas.width, canvas.height);
      const { landmarks, worldLandmarks } = model.detectForVideo(canvas, Math.round(t * 1000));
      if (landmarks.length > 1) crowded = true;
      const people = landmarks.map((pose, j) => candidate(pose, worldLandmarks?.[j], region)).filter(Boolean);
      frames.push({ t, people });
      if (i % 3 === 0 || i === count - 1) progress(`在本机识别关节 · ${i + 1} / ${count}`, (i + 1) / count);
    }
    return followSubjects({ ...clip, frames, crowded }, wanted);
  } catch (error) {
    if (error instanceof DOMException && !signal.aborted) throw new Error('本机处理失败，请换清晰、较短的视频重试。');
    throw error;
  } finally {
    model?.close();
    releaseVideo(video);
  }
}

const edges = [[11,12], [11,13], [13,15], [12,14], [14,16], [11,23], [12,24], [23,24], [23,25], [25,27], [24,26], [26,28]];
export function drawFrame(canvas, video, clip, index, view) {
  const { width, height, frames, track } = clip;
  const scale = Math.min(1, 1080 / Math.max(width, height));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.drawImage(video, 0, 0, width, height);
  const points = frames[index].points;
  const focus = joints[track.joint].ids[1] + track.side;
  const unit = Math.max(1, Math.min(width, height) / 270);
  ctx.lineCap = ctx.lineJoin = 'round';
  function line(path, dash = false) {
    if (path.length < 2 || !path.every(Boolean)) return;
    ctx.beginPath();
    path.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.setLineDash(dash ? [5 * unit, 4 * unit] : []);
    for (const [color, size] of [['#141413', 3.5], [dash ? '#ffa16b' : '#fafaf8', 1.8]]) {
      ctx.lineWidth = size * unit;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  if (view.bones) for (const [a,b] of edges) line([points[a], points[b]]);
  if (view.trail) {
    const start = view.compare ? track.marks[0] : Math.max(0, index - 30);
    line(trace(frames, index, focus, start), true);
  }
  for (const id of new Set(edges.flat())) {
    const point = points[id];
    if (!point || !(view.bones || (view.trail && id === focus))) continue;
    ctx.beginPath();
    ctx.arc(point.x, point.y, (id === focus ? 4 : 2.5) * unit, 0, Math.PI * 2);
    ctx.fillStyle = id === focus ? '#ff853d' : '#fafaf8';
    ctx.fill();
    ctx.strokeStyle = '#141413';
    ctx.lineWidth = 1.2 * unit;
    ctx.stroke();
  }
}
