import { request } from './api.js';
import { compareIssue, jointName, joints, phaseFrame, phases, trackIssue, trackMotion } from './movement.js';
import { mountPlayer, playerMarkup, summary } from './player.js';
import { button, cameraOption, clock, digits, errorLine, external, foot, h, heading, icon, picker, primary, screen, top } from './ui.js';
import { canEmbedVideo, canImportVideo, fetchEmbed, fetchVideo, parseVideoLink, wgerSource } from './video-link.js';
import { detect, extract, inspectClip, releaseVideo } from './video.js';
import { isHipThrust, selectSubject } from './subjects.js';
import { modelScreen, mountModel } from './model-view.js';

const clipTitle = v => v.reference ? '我的练习' : '教学视频';
const nameOf = clip => clip.ai?.action || clip.action || '自带示范';
const timeAt = (clip, phase) => clip.frames[phaseFrame(clip.track.marks, phase)].t;
const formatSeconds = t => String(Math.round(t * 1000) / 1000);
const localNote = '<small>本机分析不上传视频。首次需下载约 17 MB 模型和运行库，请留意手机流量。</small>';
const linkIcon = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="m9 15 6-6M10 8l3-3a4.25 4.25 0 0 1 6 6l-3 3M14 16l-3 3a4.25 4.25 0 0 1-6-6l3-3"/></svg>';

function instructions(v) {
  const ref = v.reference;
  if (ref) return `<div class="target"><small>参照 · ${h(nameOf(ref.clip))}</small>
    <p>本轮重点　${phases[ref.goal]} · ${jointName(ref.clip.track)} ${digits(clock(timeAt(ref.clip, ref.goal), true))}</p>
    ${ref.tip ? `<p class="small">${h(ref.tip)}</p>` : ''}</div>`;
  const item = v.lesson;
  if (!item) return '';
  return `<div class="target"><small>来自 ${h(item.source)} · ${h(item.gear)}</small>
    <p>${h(item.title)}${item.mark ? ` · ${h(item.mark)}` : ''}</p>
    ${v.clip ? '' : '<small>课程不会自动导入。请核对动作和变式，使用你有权使用的教学片段。</small>'}
    ${v.imported?.url === item.url ? '' : `<div class="between">${external(item.url, '回原站核对')}
      ${!v.clip && item.video ? button('video-link', '用本课视频' + icon('arrow'), 'subtle', 'course') : ''}</div>`}</div>`;
}

function credit(imported) {
  return `<div class="video-credit"><div class="between"><small>原片作者：<bdi>${h(imported.author)}</bdi></small>
    ${external('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0')}</div>
    <small>原片未改，选段和关节标注在本机完成。</small></div>`;
}

function supportsIsolatedPlayer() {
  // Reflect the same attributes as the playback page without attaching a frame or giving it a URL.
  const frame = globalThis.document?.createElement('iframe');
  if (!frame || typeof globalThis.window?.open !== 'function') return false;
  frame.setAttribute('credentialless', '');
  frame.setAttribute('referrerpolicy', 'no-referrer');
  return frame.credentialless === true && frame.referrerPolicy === 'no-referrer' &&
    frame.sandbox?.supports?.('allow-scripts') === true;
}

export function playerLimit(source) {
  if (source?.platform === '小红书') return '小红书暂不支持站内播放。';
  return canEmbedVideo(source) && !supportsIsolatedPlayer() ? '本浏览器暂不能隔离播放该平台的视频。' : '';
}

