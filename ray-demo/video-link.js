import { ServiceError } from './api.js';

const wgerVideo = /^https:\/\/wger\.de\/media\/exercise-video\/[1-9]\d{0,9}\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.(?:mp4|MP4)$/;
const sources = [
  ['抖音', /^v\.douyin\.com\/[\w-]{3,32}\/?$/],
  ['抖音', /^(?:(?:www\.|m\.)?douyin\.com\/(?:share\/)?video|www\.iesdouyin\.com\/share\/video)\/\d{6,20}\/?$/],
  ['B 站', /^b23\.tv\/[\w-]{3,32}\/?$/],
  ['B 站', /^(?:www\.|m\.)?bilibili\.com\/video\/(?:BV[a-zA-Z0-9]{10}|av\d{1,20})\/?$/],
  ['小红书', /^xhslink\.com\/(?:[aom]\/)?[\w-]{3,32}\/?$/],
  ['小红书', /^(?:www\.|m\.)?xiaohongshu\.com\/(?:explore|discovery\/item)\/[a-fA-F0-9]{24}\/?$/]
];

export const canImportVideo = url => wgerVideo.test(url);
export const canEmbedVideo = source => source?.platform === '抖音' || source?.platform === 'B 站';

export function wgerSource(link) {
  const url = link.split(/[?#]/, 1)[0];
  return canImportVideo(url) ? { platform:'Wger', url } : null;
}

export function videoSource(link, pasted = false) {
  if (typeof link !== 'string') return null;
  // Check the literal address before URL parsing can normalize credentials, escapes or dot segments.
  const base = link.split(pasted ? /[?#\p{Script=Han}]/u : /[?#]/, 1)[0];
  const official = wgerSource(base);
  if (official) return official;
  const address = base.match(/^https:\/\/([a-z0-9.-]+)(\/[\w/.-]+)$/i);
  if (!address) return null;
  const target = address[1].toLowerCase() + address[2];
  const source = sources.find(([, pattern]) => pattern.test(target));
  if (!source) return null;
  let url = `https://${target}`;
  if (source[0] === 'B 站') {
    const pages = new URL(link).searchParams.getAll('p');
    if (pages.length) {
      const page = Number(pages[0]);
      if (pages.length !== 1 || !Number.isSafeInteger(page) || page < 1 || String(page) !== pages[0]) {
        if (pasted) throw new Error('分 P 编号无效，请重新复制这一集的链接。');
        return null;
      }
      url += `?p=${page}`;
    }
  }
  return { platform:source[0], url };
}

export function parseVideoLink(text) {
  const value = text.trim();
  if (!value) throw new Error('请先粘贴视频链接或分享文案。');
  if (value.length > 8192) throw new Error('分享文案太长，请只粘贴视频链接。');
  if (value.match(/:\/\//g)?.length > 1) throw new Error('一次只能导入一条链接，请删掉其他链接。');
  const link = value.match(/(?:^|[^\w+./-])(https:\/\/[^\s，。！？；：、【】（）《》“”‘’…「」<>"']+)/i)?.[1]
    .replace(/[.,!;:)\]}]+(?:\p{Script=Han}[^&?#]*)?$/u, '');
  if (!link || /(?:javascript|data|file|blob):/i.test(value)) {
    throw new Error('请从原站复制一条以 https:// 开头的视频链接。');
  }
  const source = videoSource(link, true);
  if (!source) throw new Error('请用抖音、B 站、小红书的分享链接或 Wger 官方原片链接，不含账号、密码或端口。');
  return source;
}

const invalidPlayer = () => new ServiceError('INVALID_PLAYER', '无法核对官方播放器或视频编号，未加载。请换用该视频的原站链接。');

function verifyPlayer(source, reply) {
  const douyin = source.platform === '抖音';
  const page = videoSource(reply?.url);
  if (reply?.platform !== (douyin ? 'douyin' : 'bilibili') || page?.platform !== source.platform ||
      page.url !== reply.url) throw invalidPlayer();
  const target = new URL(page.url);
  const id = target.pathname.split('/').at(-1);
  const origin = douyin ? 'https://www.douyin.com' : 'https://www.bilibili.com';
  if (page.url !== `${origin}/video/${id}${target.search}`) throw invalidPlayer();
  const input = new URL(source.url);
  const short = input.hostname === 'v.douyin.com' || input.hostname === 'b23.tv';
  if ((!short && input.pathname.split('/').filter(Boolean).at(-1) !== id) ||
      ((!short || input.search) && input.search !== target.search)) throw invalidPlayer();

  // Check the platform receipt, but never embed third-party content in Ray's main document.
  const key = id.startsWith('av') ? `aid=${id.slice(2)}` : `bvid=${id}`;
  const part = target.search ? `&${target.search.slice(1)}` : '';
  const embedUrl = douyin ? `https://open.douyin.com/player/video?vid=${id}&autoplay=0` :
    `https://player.bilibili.com/player.html?${key}${part}&autoplay=0`;
  if (reply.embedUrl !== embedUrl) throw invalidPlayer();
  if (!reply.playerPath) throw new ServiceError('NO_API', '当前服务不支持隔离播放页。为保护站点地址，未加载播放器，请更新并重启 Ray。');
  if (typeof reply.playerPath !== 'string' || !/^\/player\/[a-f0-9]{32}$/.test(reply.playerPath)) throw invalidPlayer();
  return { ...page, playerPath:reply.playerPath };
}

const maxBytes = 64 * 1024 * 1024;
const tooLarge = '视频超过 64 MiB，请改选较短的本地片段。';
const noApi = '此处的视频导入服务暂未接通，请去原站核对或改选本地视频。';
const notVideo = '没有收到可读取的 Wger MP4 原片，请去原站核对或改选本地视频。';
const restricted = '目前未获授权读取该来源的画面。请去原站核对或改选本地视频。';

function wgerAuthor(headers) {
  const error = new ServiceError('VIDEO_RESTRICTED', '无法核实 Wger 原片的署名或许可，未导入视频。');
  if (headers.get('X-Ray-Video-License') !== 'CC-BY-SA-4.0') throw error;
  let author;
  try {
    author = decodeURIComponent(headers.get('X-Ray-Video-Author') || '').trim();
  } catch (cause) {
    if (cause instanceof URIError) throw error;
    throw cause;
  }
  if (!author || /\p{Cc}/u.test(author)) throw error;
  return author;
}

async function readVideo(response, type) {
  if (Number(response.headers.get('content-length')) > maxBytes) throw new Error(tooLarge);
  if (!response.body) throw new Error(notVideo);
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) throw new Error(tooLarge);
    chunks.push(value);
  }
  if (!size) throw new Error(notVideo);
  return new Blob(chunks, { type });
}

export async function fetchVideo(link, signal) {
  const source = parseVideoLink(link);
  if (!canImportVideo(source.url)) throw new TypeError('此来源不能直接导入视频文件。');
  return loadSource(source, signal);
}

export async function fetchEmbed(link, signal) {
  const source = parseVideoLink(link);
  if (!canEmbedVideo(source)) throw new TypeError('此来源不支持官方播放器。');
  return loadSource(source, signal);
}

async function loadSource(source, signal) {
 signal?.throwIfAborted();
 throw new ServiceError('NO_API','公开演示版不开放联网视频导入，请选择本地视频。');
}
