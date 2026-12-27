// Match the whole name: a rowing ergometer, cable row and seated lever row are not interchangeable.
const entries = [
  ['pulldown', '高位下拉', /^(?:坐姿)?(?:高位下拉|高拉背|高拉|高位拉背)(?:训练器|训练机|机|器)?$|^latpulldown(?:machine)?$/],
  ['row', '坐姿划船', /^(?:坐姿(?:器械)?划船|器械划船|坐式划船)(?:训练器|训练机|机|器)?$|^seatedrow(?:machine)?$/],
  ['leg', '坐姿腿举', /^(?:坐姿|坐式|水平)?(?:腿举|蹬腿|倒蹬)(?:训练器|训练机|机|器)?$|^(?:seated)?legpress$/],
  ['hip', '杠铃臀推', /^(?:杠铃臀推|杠铃推髋|臀推|barbellhipthrust|hipthrust)$/],
  ['press', '坐姿推胸', /^(?:坐姿|坐式|器械|坐姿器械)?(?:胸推|推胸)(?:训练器|训练机|机|器)?$|^(?:seated)?chestpress(?:machine)?$/]
].map(([key, title, pattern]) => ({
  key, title, pattern, href:`assets/motion/${key}.html?v=20261223-proportions`, cover:`assets/motion/${key}-cover.webp?v=2`
}));

export function motionFor(text) {
  if (typeof text !== 'string' || text.length > 80) return;
  const name = text.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
    .replace(/[?。!.,，]+$/u, '')
    .replace(/^(?:请问|请教一下|我想学|帮我找一下|帮我找|帮我搜一下|帮我搜|给我看看|我想看|搜索|打开|查看)[,，]?/, '')
    .replace(/^(?:如何使用|怎么使用|如何做|怎么做|怎么用|如何练|怎么练)/, '')
    .replace(/[,，]?的?(?:怎么(?:使用|操作|用|做|练)|如何(?:使用|操作|用|做|练)|用法|使用方法|动作要领|动作示范|三维演示|教学视频|视频教程|教程|教学|示范|演示)(?:呢|啊|吗)?$/, '');
  const pair = name.match(/^([^()]+)\(([^()]+)\)$/);
  const terms = pair ? pair.slice(1) : [name];
  return entries.find(entry => terms.every(term => entry.pattern.test(term)));
}