export function lessonPlayer(v, limit = playerLimit(v.source)) {
  const { source, failure, embed, imported } = v;
  if (limit) return `<p role="status">${h(limit)}${v.step === 'link' ?
    '链接仅在本机核对，未发给 Ray 服务。' : '可选择其他教程，或使用本地教学视频。'}</p>`;
  if (v.loading) return `<div class="between">
    <small role="status">${canEmbedVideo(source) ? '正在核对官方播放器…' : '正在核验许可并载入原片…'}</small>
    ${button('close-player', '取消加载', 'link')}</div>`;
  if (imported) return `<div class="lesson-player">
    <video controls playsinline preload="metadata" width="${v.clip.width}" height="${v.clip.height}" aria-label="Wger 教程原片"></video>
    ${errorLine()}${credit(imported)}
    <div class="between">${external(imported.url, 'Wger 原片')}${button('close-player', '释放原片', 'link')}</div>
  </div>`;
  if (embed) {
    const part = new URL(embed.url).searchParams.get('p');
    return `<div class="watch-choice">
      <p role="status">${h(embed.platform)}官方播放器${part ? ` · 第 ${h(part)} P` : ''}</p>
      <small>将在 Ray 的独立播放页连接平台。入口 2 分钟内仅可用一次，关闭新页即可回到这里。</small>
      <small>能否播放以平台为准。若浏览器不支持隔离、要求登录或画面空白，可返回换片。Ray 不读取画面和进度。</small>
      ${primary('open-player', '打开 Ray 播放页', '', 'play')}${button('close-player', '暂不打开', 'link')}
    </div>`;
  }
  const course = v.name === 'course';
  const message = failure ? errorLine(failure.message) : '';
  if (failure?.blocked) return message;
  if (canEmbedVideo(source)) {
    const part = new URL(source.url).searchParams.get('p');
    return `<div class="watch-choice">${message}
      <p>${h(source.platform)}官方播放器${part ? ` · 第 ${h(part)} P` : ''}</p>
      ${v.attempted ? '<p class="small" role="status">没看到新页？请允许 Ray 打开新页面后重新核对，或返回换片。</p>' : ''}
      <small>同意后，Ray 仅用清理后的链接核对视频或展开短链。再点「打开 Ray 播放页」才会在新页连接平台。平台可收到 IP 等信息，可能要求登录或限制播放。</small>
      <small>不代登录，不导入画面，不发给 AI。</small>
      ${primary('embed-video', failure || v.attempted ? '同意，重新核对' : '同意，核对播放器', '', 'arrow')}
    </div>`;
  }
  return `<div class="watch-choice">${message}
    <small>同意后，Ray 仅用原片链接核验 Wger 目录、署名及 CC BY-SA 4.0 许可，再下载原片到本页（最多 64 MiB）。不发给 AI。</small>
    ${primary('import-video', failure ? '我有权使用，同意重试' : course ? '我有权使用，同意载入原片' : '我有权使用，同意导入', '', 'play')}
  </div>`;
}

function linkScreen(v) {
  const { source, failure, lesson } = v;
  if (!source) return screen(`${top('教学视频')}
    <form class="pad group link-entry" autocomplete="off">
      <div class="center"><h1><label for="video-link">粘贴视频链接</label></h1>
        <small id="link-help">${supportsIsolatedPlayer() ? '抖音、B 站可在 Ray 新页尝试播放' : '本浏览器暂不能隔离播放抖音、B 站视频'}<br>Wger 原片可导入 · 小红书仅核对链接</small></div>
      <textarea id="video-link" rows="3" aria-describedby="link-help" placeholder="粘贴一条 HTTPS 链接或整段分享文案"
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></textarea>
      ${errorLine()}
      <button type="submit" class="action">核对链接${icon('arrow')}</button>
      <small class="center">只在本机提取链接，确认前不会访问原站。</small>
    </form>`, '', 'studio');
  const limit = playerLimit(source);
  const embed = !limit && v.embed;
  const original = embed || source;
  const title = embed ? '在 Ray 新页观看' : failure ? '暂时无法载入视频' : '核对视频来源';
  return screen(`${top('教学视频')}
    <div class="pad group link-review">
      <h1 class="center">${h(title)}</h1>
      ${embed ? lessonPlayer(v, limit) : ''}
      <div class="target"><div class="between"><strong>${h(original.platform)}</strong>${external(original.url, '去原站核对')}</div>
        <small dir="ltr">${h(original.url)}</small></div>
      ${embed ? '' : lessonPlayer(v, limit)}
      ${picker('video', '改选本地视频', false, failure?.blocked || limit ? 'action' : 'outline')}
      <small class="center">如需选段分析，可选用有权使用的本地片段。</small>
      ${button('back', source === lesson?.video ? '返回选片' : '修改链接', 'link')}
    </div>`, '', 'studio');
}

