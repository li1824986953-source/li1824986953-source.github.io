import { button, clock, foot, h, heading, icon, logo, primary, row, safeUrl, screen, tabs, top } from './ui.js';
import { textLesson } from './courses.js';
import { supportsContext } from './api.js';
import { motionFor } from './motion-catalog.js';

const key = 'ray.demo.learning.v1';
const normalize = name => name.trim().normalize('NFKC').toLowerCase();
const defaults = () => ({ records:[], still:false });
const validThumb = value => typeof value === 'string' && /^data:image\/jpeg;base64,[a-zA-Z0-9+/=]{1,45000}$/.test(value);

function textScope(mode, status) {
  if (!status) return null;
  const { ai, provider, searchProvider } = status;
  if (mode === 'name' && searchProvider === 'catalog') return 'name:catalog';
  if (mode === 'name' && status.search === false) return 'name:manual';
  if (ai && (mode === 'ask' || (mode === 'name' && searchProvider === 'copilot'))) {
    const choice = mode === 'ask' && supportsContext(status) ? 'chat' : mode;
    return `${choice}:${searchProvider || 'off'}:${provider || ''}`;
  }
  return null;
}

export function restore(text) {
  if (text === null) return defaults();
  const state = JSON.parse(text);
  if (typeof state?.still !== 'boolean' || !Array.isArray(state.records) ||
      !state.records.every(r => typeof r?.name === 'string' && r.name.trim() && (!r.thumb || validThumb(r.thumb)) &&
        Array.isArray(r.items) && r.items.every(item => item?.title && typeof item.title === 'string' && safeUrl(item.url) &&
          Array.isArray(item.tags) && Array.isArray(item.chapters) && item.chapters.every(ch => ch && Number.isFinite(ch.time)) &&
          Number.isFinite(item.openedAt)))) {
    throw new Error('学习库格式不兼容。');
  }
  return state;
}

