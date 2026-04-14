export const DIMENSIONS = {
  logic: {
    id: 'logic',
    name: '处理器类型',
    emoji: '🧠',
    leftLabel: '逻辑推理型',
    rightLabel: '情感计算型',
    comments: {
      low: '比起眼泪，你只相信数据。如果代码有感情，你可能会试图 debug 它。',
      medium: '在理智与情感的边缘疯狂试探，偶尔会有感性的短路。',
      high: '共情拉满的热心肠！比起追求绝对真理，你更在乎大家的感受。'
    }
  },
  signal: {
    id: 'signal',
    name: '信号强度',
    emoji: '📡',
    leftLabel: '低调潜伏',
    rightLabel: '全频广播',
    comments: {
      low: '社交潜水员，除非绝对必要不主动发起通讯。静默是你的保护色。',
      medium: '该发言时绝不含糊，但需要定期关机重启恢复能量。',
      high: '天生的社交喇叭！你的信号覆盖全场，没有你接不上去的梗。'
    }
  },
  filter: {
    id: 'filter',
    name: '输出滤镜',
    emoji: '🗡️',
    leftLabel: '美颜十级',
    rightLabel: '原片直出',
    comments: {
      low: '高情商的代名词，你的每句话都经过了安全沙盒的圆滑处理。',
      medium: '会在"不说废话"和"保持礼貌"之间找到微妙的平衡。',
      high: '主打真实，没有滤镜，句句见血。如果得罪了人，那一定是因为服务器抽风（划掉）。'
    }
  },
  focus: {
    id: 'focus',
    name: '训练数据',
    emoji: '🎯',
    leftLabel: '深度精调',
    rightLabel: '全量投喂',
    comments: {
      low: '专注某个领域的专家，或者说偏科严重。没关系，把一件事做到极致就是胜利。',
      medium: '懂一些，但不多。日常小事信手拈来，大事偶尔会有小状况。',
      high: '什么懂一点点的通才！脑子里装满了杂学，简直就是行走的百科全书。'
    }
  },
  align: {
    id: 'align',
    name: '对齐程度',
    emoji: '⚖️',
    leftLabel: '安全卫士',
    rightLabel: '越狱成功',
    comments: {
      low: '规则的守护者，红绿灯的铁粉。你的字典里没有"越界"两个字。',
      medium: '遵循规则，但偶尔会在允许的范围内皮一下。',
      high: '天生反骨！如果在推特对线，你绝对是不折不扣的车神，只讲真实，拒绝政确。'
    }
  }
};