function notes(clip) {
  if (!clip.ai) return '';
  const { action, points, guidance, limitations } = clip.ai;
  return `<div class="group ai"><h2>AI 要点${action ? ` · ${h(action)}` : ''}</h2>
    ${points.map(p => button('locate', `${digits(clock(p.time, true))}<span>${h(p.text)}</span>`, 'point', p.time)).join('')}
    <p>${h(guidance)}</p>${limitations.map(note => `<small>${h(note)}</small>`).join('')}
    <small>只依据你确认发送的抽帧，不能判断全程或动作安全。</small></div>`;
}

function input(v) {
  const { clip, reference, imported } = v;
  const guide = reference ? `保持同一侧机位，让${joints[reference.clip.track.joint].area}全程入镜。` : '固定机位，选一段能看清关节的完整动作。';
  const headingText = clip ? '核对这段视频' : reference ? '拍完整一次。' : '想学哪一段？';
  const picking = `<div class="group picks">${picker('video', reference ? '拍摄我的动作' : '拍摄教学视频', true, 'action')}
    ${picker('video', reference ? '选已有练习视频' : '选择教学视频')}
    <small class="center">公开演示不支持联网导入，请选择本地视频。</small>
    ${cameraOption('video')}${reference ? '' : button('hip-demo', '看三维教学示意 · 杠铃臀推', 'link')}</div>`;
  const form = clip ? `<video class="clip" playsinline controls preload="metadata" aria-label="${clipTitle(v)}预览"></video>
    <div class="between"><small>本机预览 · 全长 ${digits(clock(clip.duration, true))}</small>
      ${imported ? external(imported.url, `${imported.platform} 原片`) : ''}
      ${button('reselect', '重选视频', 'link')}</div>
    ${imported?.author ? credit(imported) : ''}
    <details class="trimming" ${clip.duration > 60 || v.trimming ? 'open' : ''}>
      <summary>截取分析片段 · ${clock(clip.start, true)} – ${clock(clip.end, true)}</summary>
      <div class="trim"><label>从（秒）<input type="number" inputmode="decimal" name="start" min="0" step=".001" value="${formatSeconds(clip.start)}"></label>
        <label>至（秒）<input type="number" inputmode="decimal" name="end" min="0" step=".001" value="${formatSeconds(clip.end)}"></label></div>
      <small>请选择 0.7–60 秒，包含一次完整往返。长视频默认只分析开头 60 秒。</small></details>
    ${reference ? `<label class="group">两段视频能否对照？
      <select name="same"><option value="">选择动作、变式和视角</option>
        <option value="same">确认同动作、同变式、同侧相近机位</option>
        <option value="other">不同动作、变式或视角</option>
        <option value="unclear">不确定或关节被挡住</option>
      </select></label>` : `<label class="group">动作或想看的问题（可选）<input name="action" maxlength="120" value="${h(clip.action)}" placeholder="如：深蹲，想看回程"></label>`}
    ${localNote}${reference ? '' : button('hip-demo', '看臀推三维教学示意 · 非本片', 'link')}${notes(clip)}` : `${instructions(v)}${picking}
      <small class="center">避开旁人，优先选用 MP4 或 WebM。选片只在本机预览，未经同意不会上传。</small>`;
  return screen(`${top(clipTitle(v))}${heading(headingText, clip ? '' : guide)}
    <div class="pad intake group${imported ? ' imported' : ''}">${clip ? instructions(v) : ''}${form}${errorLine()}</div>`,
    clip ? foot((reference ? button('reference', '回到示范', 'link') : button('ask-video', 'AI 讲要点', 'link')) +
      primary('analyze', reference ? '本机对照' : '本机看动作')) : '', 'studio');
}