export function library(warning) {
  let state, version, observed;
  let blocked = false;
  try {
    observed = version = localStorage.getItem(key);
    state = restore(version);
  } catch (error) {
    blocked = true;
    state = defaults();
    warning('旧记录无法读取，未覆盖。当前更改仅本页可用，请在「隐私与记录」处理。');
  }
  function save(choiceOnly = false) {
    if (blocked) return false;
    try {
      const latest = localStorage.getItem(key);
      if (version !== latest && !choiceOnly) {
        warning('其他页面改过学习库，未覆盖。请刷新后再保存。');
        return false;
      }
      // A text opt-out must still take effect if another tab just opened a lesson.
      const next = JSON.stringify(version === latest ? state :
        { ...restore(latest), textChoice:state.textChoice, chatConsent:state.chatConsent });
      localStorage.setItem(key, next);
      observed = next;
      if (version === latest || next === JSON.stringify(state)) {
        version = next;
        warning('');
      } else warning('已更新文字选择。其他页面改过学习库，请刷新后再保存记录。');
      return true;
    } catch (error) {
      warning('浏览器禁止保存或空间不足。变更仅本页有效，刷新前请释放空间再试。');
      return false;
    }
  }
  const find = name => state.records.find(r => normalize(r.name) === normalize(name));
  function register(name, thumb) {
    const prior = find(name);
    const record = prior || { name, items:[] };
    if (validThumb(thumb)) record.thumb = thumb;
    if (prior) state.records.splice(state.records.indexOf(record), 1);
    state.records.unshift(record);
    return record;
  }
  return {
    state, find, save, key,
    get blocked() { return blocked; },
    textMode(status) {
      if (!state.textChoice) return null;
      return ['name', 'ask'].find(mode => textScope(mode, status) === state.textChoice) || null;
    },
    setTextMode(mode, status) {
      const scope = textScope(mode, status);
      if (scope) state.textChoice = scope;
      else delete state.textChoice;
      if (mode === 'ask' && scope) state.chatConsent = crypto.getRandomValues(new Uint32Array(4)).join('-');
      else delete state.chatConsent;
      return save(true);
    },
    checkTextChoice(value) {
      if (blocked && value === undefined) return false;
      let saved;
      try {
        // A submission can race a storage event from a different tab.
        if (value === undefined) {
          value = localStorage.getItem(key);
          if (value === observed) return false;
        }
        observed = value;
        if (!state.textChoice) return false;
        saved = restore(value);
        if (saved.textChoice === state.textChoice && saved.chatConsent === state.chatConsent) return false;
      } catch (error) {
        if (error.name === 'SecurityError') blocked = true;
        warning('其他页面的学习库无法读取，已暂停自动发送文字。请刷新后再试。');
      }
      delete state.textChoice;
      delete state.chatConsent;
      // A revocation alone is now fully synced; never acknowledge unrelated edits.
      if (saved && JSON.stringify(saved) === JSON.stringify(state)) version = value;
      return true;
    },
    search(name, thumb, mistaken, unavailable = false) {
      if (mistaken && !mistaken.items.length && normalize(mistaken.name) !== normalize(name)) {
        state.records = state.records.filter(r => r !== mistaken);
      }
      const newEntry = !find(name);
      const record = register(name, thumb);
      record.pending = unavailable;
      save();
      return newEntry ? record : null;
    },
    opened(name, url) { return find(name)?.items.find(i => i.url === url); },
    remember(name, item, { chapter, position, unavailable = false }) {
      const record = register(name);
      record.items = record.items.filter(i => i.url !== item.url);
      const { title, url, source, searchProvider, author, durationSeconds, tags, audience, depth, chapters } = item;
      const catalog = searchProvider === 'catalog' ? { match:item.match, description:item.description, steps:item.steps } : {};
      record.items.unshift({ title, url, source, searchProvider, author, durationSeconds, tags, audience, depth, chapters,
        ...catalog, chapter, position, unavailable, openedAt:Date.now() });
      save();
    },
    remove(name) {
      const previous = state.records;
      if (!name) {
        delete state.textChoice;
        delete state.chatConsent;
      }
      state.records = name ? previous.filter(r => r.name !== name) : [];
      if (blocked && !name) {
        try {
          localStorage.removeItem(key);
          blocked = false;
          observed = version = null;
          warning('');
          return true;
        } catch (error) {
          warning('浏览器拒绝访问，请在站点设置中单独清除此网站的数据。');
        }
      } else if (save()) return true;
      state.records = previous;
      return false;
    }
  };
}

function thumbnail(r, big = false) {
  return r.thumb ? `<img class="thumb ${big ? 'gear' : ''}" alt="本人保留的器械缩略图" src="${h(r.thumb)}">` : '';
}

function markText(item) {
  if (item.unavailable) return '已标记原站打不开';
  const scope = item.match === 'related' ? '同类参考 · ' : '';
  if (textLesson(item)) return scope + '文字说明';
  const chapter = item.chapters.find(ch => ch.time === item.chapter);
  return scope + [chapter?.title, Number.isFinite(item.position) ? `手记 ${clock(item.position)}` :
    chapter ? `起点 ${clock(chapter.time)}` : '原站进度未知'].filter(Boolean).join(' · ');
}

const setting = (id, title, note, checked) => button('setting',
  `<span class="rowtext"><strong>${title}</strong><small>${note}</small></span><span class="switch"></span>`,
  'row', id, `role="switch" aria-checked="${checked}"`);

