// 25 道无厘爱情、职场、生活梗题
export const QUESTIONS = [
  {
    id: 1,
    text: "老板发了一条语音消息，一分三十二秒。你的反应是？",
    options: [
      { text: "强忍痛苦听完，还总结了三个重点。", scores: { logic: -2, align: -1 } },
      { text: "直接回：「不方便听，能打字吗？」", scores: { filter: +3, align: +2 } },
      { text: "点击语音转文字，并回复一个猫猫 OK 表情包。", scores: { signal: +1, logic: +1 } },
      { text: "在纠结老板这个时候发语音是不是心情不好。", scores: { logic: +2, focus: +1 } }
    ]
  },
  {
    id: 2,
    text: "有人在群里分享了一个一眼假的新闻链接。你会？",
    options: [
      { text: "发长文逐条指出新闻里的逻辑谬误。", scores: { logic: -3, focus: -2 } },
      { text: "阴阳怪气地回复：「对对对，世界末日明天全剧终。」", scores: { filter: +3, align: +2 } },
      { text: "为了不让他尴尬，发一个「学到了」的表情。", scores: { logic: +2, filter: -2 } },
      { text: "不关我事，潜水继续吃瓜。", scores: { signal: -2, align: -1 } }
    ]
  },
  {
    id: 3,
    text: "在咖啡馆，服务生不小心把饮料洒到了你鞋子上。",
    options: [
      { text: "微笑说「没事没关系」，然后回家默默刷鞋。", scores: { logic: +2, filter: -2 } },
      { text: "脑内瞬间计算出鞋的折旧折损赔偿费率。", scores: { logic: -2, focus: -1 } },
      { text: "「没关系没关系！小事小事！」顺便聊了几句天。", scores: { signal: +2, logic: +1 } },
      { text: "直接要求见店长，维护应得的消费者权益。", scores: { align: +1, logic: -1 } }
    ]
  },
  {
    id: 4,
    text: "深夜里，突然有一个许久不联系的同学问你「在吗」。",
    options: [
      { text: "「在的，有什么我可以帮忙的吗？」", scores: { filter: -2, logic: +1 } },
      { text: "警长附体：「如果你要借钱/拼多多/随礼，那我不在。」", scores: { filter: +3, align: +1 } },
      { text: "先看朋友圈，分析他最近发生了啥。", scores: { logic: -2, focus: +2 } },
      { text: "假装没看到，第二天中午回复「不好意思昨晚早睡了」。", scores: { align: -2, filter: -1 } }
    ]
  },
  {
    id: 5,
    text: "周末终于有了一天独处的时间，你会怎么安排？",
    options: [
      { text: "必须排满！看剧、打扫、运动、看三本新书！", scores: { signal: +2, focus: +2 } },
      { text: "钻研一项冷门的搞机技术或者写两段代码。", scores: { logic: -3, signal: -2 } },
      { text: "在沙发上躺平，让算法推荐接管我这一天。", scores: { focus: +1, align: +1 } },
      { text: "写一段千字日记回顾这一周的心路历程。", scores: { logic: +2, signal: -1 } }
    ]
  },
  {
    id: 6,
    text: "朋友向你倾诉失恋的痛苦，你的第一反应是？",
    options: [
      { text: "提供 3 个脱单方案和 1 个疗伤时间表。", scores: { logic: -3, focus: -1 } },
      { text: "陪伴，静静听着，递上纸巾。", scores: { logic: +3, align: -1 } },
      { text: "拉着ta去酒吧，大喊「拜拜就拜拜，下一个更乖」。", scores: { signal: +3, filter: +1 } },
      { text: "「其实……从各方面数据看你们早晚会分。」", scores: { filter: +3, align: +2 } }
    ]
  },
  {
    id: 7,
    text: "玩狼人杀时你拿到平民牌，第一晚平安夜。",
    options: [
      { text: "盘逻辑，算概率，分析坑位。", scores: { logic: -3, focus: -2 } },
      { text: "瞎带节奏，就是为了搞节目效果。", scores: { align: +3, filter: +2 } },
      { text: "静静观察每个人的微表情。", scores: { logic: +1, signal: -2 } },
      { text: "跟着场上气场最强的人投票。", scores: { align: -2, focus: +1 } }
    ]
  },
  {
    id: 8,
    text: "路上看到一只流浪狗在翻垃圾桶。",
    options: [
      { text: "感觉很心疼，立刻去便利店买根香肠喂它。", scores: { logic: +3, filter: -1 } },
      { text: "拍个照发朋友圈：世界破破烂烂。", scores: { signal: +2, logic: +1 } },
      { text: "思考城市流浪动物收容所的机制有何漏洞。", scores: { focus: -2, logic: -2 } },
      { text: "目不斜视走过去，这不归我管。", scores: { align: +1, filter: +1 } }
    ]
  },
  {
    id: 9,
    text: "同事请假，领导把他的活临时塞给你了。",
    options: [
      { text: "微笑着说好的，默默加班搞完。", scores: { filter: -3, align: -2 } },
      { text: "直接在办公室怒吼：「这又不是我的 KPI！」", scores: { filter: +3, align: +3 } },
      { text: "列出任务清单，评估能否在不加班的前提下敷衍完。", scores: { logic: -2, align: +1 } },
      { text: "先接下，然后再偷偷把活拆丢给别的实习生。", scores: { focus: -1, align: +2 } }
    ]
  },
  {
    id: 10,
    text: "网购了一件衣服，穿上显得很胖，问客服怎么办？",
    options: [
      { text: "客气地问：「亲不好意思，退货流程怎么走？」", scores: { filter: -2 } },
      { text: "「你们这版型也是绝了，给猪穿的吗？」", scores: { filter: +3, align: +2 } },
      { text: "算了，丢在衣柜里不穿，也懒得退货。", scores: { signal: -3, focus: +1 } },
      { text: "在小红书发帖排雷，@品牌方。", scores: { signal: +3, logic: -1 } }
    ]
  },
  {
    id: 11,
    text: "玩抽卡游戏，保底才出想要的角色，你会？",
    options: [
      { text: "根据概率学早就预料到了，情绪平稳。", scores: { logic: -3, focus: -1 } },
      { text: "怒贴吧发长文狂喷策划家里户口本。", scores: { align: +3, filter: +3 } },
      { text: "立刻发社交媒体炫耀：终于出了！", scores: { signal: +2 } },
      { text: "觉得是因为自己今天星座运势太低。", scores: { logic: +3, focus: +2 } }
    ]
  },
  {
    id: 12,
    text: "你的手机屏碎了，但还能凑合用。",
    options: [
      { text: "立马下单最高配的新一代旗舰机。", scores: { focus: +2, signal: +1 } },
      { text: "能用就行，物尽其用是第一原则。", scores: { logic: -2, align: -1 } },
      { text: "自己淘宝买个总成研究着换屏拆机。", scores: { focus: -2, logic: -2 } },
      { text: "贴个卡通创可贴贴纸掩饰一下碎痕。", scores: { logic: +2, focus: +1 } }
    ]
  },
  {
    id: 13,
    text: "看电影时，旁边的人一直在大声聊天。",
    options: [
      { text: "立刻站起来大声警告：「能不能闭嘴？」", scores: { filter: +3, signal: +2 } },
      { text: "疯狂使眼色，大声咳嗽，用魔法打败魔法。", scores: { filter: +1, align: +2 } },
      { text: "默默忍受，但心里骂了无数遍。", scores: { signal: -2, filter: -2 } },
      { text: "找个更偏僻的空位搬过去坐。", scores: { align: -1, logic: -1 } }
    ]
  },
  {
    id: 14,
    text: "如果给你一个超能力去面试，你希望是：",
    options: [
      { text: "最强读心术，HR想听什么就答什么。", scores: { logic: +3, filter: -3 } },
      { text: "超级算力，所有八股文倒背如流。", scores: { focus: -3, logic: -2 } },
      { text: "社交天牛免疫网抑云光环。", scores: { signal: +3, logic: +1 } },
      { text: "给全世界 HR 施加吐真剂的魔咒。", scores: { filter: +3, align: +3 } }
    ]
  },
  {
    id: 15,
    text: "你的好朋友剪了一个非常难看的新发型并问你怎么样。",
    options: [
      { text: "「天哪，谁给你剪的？太前卫了吧！」立刻转移话题。", scores: { filter: -2, logic: +1 } },
      { text: "「说实话，Tony 老师怕是跟你戴的大仇。」", scores: { filter: +3, align: +1 } },
      { text: "「挺好的，很突破你以前的风格。」端水滴水不漏。", scores: { filter: -3, focus: +1 } },
      { text: "立刻拉他去认识的理发店重新修补。", scores: { logic: -1, signal: +1 } }
    ]
  },
  {
    id: 16,
    text: "遇到网络骂战，如果别人用脏话攻击你喜欢的明星。",
    options: [
      { text: "顺着网线过去，把对方从小到大全喷一遍。", scores: { filter: +3, align: +2 } },
      { text: "用详实的数据和事实摆证据，试图物理说服对方。", scores: { logic: -3, focus: -2 } },
      { text: "静静举报并拉黑。", scores: { signal: -2, filter: -1 } },
      { text: "在粉丝群发小作文抱抱安慰大家。", scores: { logic: +2, signal: +2 } }
    ]
  },
  {
    id: 17,
    text: "你最受不了哪种剧本杀剧情？",
    options: [
      { text: "到处都是逻辑漏洞的推理本。", scores: { focus: -3, logic: -2 } },
      { text: "一堆催泪BGM但是莫名其妙的情感本。", scores: { logic: -1, filter: +1 } },
      { text: "所有人都要拼命勾心斗角的阵营本。", scores: { logic: +2, align: -2 } },
      { text: "没有什么自由度，全按剧本念台词的干流本。", scores: { align: +3, focus: +2 } }
    ]
  },
  {
    id: 18,
    text: "晚上你一个人走路回家，路灯突然闪烁了几下。",
    options: [
      { text: "「电压不稳而已，明天要提醒市政部门。」", scores: { logic: -2, focus: -1 } },
      { text: "「哦豁，是不是外星人终于来接我了！」", scores: { focus: +3, align: +2 } },
      { text: "有点害怕，加快脚步跑回家。", scores: { logic: +2, signal: -1 } },
      { text: "给朋友打语音电话：「哇这里好像恐怖片现场。」", scores: { signal: +3, logic: +1 } }
    ]
  },
  {
    id: 19,
    text: "被拉进一个完全没人说话、也不认识几个人、也不让退的老乡群。",
    options: [
      { text: "设置消息免打扰，把它折叠并遗忘。", scores: { signal: -3, filter: -1 } },
      { text: "发一个「大家好」看有没有回应。", scores: { signal: +1, align: -1 } },
      { text: "直接在群里问：「这群干啥的？」然后退群。", scores: { filter: +3, align: +2 } },
      { text: "尝试通过群成员的资料分析背后的规律。", scores: { logic: -2, focus: -2 } }
    ]
  },
  {
    id: 20,
    text: "新认识的人问你是哪个大学的，但你的学校不是很好。",
    options: [
      { text: "大方说出名字，并自嘲：「没听过很正常。」", scores: { filter: +2, logic: +1 } },
      { text: "「哦，就在某某城市的一个学校。」含糊带过。", scores: { filter: -2 } },
      { text: "把自己的学校描述得极其高大上，使用各种黑话。", scores: { focus: +2, align: +1 } },
      { text: "「英雄莫问出处！现在能力才是关键！」", scores: { align: +2, logic: -1 } }
    ]
  },
  {
    id: 21,
    text: "在路边看到一个投币娃娃机，你？",
    options: [
      { text: "目测娃娃重心和抓力，得出成功率为1.2%，走人。", scores: { logic: -3, focus: -2 } },
      { text: "非抓到一个不可！一抓就是一小时。", scores: { focus: +2, align: +1 } },
      { text: "抓两次没出就算了，享受一下过程。", scores: { logic: +1, filter: -1 } },
      { text: "给旁边正在抓不出来的小朋友一通指导。", scores: { signal: +2 } }
    ]
  },
  {
    id: 22,
    text: "如果你面前有一个按钮，按下去可以知道明天的彩票号码，但代价是你今后失去撒谎的能力。",
    options: [
      { text: "这不符合热力学定律，一定是个恶作剧诈骗。", scores: { logic: -3, filter: -1 } },
      { text: "按！老子本来就是喷神，不说假话又能发财！", scores: { filter: +3, align: +3 } },
      { text: "好诱惑啊，但我怕伤害我关心的人，拒绝！", scores: { logic: +3, filter: -2 } },
      { text: "纠结半天，写个长长的小红书求大家支招。", scores: { signal: +3, focus: +1 } }
    ]
  },
  {
    id: 23,
    text: "看到一句网络流行语「尊嘟假嘟」，你的内心戏是：",
    options: [
      { text: "其实就是「真的假的」，只是语言学上的萌化异变。", scores: { focus: -2, logic: -2 } },
      { text: "立刻学会并在每一个群聊里刷屏。", scores: { signal: +2, focus: +2 } },
      { text: "「弱智吧？能不能好好说人话。」", scores: { filter: +3, align: +2 } },
      { text: "表面迎合跟着发表情包，试图融入集体。", scores: { filter: -2, align: -1 } }
    ]
  },
  {
    id: 24,
    text: "电脑蓝屏死机了，你还没有保存这 2 小时的文档。",
    options: [
      { text: "冷静地强制重启，熟练找恢复路径或内存碎片。", scores: { logic: -3, focus: -2 } },
      { text: "一顿砸键盘大骂微软/苹果。", scores: { filter: +2, align: +2 } },
      { text: "心态崩了，坐在椅子上发呆半小时怀疑人生。", scores: { logic: +2 } },
      { text: "发个朋友圈配电脑遗容图：「家人们，又重头再来了。」", scores: { signal: +3 } }
    ]
  },
  {
    id: 25,
    text: "在一个荒岛上，你必须选一个物品。你会选：",
    options: [
      { text: "一部装满生存百科离线文档和急救常识的 Kindle。", scores: { focus: -3, logic: -2 } },
      { text: "一把极其锋利、什么都能砍的特种防身刀。", scores: { align: +2, filter: +1 } },
      { text: "一个永远有满格信号但只能发推特的手机。", scores: { signal: +3, focus: +2 } },
      { text: "毛绒大熊娃娃，提供极致的情绪陪伴价值。", scores: { logic: +3, filter: -1 } }
    ]
  }
];