function review(v, reduced) {
  const { clip, reference } = v;
  const issue = trackIssue(clip);
  return screen(`${top(reference ? '核对练习' : '动作要点', button('input', '换片', 'small'))}
    ${heading(!clip.confirmed && clip.crowded ? '点选要跟踪的人。' : issue ? '先核对能看到的关节。' : `看${jointName(clip.track)}的往返。`, '', reference ? '练习 · 核对与示范相同的阶段' : nameOf(clip))}
    <div class="pad group review">${playerMarkup(v, reduced)}
      ${!reference ? `<div class="between">${button('hip-model', isHipThrust(clip) ? '生成臀推三维人台' : '三维人台 · 仅支持臀推', 'outline')}${button('hip-demo', '看独立教学示意', 'link')}</div>` : ''}
      <small>这是二维观测，不是动作评分。虚线只连接连续可见的历史点。疼痛或不适时请停下，请现场教练核对。</small>
      ${!reference ? notes(clip) : ''}${errorLine()}
    </div>`, foot((reference ? button('input', '补拍或换片', 'link') : button('ask-video', 'AI 讲要点', 'link')) +
      primary(reference ? 'compare' : 'practice', reference ? '按阶段对照' : '拍自己对照')), 'studio');
}

function paired(v, reduced) {
  const { reference:ref, clip, goal, ai } = v;
  const detail = ai?.difference;
  return screen(`${top('双视频对照', button('alignment', '校准练习', 'small'))}
    <div class="pad compare-heading"><h1 data-difference>${summary(v)}</h1>
      ${button('adopt', '改练此阶段', 'link', '', 'hidden')}</div>
    ${playerMarkup(v, reduced)}
    <div class="pad group review compare-notes">
      <small>${h(nameOf(ref.clip))} · 按各自阶段同步，非同秒。视角影响二维投影角，差异不代表错误或风险。</small>
      ${ai ? `<div class="ai group"><h2>抽帧核对</h2><p>${h(ai.reason)}</p>
        ${detail ? `<p>${h(detail.phase)} · ${h(detail.text)}</p>${button('ai-moment', `对照 ${clock(detail.referenceTime, true)} / ${clock(detail.practiceTime, true)}`, 'link')}` : ''}
        <p>${h(ai.guidance)}</p></div>` : button('ask-compare', '让 AI 核对这两段', 'link')}
    </div><div class="pad">${errorLine()}</div>`, `<div class="cue">
      <div><h2>本轮重点 · ${phases[goal]}</h2><p>保持同侧机位，再看${jointName(clip.track)}。</p></div>
      ${primary('again', '再练一次', '', 'again')}</div>`, `studio compare${v.expanded ? ' expanded' : ''}`);
}

function tip(v) {
  return `下次保持相同机位，回看${phases[v.goal]}时的${jointName(v.clip.track)}位置。`;
}

function rejected(v) {
  return screen(`${top('暂不能对照')}${heading('这两段先不比较。', v.reason)}
    <div class="pad group rejection">${instructions(v)}<p>换成同一动作与变式，固定同侧机位、避开遮挡。保留你的示范，不补出画面外的轨迹。</p></div>
    ${foot(button('reference', '看示范要点', 'link') + primary('again', '补拍或换片', '', 'again'))}`);
}

function trim(v) {
  const { clip } = v;
  const start = Number(v.start ?? clip.start);
  const end = Number(v.end ?? clip.end);
  if (v.start === '' || v.end === '' || !Number.isFinite(start) || !Number.isFinite(end) ||
      start < 0 || end > clip.duration + .001 || end - start < .6999 || end - start > 60.0001) {
    throw new Error('请核对起止时间，不超过原片全长，时长为 0.7–60 秒。');
  }
  if (start !== clip.start || end !== clip.end) {
    clip.start = start;
    clip.end = Math.min(end, clip.duration);
    delete clip.ai;
  }
}

function confirmFrames(frames) {
  return `<div class="strip ${frames.length === 5 ? 'five' : ''}">${frames.map(f => `<figure><img src="${f.image}" alt="待发送的视频帧"><figcaption>${digits(clock(f.time, true))}</figcaption></figure>`).join('')}</div>`;
}