function dietTitle(still) {
  const strokes = [
    [ // 敬
      'M6 22Q25 20 48 17', 'M17 10L19 28', 'M39 7Q38 19 34 27',
      'M19 31Q14 45 5 54', 'M17 39Q32 37 48 35Q47 68 41 86Q39 93 29 84',
      'M14 53L16 74', 'M15 54L34 51L31 69', 'M17 72L32 69',
      'M69 9Q64 30 52 47', 'M61 34L92 28', 'M81 33Q76 71 49 90', 'M58 46Q71 71 94 86'
    ],
    [ // 请
      'M13 13Q20 17 24 24', 'M5 43L22 39L20 81L34 68',
      'M38 21L86 16', 'M42 32L82 28', 'M62 7L62 41', 'M32 45L94 39',
      'M45 54Q46 76 42 91', 'M46 54L82 50L81 88Q81 95 70 88',
      'M46 65L80 62', 'M45 77L80 74'
    ],
    [ // 期
      'M6 26L53 21', 'M18 12L18 66', 'M43 9L41 64',
      'M19 40L41 37', 'M19 53L41 50', 'M5 68L52 63',
      'M22 75Q17 83 7 90', 'M36 73L44 82',
      'M63 17Q65 68 49 91', 'M64 17L89 13L89 87Q89 94 77 86',
      'M64 38L88 35', 'M62 59L88 56'
    ],
    [ // 待
      'M29 10Q20 23 7 32', 'M32 32Q20 49 5 60', 'M21 46L20 91',
      'M41 25L84 20', 'M62 8L61 40', 'M33 44L94 38',
      'M34 60L93 54', 'M76 45L76 87Q76 94 63 86', 'M44 68Q50 72 54 79'
    ]
  ];
  const durations = [
    [52, 34, 34, 42, 102, 36, 48, 30, 52, 42, 76, 68],
    [34, 92, 54, 48, 44, 70, 48, 96, 42, 44],
    [54, 60, 62, 34, 34, 54, 38, 30, 84, 116, 38, 38],
    [48, 54, 58, 50, 44, 70, 66, 82, 44]
  ];
  let start = 120;
  const letters = strokes.map((paths, i) => {
    const ink = paths.map((d, j) => {
      const time = Math.round(durations[i][j] * 0.85);
      const path = `<path d="${d}" pathLength="1" style="--start:${start}ms;--time:${time}ms"/>`;
      start += time;
      return path;
    }).join('');
    start += 70;
    return `<g transform="translate(${i * 104} 0)">${ink}</g>`;
  }).join('');
  return `<h1 class="diet-title"><span class="sr">敬请期待</span>
    <svg aria-hidden="true" viewBox="0 0 412 100" class="${still ? '' : 'writing'}">${letters}</svg></h1>`;
}