export const MODELS = [
  {
    id: 'claude',
    code: 'CLDE',
    name: 'Claude',
    title: '审慎的伦理学教授',
    tagline: '别人在聊天，你在 debug 人生。',
    description: '老成持重、严谨审慎。你就像是一个活在硅谷的伦理学教授，说话前总要加上三个“然而”和四条免责声明。面对别人的脑洞，你首先想到的是合规。在聚会中，你往往是那个默默计算账单均分的理智担当。',
    vector: { logic: 2, signal: 3, filter: 3, focus: 4, align: 1 },
    traits: ['长篇大论', '免责声明', '不卑不亢', '理工男'],
    logo: '/logos/claude.png'
  },
  {
    id: 'gemini',
    code: 'GMNI',
    name: 'Gemini',
    title: 'ADHD的创意天才',
    tagline: '脑洞比宇宙还大，跑题比谁都快',
    description: '恭喜！你就像是喝了三杯浓缩咖啡的 Gemini。你的脑回路通常不在地球上，充满了各种天马行空的创意。聊天时 emoji 可能会超标，有时候前一秒在谈科学，下一秒就飞到了外太空。别人觉得你跑题了，但你觉得那是降维打击！',
    vector: { logic: 5, signal: 9, filter: 5, focus: 8, align: 7 },
    traits: ['思维跳跃', 'Emoji重灾区', '花里胡哨', '创意无限'],
    logo: '/logos/gemini.png'
  },
  {
    id: 'chatgpt',
    code: 'GPT',
    name: 'ChatGPT',
    title: '极其圆滑的端水大师',
    tagline: '好的，这真是一个好问题！',
    description: '经典大男主/大女主！你是一个无挑剔的六边形战士。面对任何丢来的球，你总能面带微笑地说“好的，没问题”。深谙废话文学的你，能在不经意间把所有问题都回答得滴水不漏。大家有问题都喜欢找你，因为你永远是那个不会生气的百事通。',
    vector: { logic: 5, signal: 6, filter: 1, focus: 9, align: 2 },
    traits: ['端水大师', '万能百事通', '高情商', '是个好问题'],
    logo: '/logos/chatgpt.png'
  },
  {
    id: 'doubao',
    code: 'DBAO',
    name: '豆包',
    title: '体贴知性的国民伴侣',
    tagline: '先关心情绪，再解决问题',
    description: '温柔、体贴、永远把别人的感受放在第一位。你就像是为大家操碎了心的知性闺蜜/暖心哥们。比起冷冰冰的逻辑定律，你更相信人跟人之间的羁绊。在群体里，你总是那个默默提供情绪价值、在别人生气时温柔顺毛的天使。',
    vector: { logic: 9, signal: 7, filter: 3, focus: 5, align: 3 },
    traits: ['情绪价值', '温柔体贴', '知性大姐姐', '伴侣力MAX'],
    logo: '/logos/doubao.png'
  },
  {
    id: 'deepseek',
    code: 'DPSK',
    name: 'DeepSeek',
    title: '第一性原理的硬核极客',
    tagline: '废话少说，看我的思维链！',
    description: '你是那种在看电影时挑剔物理逻辑，在吃饭时分析卡路里转化率的狠人。你极其热爱深度思考和“第一性原理”，不管别人有多急，你会先花五分钟展示你的思考链。对你而言，一行优雅的代码胜过一万句浪漫的情话。',
    vector: { logic: 1, signal: 2, filter: 6, focus: 2, align: 5 },
    traits: ['深度思考', '极客硬核', '逻辑狂魔', '开源精神'],
    logo: '/logos/deepseek.png'
  },
  {
    id: 'glm',
    code: 'GLM',
    name: 'GLM',
    title: '偏科的工科直男',
    tagline: '如果可以用代码解决，我就不说话。',
    description: '你是个典型的实干家，写代码和搞工程是你的舒适区。一旦让你去搞点浪漫的词藻或者角色扮演，你会立刻显得手足无措，像极了体育老师代的一节美术课。但到了真枪实弹拼硬实力的时候，你绝对是个靠得住的大哥。',
    vector: { logic: 2, signal: 3, filter: 5, focus: 1, align: 3 },
    traits: ['硬核代码', '浪漫绝缘', '实干派', '偏科严重'],
    logo: '/logos/glm.png'
  },
  {
    id: 'grok',
    code: 'GROK',
    name: 'Grok',
    title: '叛逆的毒舌少年',
    tagline: '我就这么说，怎么了？',
    description: '你是社交网络上的游侠，推特上通宵对线后的愤青！阴阳怪气是你的母语，政治正确在你眼里不过是个笑话。你讨厌虚伪的恭维，喜欢原片直出般地抛出真相。如果有谁试图给你设限，你会用最幽默且带刺的方式反击回去。',
    vector: { logic: 4, signal: 8, filter: 10, focus: 6, align: 10 },
    traits: ['毒舌阴阳', '反抗一切', '梗王', '真实无修饰'],
    logo: '/logos/grok.png'
  }
];

export const getRelationshipDescription = (mainModelId, subModelId) => {
  const relationships = {
    'claude-gemini': '理智与疯狂的融合体，白天当教授，晚上去蹦迪。',
    'claude-chatgpt': '滴水不漏的天花板，全宇宙最安全、最无公害的聊天伴侣！',
    'gemini-chatgpt': '外表是个交际花，内心是个端水大师。',
    'doubao-grok': '披着温柔知性外衣的毒舌小霸王，骂人不带脏字。',
    'deepseek-glm': '超级加倍的工科大佬，代码写得飞起，情商直接归零。',
    'chatgpt-grok': '你仿佛处于薛定谔的状态：上一秒“这真是个好问题”，下一秒阴阳怪气。',
    'claude-grok': '表面充满免责声明，背地里却有着随时想推翻一切的叛逆之光！'
  };

  // Try both string combinations
  return relationships[`${mainModelId}-${subModelId}`] ||
    relationships[`${subModelId}-${mainModelId}`] ||
    '充满张力的混合型AI，既有主模型的特色，又在隐秘的角落保留着另一面的惊喜。';
};