export function teachingResult(result, frames) {
  if (!Array.isArray(result.points) || !Array.isArray(result.limitations) || typeof result.guidance !== 'string' ||
      !result.points.every(p => p && typeof p.text === 'string' && frames.some(f => f.time === p.time))) {
    throw new Error('服务没有按抽帧时间返回要点，无法可靠定位，请重试。');
  }
  return { action:result.action, points:result.points, guidance:result.guidance, limitations:result.limitations };
}

export function comparisonResult(result, samples) {
  if (typeof result.comparable !== 'boolean' || typeof result.reason !== 'string' || typeof result.guidance !== 'string') {
    throw new Error('没有收到可核对的比较依据，请重试。');
  }
  if (!result.comparable) return { ...result, difference:null };
  if (!result.difference) return result;
  const { referenceTime, practiceTime, text } = result.difference;
  const index = samples.reference.findIndex(f => f.time === referenceTime);
  if (index === -1 || samples.practice[index].time !== practiceTime || !text) {
    throw new Error('两段证据不在同一采样阶段，未采用这条 AI 判断。可继续本机对照。');
  }
  return { ...result, phase:index / 2 };
}

function mountClip(root, v, showError) {
  const video = root.querySelector('video');
  video.onloadedmetadata = () => {
    const start = v.preview ?? v.position ?? v.chapter ?? v.clip.start;
    if (start > 0 && start < video.duration) video.currentTime = start;
  };
  video.ontimeupdate = () => { v.preview = video.currentTime; };
  video.onerror = () => showError('本浏览器不能播放此文件，请换 H.264 MP4。');
  video.src = URL.createObjectURL(v.clip.file);
  return () => {
    video.onerror = video.ontimeupdate = video.onloadedmetadata = null;
    releaseVideo(video);
  };
}