export function libraryScreen(v, store, status) {
  const { records, still } = store.state;
  const count = records.reduce((n, r) => n + r.items.length, 0);
  switch (v.name) {
    case 'library': {
      const content = records.length ? `<div class="pad shelf">${records.map(r => {
        const motion = motionFor(r.name);
        const note = motion ? `三维演示 · ${motion.title}` : r.items.length ? `上次打开 · ${markText(r.items[0])}` :
          r.pending ? '仅记下名称 · 检索未完成' : '只搜过 · 未打开教程';
        const cover = motion ? `<img class="thumb" alt="" loading="lazy" src="${motion.cover}">` : '';
        return row('archive', r.name, note, r.name, thumbnail(r) || cover);
      }).join('')}</div>` :
        `<div class="empty">${icon('shelf')}<h2>还没有器械记录</h2><p class="muted">问 Ray 或拍照确认一台器械，<br>下次直接从这里找回。</p>${button('home', '去问 Ray' + icon('arrow'), 'link')}</div>`;
      return screen(`<header class="between library-head">
        <h1 class="root-title">学习库</h1>
        <a class="motion-link small" href="assets/motion/index.html?v=20261223-proportions">${icon('bones')}三维动作库</a>
      </header>${content}`, tabs('library'));
    }
    case 'archive': {
      const r = store.find(v.gear);
      if (!r) return screen(top('学习库') + heading('这条记录已删除。'));
      const motion = motionFor(r.name);
      const items = r.items.map((item, i) =>
        row('reopen', item.title, `${item.source} · ${markText(item)}`, i)).join('');
      if (motion) {
        return screen(`${top('器械档案', button('delete', '删除', 'small'))}${thumbnail(r, true)}
          ${heading(r.name, '', '三维动作库')}
          <div class="pad space"><a class="row" href="${motion.href}">
            <img class="thumb" src="${motion.cover}" alt="">
            <span class="rowtext"><strong>查看${motion.title}三维演示</strong><small>旋转视角 · 关节点 · 运动轨迹</small></span>${icon('arrow')}</a>
            ${items ? `<h2>以前打开的教程</h2>${items}` : ''}</div>`);
      }
      return screen(`${top('器械档案', button('delete', '删除', 'small'))}${thumbnail(r, true)}
        ${heading(r.name, items ? '打开过的教程 · 最近在前' : r.pending ? '仅记下名称 · 检索未完成' : '只搜过 · 还没有打开教程')}
        <div class="pad space">${items}</div>${foot(primary('search-again', '重新找这台器械的教程'))}`);
    }
    case 'me':
      return screen(`<h1 class="root-title">我的</h1><div class="pad">
        <div class="profile">${logo}<div>我的学习空间<small>仅保存在当前浏览器</small></div></div>
        ${row('prefs', '使用偏好', '')}
        ${row('personalize', '个性化', '主题色', '', '', '<span class="swatch"></span>' + icon('arrow'))}
        ${row('text-mode', '文字查找方式', '正在检查服务')}
        ${row('privacy', '隐私与记录', `${records.length} 台器械 · ${count} 条教程`)}
        ${row('diet', '饮食', '')}
        ${row('status', '服务状态', status)}
        
        
      </div>`, tabs('me'));
    case 'prefs':
      return screen(`${top('使用偏好')}<div class="pad space">
        ${setting('still', '逐阶段查看动作', '对照时用手动切换代替连续回放。也会遵循系统的减少动态效果设置。', still)}
      </div>`);
    case 'privacy':
      return screen(`${top('隐私与记录')}<div class="pad privacy">${icon('lock')}
        <h1>媒体默认不留存。</h1>
        <p>照片、视频、骨点和分析结果只在当前页面使用。刷新或结束本次操作会释放它们。系统相机和相册里的文件由你管理。</p>
        <p>公开演示不连接 Ray 私有服务器。器械名仅在浏览器中匹配已收录的五种动作。手动搜索会打开你主动选择的外站。</p>
        <p>公开演示不开放联网视频导入或播放器核验。可以选择本地视频进行浏览器内动作分析与双片对照。</p>
        <p>不发送文字、照片或视频到 Ray 服务或 AI。AI 问答、照片识别及 AI 抽帧解释未开放。</p>
        <p>完整文字问答保存在当前浏览器，刷新或退出后仍可查看，共用浏览器的人也可能看到。点首页左上角「历史对话」可打开、继续或逐条删除。草稿、未完成的回复和来源列表不保存。清空学习库会重置文字选择，不会删除历史对话。</p>
        <p>「记录」里的手记、训练数据和日期只保存在此站点的当前浏览器，不上传、不交给 AI。共用浏览器的人也能看到。退出登录或清空学习库不会清除它们。可在「记录」中选中日期逐条删除；清除站点数据会丢失这些记录。</p>
        <p>已发送的内容无法撤回，服务方的处理规则适用。不要提供个人信息、密钥或旁人影像。</p>
        <div><h2>这个浏览器中</h2><p>${records.length} 台器械 · ${count} 条打开记录 · ${records.filter(r => r.thumb).length} 张获准保留的缩略图</p></div>
        <p class="muted">学习库保存器械名、已打开教程的来源与章节、公开目录说明和要点、手记位置、偏好和你勾选的缩略图。不保存导入的分享链接或视频。同一浏览器的其他使用者也可能看到；退出登录不会删除本机记录。可在学习库逐台删除。</p>
        ${store.blocked ? '<p class="error">旧记录无法读取。清空会连同旧记录一起删除。</p>' : ''}
        ${button('end', '结束本次操作并释放媒体', 'outline')}
        ${button('clear', '清空学习库与本次媒体', 'outline danger')}</div>`);
    case 'diet':
      return screen(`${top('饮食')}<div class="empty">${dietTitle(still)}</div>`);
  }
}