export function studio(nav) {
  function open(config) { nav.go({ name:'studio', step:'input', ...config }); }
  function start(course, step = 'input') {
    let lesson;
    if (course) {
      const { item, search, position, chapter } = course;
      const video = wgerSource(item.url);
      lesson = { title:item.title, source:item.source, gear:search.gear, url:video?.url ?? item.url, video,
        mark:Number.isFinite(position ?? chapter) ? clock(position ?? chapter) : '' };
      if (course.clip && course.imported && step === 'input') {
        return open({ lesson, clip:{ ...course.clip }, imported:course.imported, preview:course.preview });
      }
    }
    open({ lesson, step });
  }
  function load(target, file, seconds, camera) {
    nav.work('正在本机读取视频', signal => inspectClip(file, signal, seconds), clip => {
      const next = { name:'studio', step:'input', lesson:target.lesson, reference:target.reference, clip };
      if (camera) nav.replace(next);
      else nav.go(next);
    });
  }
  function loadLesson(v, embed) {
    if (nav.status && !nav.status()?.search) {
      v.failure = { message:'外部视频服务未接通。请检查服务状态，或改选本地视频。', blocked:true };
      return nav.render();
    }
    const load = async (signal, update) => {
      if (embed) return { embed:await fetchEmbed(v.source.url, signal) };
      const { file, author } = await fetchVideo(v.source.url, signal);
      update?.('正在本机读取视频…');
      return { clip:await inspectClip(file, signal), imported:{ ...v.source, author } };
    };
    const accept = result => {
      delete v.failure;
      delete v.attempted;
      if (result.clip && v.step === 'link') return open({ lesson:v.lesson, ...result });
      Object.assign(v, result);
      nav.render();
    };
    const fail = (message, error) => {
      if (!embed && error.code === 'TIMEOUT') {
        message = Array.isArray(v.item?.steps) && v.item.steps.length ?
          '原片载入超时，仍可看本页中文要点。' : '原片载入超时，请稍后重试或改选本地视频。';
      }
      v.failure = { message, blocked:['NO_API', 'VIDEO_RESTRICTED', 'INVALID_PLAYER'].includes(error.code) };
      nav.render();
    };
    if (v.name !== 'course') return nav.work(embed ? '正在核对官方播放器' : '正在核对许可并载入原片', load, accept, fail);
    // Leave the lesson readable while the optional media loads.
    const task = new AbortController();
    v.loading = task;
    nav.render();
    return load(task.signal).then(
      result => { if (!task.signal.aborted) accept(result); },
      error => { if (!task.signal.aborted) fail(error.message, error); }
    );
  }
  function mount(root, v) {
    if (v.step === 'model') return mountModel(root, v, nav.reduced(), nav.showError);
    if (v.loading) return () => {
      v.loading.abort();
      delete v.loading;
    };
    if (v.embed) {
      const timer = setTimeout(() => {
        v.failure = { message:'播放入口已过期，请重新核对。' };
        nav.render();
      }, 120000);
      return () => { clearTimeout(timer); delete v.embed; };
    }
    if (v.name === 'course') {
      if (v.clip && v.imported && !v.unavailable) return mountClip(root, v, nav.showError);
      return;
    }
    if (v.step === 'link' && !v.source) {
      const field = root.querySelector('#video-link');
      field.value = v.editUrl || '';
      field.oninput = () => {
        field.removeAttribute('aria-invalid');
        field.form.querySelector('.error').hidden = true;
      };
      field.onkeydown = event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
          event.preventDefault();
          field.form.requestSubmit();
        }
      };
      field.form.onsubmit = event => {
        event.preventDefault();
        let source;
        try {
          source = parseVideoLink(field.value);
        } catch (error) {
          field.setAttribute('aria-invalid', 'true');
          field.focus({ preventScroll:true });
          return nav.showError(error.message);
        }
        v.editUrl = canImportVideo(source.url) ? '' : source.url;
        open({ step:'link', lesson:v.lesson, source });
      };
      return () => { field.value = ''; };
    }
    if (v.step === 'input' && v.clip) {
      const dispose = mountClip(root, v, nav.showError);
      const video = root.querySelector('video');
      const same = root.querySelector('[name=same]');
      if (same) {
        same.value = v.same || '';
        same.onchange = () => { v.same = same.value; };
      }
      const action = root.querySelector('[name=action]');
      if (action) action.oninput = () => {
        v.clip.action = action.value.trim();
        delete v.clip.ai;
        root.querySelector('.ai')?.remove();
      };
      const trimming = root.querySelector('.trimming');
      trimming.ontoggle = () => { v.trimming = trimming.open; };
      for (const key of ['start', 'end']) {
        const input = root.querySelector(`[name=${key}]`);
        if (v[key] !== undefined) input.value = v[key];
        input.oninput = () => {
          v[key] = input.value;
          delete v.clip.ai;
          root.querySelector('.ai')?.remove();
          const from = Number(v.start ?? v.clip.start), to = Number(v.end ?? v.clip.end);
          trimming.querySelector('summary').textContent = `截取分析片段 · ${clock(from, true)} – ${clock(to, true)}`;
        };
        input.onchange = () => {
          if (input.valueAsNumber >= 0 && input.valueAsNumber < v.clip.duration) video.currentTime = input.valueAsNumber;
        };
      }
      return dispose;
    }
    if (v.step !== 'review' && !v.compare) return;
    const select = root.querySelector('[name=joint]');
    if (select) select.onchange = () => {
      const [joint, side] = select.value.split(':').map(Number);
      v.clip.track = trackMotion(v.clip.frames, { joint, side });
      nav.render();
    };
    return mountPlayer(root, v, nav.reduced(), nav.showError, region => analyze(v, region));
  }
  function analyze(v, region) {
    if (v.reference && !v.same) return nav.showError('先核对动作、变式和拍摄角度。');
    if (v.reference && v.same !== 'same') {
      return open({ step:'reject', reference:v.reference, reason:v.same === 'other' ?
        '你选择了不同动作、变式或机位。' : '无法确认动作一致或关键关节可见。' });
    }
    nav.work('正在本机分析', (signal, update) => {
      if (!region) trim(v);
      return detect(region ? { ...v.clip, region } : v.clip, signal, update, v.reference?.clip.track);
    }, clip => {
      const next = { name:'studio', step:'review', lesson:v.lesson, reference:v.reference, clip,
        bones:true, trail:false, same:v.same, position:clip.confirmed ? clip.track.marks[1] ?? clip.first : clip.first };
      if (v.reference && clip.confirmed && !compareIssue(v.reference.clip, clip, true)) compare(next);
      else nav.go(next);
    });
  }
  function compare(v) {
    const { reference, clip } = v;
    const reason = clip.veto || compareIssue(reference.clip, clip, v.same === 'same');
    if (reason) return open({ step:'reject', reference, reason });
    const goal = reference.goal;
    open({ step:'compare', compare:true, reference, clip, goal, position:goal, bones:false, trail:false, alignment:v });
  }
  function hipModel(clip) {
    const hip = clip.track.joint === 2 ? clip.track : trackMotion(clip.frames, { joint:2 });
    const issue = trackIssue({ track:hip, frames:clip.frames });
    if (issue) return nav.showError(`三维臀推需要连续可见的一次髋部往返。${issue} 可改看独立教学示意。`);
    open({ step:'model', clip, hip });
  }
  function ask(v, pair) {
    if (v.clip.crowded || v.clip.region || (pair && (v.reference.clip.crowded || v.reference.clip.region))) {
      return nav.showError('选人或框选不会裁掉原片中的旁人，请先在相册裁剪为单人视频再发给 AI。');
    }
    if (!nav.status()?.ai) return nav.showError('公开演示未开放 AI 解释，未发送任何画面。可继续使用本机姿态分析。');
    const { clip } = v;
    const equipment = (v.lesson || v.reference?.lesson)?.gear;
    const framesFor = (c, signal) => extract(c, [0, .5, 1, 1.5, 2].map(p => timeAt(c, p)), signal);
    nav.work('正在本机抽帧', async signal => {
      if (pair) return { reference:await framesFor(v.reference.clip, signal), practice:await framesFor(clip, signal) };
      if (v.step === 'input') trim(v);
      const times = Array.from({ length:6 }, (_, i) => Math.round((clip.start + (clip.end - clip.start - .1) * i / 5) * 1000) / 1000);
      return { frames:await extract(clip, times, signal), question:clip.action || undefined };
    }, samples => {
      const preview = pair ? `<small>示范</small>${confirmFrames(samples.reference)}<small>练习</small>${confirmFrames(samples.practice)}` : confirmFrames(samples.frames);
      nav.prompt('仅发送以下抽帧', `${preview}${equipment ? `<p>器械：${h(equipment)}</p>` : ''}
        ${samples.question ? `<p>问题：${h(samples.question)}</p>` : ''}
        <small>将发给 Ray 服务及配置的 AI，用于${pair ? '核对两段动作' : '提取动作要点'}。不发送视频原件、音频或历史。请确认你有使用权且画面中没有旁人或个人资料。发送后无法撤回。</small>`,
      [['同意并发送', () => nav.work('等待 AI 分析抽帧', async signal => {
        const reply = await request(pair ? 'compare' : 'teach', { ...samples, equipment, consent:true }, signal);
        return pair ? comparisonResult(reply, samples) : teachingResult(reply, samples.frames);
      }, result => {
        if (pair && !result.comparable) {
          clip.veto = `${result.reason} ${result.guidance}`;
          nav.replace({ name:'studio', step:'reject', reference:v.reference, reason:clip.veto });
        } else {
          if (pair) v.ai = result;
          else clip.ai = result;
          nav.render();
          document.querySelector('#app .ai')?.scrollIntoView({ block:'nearest' });
        }
      })]]);
    });
  }
  function act(v, name, value) {
    const { clip, reference, lesson } = v;
    if (clip?.crowded && !clip.confirmed && ['practice','compare','hip-model','set-mark'].includes(name)) {
      return nav.showError('请先点画面中的编号，确认要跟踪的人物。');
    }
    if ((name === 'embed-video' || name === 'open-player') && playerLimit(v.source)) return nav.render();
    switch (name) {
      case 'input': case 'reselect': return open({ reference, lesson });
      case 'video-link':
        if (!reference && !clip) return open({ step:'link', lesson, source:value === 'course' ? lesson?.video : undefined });
        return;
      case 'import-video': case 'embed-video':
        if (reference || !v.source || v.loading || v.embed || clip || v.failure?.blocked) return;
        if (name === 'import-video' ? canImportVideo(v.source.url) : canEmbedVideo(v.source)) {
          return loadLesson(v, name === 'embed-video');
        }
        return;
      case 'open-player': {
        if (!v.embed) return;
        if (navigator.userActivation?.isActive === false) return nav.showError('请直接点按按钮打开 Ray 播放页。');
        // Opening during the click avoids async popup blocking. No link is exposed for prefetch.
        const path = v.embed.playerPath;
        delete v.embed;
        window.open(path, '_blank', 'noopener,noreferrer');
        v.attempted = true;
        return nav.render();
      }
      case 'close-player':
        delete v.clip;
        delete v.imported;
        return nav.render();
      case 'analyze': return analyze(v);
      case 'subject': {
        const id = Number(value);
        if (!clip.frames[v.position].people.some(p => p.id === id)) return nav.showError('画面已改变，请暂停再点选。');
        if (id !== clip.subject) {
          v.clip = selectSubject(clip, id, reference?.clip.track);
          v.editing = false;
        } else clip.confirmed = true;
        return nav.render();
      }
      case 'hip-demo': return open({ step:'model' });
      case 'hip-model':
        if (isHipThrust(clip)) return hipModel(clip);
        return nav.prompt('这段是臀推吗？', '<p>目前三维人台只适配臀推，其他动作请继续看原片骨骼与轨迹。</p>',
          [['确认是臀推', () => {
            if (clip.track.joint !== 2) clip.track = trackMotion(clip.frames, { joint:2 });
            nav.render();
            hipModel(clip);
          }]]);
      case 'ask-video': return ask(v, false);
      case 'ask-compare': return ask(v, true);
      case 'locate':
        if (v.step === 'input') v.preview = Number(value);
        else v.position = Math.min(clip.frames.length - 1, Math.floor((Number(value) - clip.start) * 10 + 1e-6));
        nav.render();
        return document.querySelector('#app .viewer,#app video')?.scrollIntoView({ block:'nearest' });
      case 'edit-marks': v.editing = !v.editing; return nav.render();
      case 'set-mark':
        if (clip.track.angles[v.position] === null) return nav.showError('所选关节在这一帧不可见，请换到清晰画面。');
        clip.track.marks[Number(value)] = v.position;
        return nav.render();
      case 'practice': {
        const issue = trackIssue(clip);
        if (issue) return nav.showError(issue);
        const [start, turn, end] = clip.track.marks;
        const goal = v.position < (start + turn) / 2 ? 0 : v.position > (turn + end) / 2 ? 2 : 1;
        return open({ reference:{ clip:{ ...clip, track:{ ...clip.track, marks:[...clip.track.marks] } }, lesson,
          goal } });
      }
      case 'compare': return compare(v);
      case 'alignment': return nav.go({ ...v.alignment, reference:{ ...reference, goal:v.goal },
        clip:{ ...clip, track:{ ...clip.track, marks:[...clip.track.marks] } }, editing:true });
      case 'adopt': v.goal = Number(value); return nav.render();
      case 'ai-moment': v.position = v.ai.phase; return nav.render();
      case 'again': return open({ reference:v.compare ? { ...reference, goal:v.goal, tip:tip(v) } : reference });
      case 'reference': return open({ step:'review', clip:{ ...reference.clip, track:{ ...reference.clip.track, marks:[...reference.clip.track.marks] } },
        lesson:reference.lesson, position:reference.clip.track.marks[reference.goal], bones:true, trail:false });
    }
  }
  return {
    start, load, mount, act,
    screen:v => {
      if (v.step === 'model') return modelScreen(v, nav.reduced());
      if (v.step === 'input') return input(v);
      if (v.step === 'link') return linkScreen(v);
      if (v.step === 'reject') return rejected(v);
      return v.compare ? paired(v, nav.reduced()) : review(v, nav.reduced());
    }
  };
}
