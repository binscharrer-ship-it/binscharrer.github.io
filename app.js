(() => {
  "use strict";

  const ENERGY_DIMENSIONS = [
    { key: "stability", label: "稳定", color: "#4d8d78" },
    { key: "clarity", label: "清晰", color: "#5a8eb5" },
    { key: "courage", label: "勇气", color: "#ca6a62" },
    { key: "softness", label: "柔软", color: "#c67891" },
    { key: "intuition", label: "直觉", color: "#8176a9" },
    { key: "action", label: "行动", color: "#c79a3a" },
  ];

  const STORE_DATA = window.CRYSTAL_STORE_DATA || { stores: [], products: [] };
  const SHOP_LINKS = STORE_DATA.stores.map((store) => ({
    ...store,
    name: store.name,
    url: store.url,
  }));

  const BASE_CRYSTALS = [
    {
      id: "amethyst",
      name: "紫水晶",
      en: "Amethyst",
      color: "#8b6fb2",
      dark: "#543b75",
      light: "#d9c9ee",
      element: "水",
      tags: ["静心", "边界", "直觉"],
      meaning: "守住内心边界，把外界的噪音调低，让自己重新听见真实需要。",
      emotion: "安宁、清明与自我边界",
      usage: "睡前握住紫水晶三分钟，只关注一呼一吸，并在心里重复：“今天只处理今天的事。”",
      energies: { stability: 64, clarity: 70, courage: 44, softness: 78, intuition: 92, action: 38 },
    },
    {
      id: "rose",
      name: "粉晶",
      en: "Rose Quartz",
      color: "#c97e8d",
      dark: "#86505f",
      light: "#f0cad2",
      element: "木",
      tags: ["温柔", "关系", "接纳"],
      meaning: "提醒你先对自己温和，再把柔软留给真正值得的关系。",
      emotion: "被爱、自我接纳与情感流动",
      usage: "把粉晶放在掌心，回想一件你曾责怪自己的小事，用对朋友说话的语气重新安慰自己。",
      energies: { stability: 58, clarity: 48, courage: 46, softness: 94, intuition: 74, action: 40 },
    },
    {
      id: "citrine",
      name: "黄水晶",
      en: "Citrine",
      color: "#dfad45",
      dark: "#916b23",
      light: "#f6dda0",
      element: "火",
      tags: ["喜悦", "自信", "行动"],
      meaning: "把注意力从欠缺移向已有资源，为下一步行动点亮一小块地方。",
      emotion: "自信、丰盛感与轻快行动",
      usage: "清晨把黄水晶放在今日待办旁边，只写下最容易启动的一步，完成后停顿十秒感受成就感。",
      energies: { stability: 56, clarity: 72, courage: 84, softness: 48, intuition: 54, action: 93 },
    },
    {
      id: "aventurine",
      name: "绿东陵",
      en: "Green Aventurine",
      color: "#59a47b",
      dark: "#327056",
      light: "#b8e1c8",
      element: "木",
      tags: ["机会", "生长", "松弛"],
      meaning: "让紧绷的期待松开一点，新的机会往往出现在不那么用力的时候。",
      emotion: "成长、机会感与从容",
      usage: "出门前将绿东陵握在手里，想一件今天值得期待的小事，把目标缩小到可完成的规模。",
      energies: { stability: 78, clarity: 62, courage: 68, softness: 70, intuition: 56, action: 74 },
    },
    {
      id: "clear",
      name: "白水晶",
      en: "Clear Quartz",
      color: "#d8e7e8",
      dark: "#8baeb2",
      light: "#ffffff",
      element: "金",
      tags: ["清明", "聚焦", "重置"],
      meaning: "像擦亮一面镜子，帮助你看清事实、情绪与想象之间的差别。",
      emotion: "清晰、聚焦与重新开始",
      usage: "用白水晶作为三分钟专注计时器：开始前写下一个问题，结束后只记录事实，不急着评价。",
      energies: { stability: 62, clarity: 95, courage: 60, softness: 42, intuition: 70, action: 72 },
    },
    {
      id: "obsidian",
      name: "黑曜石",
      en: "Black Obsidian",
      color: "#32383c",
      dark: "#14191c",
      light: "#899398",
      element: "水",
      tags: ["防护", "边界", "断舍"],
      meaning: "把不属于你的情绪和责任留在门外，为真正重要的事情保留力量。",
      emotion: "边界、保护与自我立场",
      usage: "结束一天后把黑曜石放在门口或桌边，写下今天最想结束的一件事，并决定不再反复回放。",
      energies: { stability: 78, clarity: 66, courage: 82, softness: 34, intuition: 56, action: 72 },
    },
    {
      id: "smoky",
      name: "茶晶",
      en: "Smoky Quartz",
      color: "#75675f",
      dark: "#453b38",
      light: "#c6b7ad",
      element: "土",
      tags: ["落地", "稳定", "消化"],
      meaning: "帮助情绪慢慢沉淀，把模糊的压力变成可以处理的一件件小事。",
      emotion: "稳定、落地与压力消化",
      usage: "脚踩地面，把茶晶放在腿上，依次说出让你不安的三件事，再为每件事标记“能处理 / 暂时搁置”。",
      energies: { stability: 94, clarity: 66, courage: 64, softness: 52, intuition: 48, action: 62 },
    },
    {
      id: "tiger",
      name: "黄虎眼石",
      en: "Tiger's Eye",
      color: "#b97738",
      dark: "#70471c",
      light: "#e5bd75",
      element: "土",
      tags: ["意志", "执行", "底气"],
      meaning: "在犹豫和行动之间加一道桥，让底气来自已经完成的每一步。",
      emotion: "意志、执行与沉着勇气",
      usage: "面对需要推进的任务时，把虎眼石放在手边，先做五分钟，并告诉自己：“只负责开场，不负责一次做完。”",
      energies: { stability: 84, clarity: 70, courage: 92, softness: 38, intuition: 46, action: 96 },
    },
    {
      id: "lapis",
      name: "青金石",
      en: "Lapis Lazuli",
      color: "#315f9b",
      dark: "#193b68",
      light: "#8db5df",
      element: "水",
      tags: ["表达", "洞察", "诚实"],
      meaning: "让真正想说的话变得有条理，也让沉默拥有更清晰的位置。",
      emotion: "表达、洞察与内在诚实",
      usage: "说话前暂停一次呼吸，用青金石做提醒，把想表达的内容压成一句不超过二十字的话。",
      energies: { stability: 58, clarity: 90, courage: 72, softness: 44, intuition: 80, action: 68 },
    },
    {
      id: "sodalite",
      name: "方钠石",
      en: "Sodalite",
      color: "#536fa6",
      dark: "#2e466f",
      light: "#a9bae0",
      element: "金",
      tags: ["逻辑", "冷静", "判断"],
      meaning: "在情绪很满的时候，为理性腾出一个可呼吸的小空间。",
      emotion: "冷静、判断与秩序感",
      usage: "遇到复杂决定时，把方钠石放在纸边，分别写下事实、感受、假设，再做下一判断。",
      energies: { stability: 72, clarity: 92, courage: 52, softness: 46, intuition: 54, action: 66 },
    },
    {
      id: "moonstone",
      name: "月光石",
      en: "Moonstone",
      color: "#bdcbd5",
      dark: "#7d91a0",
      light: "#f4f7fa",
      element: "水",
      tags: ["直觉", "节律", "安抚"],
      meaning: "接受情绪有自己的潮汐，不必在每一次起伏里强迫自己立刻振作。",
      emotion: "直觉、节律与柔软安放",
      usage: "夜晚调暗灯光，把月光石放在床边，回想今天一个微小但真实的感受，不急着给它结论。",
      energies: { stability: 60, clarity: 54, courage: 42, softness: 88, intuition: 95, action: 34 },
    },
    {
      id: "aquamarine",
      name: "海蓝宝",
      en: "Aquamarine",
      color: "#69bec1",
      dark: "#317d82",
      light: "#c0ebea",
      element: "水",
      tags: ["沟通", "松弛", "勇气"],
      meaning: "让表达更流畅，也帮助你在紧张场面里保留一点从容。",
      emotion: "沟通、平静与温柔勇气",
      usage: "在重要对话前，将海蓝宝放在喉部附近做三次缓慢呼吸，然后只准备开场第一句话。",
      energies: { stability: 62, clarity: 76, courage: 74, softness: 76, intuition: 66, action: 62 },
    },
    {
      id: "garnet",
      name: "石榴石",
      en: "Garnet",
      color: "#8e3348",
      dark: "#571b2b",
      light: "#d4778a",
      element: "火",
      tags: ["活力", "热情", "坚持"],
      meaning: "重新连接生命力与热情，让坚持来自渴望，而不是逼迫。",
      emotion: "活力、热情与持续力",
      usage: "身体疲惫但任务仍需推进时，握一握石榴石，只做一件能恢复能量的小事，再决定是否继续。",
      energies: { stability: 72, clarity: 58, courage: 90, softness: 50, intuition: 42, action: 88 },
    },
    {
      id: "amazonite",
      name: "天河石",
      en: "Amazonite",
      color: "#62b29f",
      dark: "#347565",
      light: "#b8e3d9",
      element: "木",
      tags: ["真诚", "界线", "舒缓"],
      meaning: "鼓励真诚表达，也提醒你不必为了维持和平而持续委屈自己。",
      emotion: "真诚、界线与情绪舒缓",
      usage: "当你想答应一个并不愿意的请求时，先触摸天河石，用一句清楚而礼貌的话为自己推迟决定。",
      energies: { stability: 68, clarity: 74, courage: 68, softness: 74, intuition: 60, action: 54 },
    },
    {
      id: "rhodonite",
      name: "蔷薇辉石",
      en: "Rhodonite",
      color: "#bd6c83",
      dark: "#794052",
      light: "#eab7c6",
      element: "火",
      tags: ["宽恕", "修复", "自爱"],
      meaning: "为受伤后的重新连接留出可能，也允许自己先完成修复，再决定是否靠近。",
      emotion: "情感修复、宽恕与自爱",
      usage: "写下最近一次让你难受的互动，不评判谁对谁错，只补充一句：“我真正需要的是……”",
      energies: { stability: 60, clarity: 52, courage: 66, softness: 90, intuition: 72, action: 46 },
    },
    {
      id: "labradorite",
      name: "拉长石",
      en: "Labradorite",
      color: "#52677e",
      dark: "#26394e",
      light: "#9db1c2",
      element: "水",
      tags: ["直觉", "防护", "变化"],
      meaning: "在变动和不确定中保存直觉，让未知不再只意味着危险。",
      emotion: "直觉、防护与适应变化",
      usage: "面对变化时，把拉长石放在面前，写下最担心的结果与仍然可控的一步。",
      energies: { stability: 56, clarity: 62, courage: 76, softness: 44, intuition: 94, action: 60 },
    },
    {
      id: "sunstone",
      name: "太阳石",
      en: "Sunstone",
      color: "#d8783f",
      dark: "#8e431f",
      light: "#f3bb82",
      element: "火",
      tags: ["活力", "乐观", "感染力"],
      meaning: "把被消耗的生气重新带回身体，让存在本身先亮起来。",
      emotion: "活力、乐观与自我展现",
      usage: "在低落时把太阳石放到自然光下，做十次舒展，随后记录一个今天仍然让你满意的瞬间。",
      energies: { stability: 58, clarity: 60, courage: 86, softness: 48, intuition: 50, action: 90 },
    },
    {
      id: "howlite",
      name: "白纹石",
      en: "Howlite",
      color: "#dce1dc",
      dark: "#929d96",
      light: "#ffffff",
      element: "金",
      tags: ["安眠", "减速", "安静"],
      meaning: "让高频运转的念头慢下来，为休息和恢复留出真正的空位。",
      emotion: "安静、放松与睡前安定",
      usage: "睡前把白纹石放在床头，进行四轮“吸气四拍、呼气六拍”，不要求自己马上入睡。",
      energies: { stability: 86, clarity: 54, courage: 40, softness: 82, intuition: 56, action: 30 },
    },
  ];

  const EXTRA_CRYSTALS = [
    {
      id: "red-flower",
      name: "红胶花水晶",
      en: "Red Flower Quartz",
      color: "#a95d68",
      dark: "#6c313d",
      light: "#e5aab3",
      element: "火",
      tags: ["热情", "修复", "包容"],
      meaning: "让被压住的情绪重新流动，在温柔里找回表达与靠近的勇气。",
      emotion: "情感修复、热情与包容",
      usage: "写出最近一件让你心里发紧的事，再补上一句“我希望自己被怎样对待”。",
      energies: { stability: 62, clarity: 60, courage: 54, softness: 86, intuition: 76, action: 48 },
    },
    {
      id: "yellow-flower",
      name: "黄胶花水晶",
      en: "Golden Flower Quartz",
      color: "#d1a449",
      dark: "#8b6624",
      light: "#f0d18a",
      element: "火",
      tags: ["希望", "自信", "顺流"],
      meaning: "把注意力带回仍可行动的地方，让信心从一次次小进展中重新长出。",
      emotion: "希望、自信与顺流感",
      usage: "为今天设定一个十分钟可完成的小目标，完成后停下来感受一次“我做到了”。",
      energies: { stability: 66, clarity: 78, courage: 64, softness: 58, intuition: 56, action: 80 },
    },
    {
      id: "red-tiger",
      name: "红虎眼石",
      en: "Red Tiger's Eye",
      color: "#8f3d35",
      dark: "#59231f",
      light: "#d58a72",
      element: "火",
      tags: ["胆识", "突破", "生命力"],
      meaning: "为停滞的场面注入胆识，适合面对需要果断推进或结束的事情。",
      emotion: "胆识、突破与生命力",
      usage: "把最拖延的一件事写到纸上，只执行其中最小且不可再拆的一步。",
      energies: { stability: 82, clarity: 62, courage: 94, softness: 38, intuition: 46, action: 90 },
    },
    {
      id: "strawberry",
      name: "草莓晶",
      en: "Strawberry Quartz",
      color: "#d45f84",
      dark: "#8a3452",
      light: "#f0aec2",
      element: "火",
      tags: ["吸引", "浪漫", "好感"],
      meaning: "唤醒感受爱与吸引美好的能力，也提醒你先珍惜自己的独特光泽。",
      emotion: "好感、浪漫与自我吸引",
      usage: "写下三件别人曾经欣赏你的真实品质，今天至少亲手发挥其中一项。",
      energies: { stability: 54, clarity: 52, courage: 64, softness: 90, intuition: 74, action: 56 },
    },
    {
      id: "green-phantom",
      name: "绿幽灵",
      en: "Green Phantom Quartz",
      color: "#4f8f69",
      dark: "#28543d",
      light: "#a8d0b3",
      element: "木",
      tags: ["事业", "积累", "增长"],
      meaning: "把过去留下的经验变成正在生长的根基，适合长期目标与事业积累。",
      emotion: "成长、积累与事业专注",
      usage: "回顾一个已经积累很久但尚未完成的目标，写下它今年最值得推进的一步。",
      energies: { stability: 82, clarity: 72, courage: 68, softness: 58, intuition: 78, action: 76 },
    },
    {
      id: "red-agate",
      name: "红玛瑙",
      en: "Red Agate",
      color: "#b64a43",
      dark: "#71302c",
      light: "#e59689",
      element: "火",
      tags: ["底气", "根基", "勇气"],
      meaning: "稳定身体里的安全感，为需要落地的决定提供一份踏实底气。",
      emotion: "安全感、底气与行动勇气",
      usage: "双脚踩稳地面，做十次缓慢呼吸，再写下继续或停止这件事的真正理由。",
      energies: { stability: 88, clarity: 50, courage: 80, softness: 42, intuition: 42, action: 78 },
    },
    {
      id: "blue-lace",
      name: "蓝纹玛瑙",
      en: "Blue Lace Agate",
      color: "#8ebcd0",
      dark: "#4e7d92",
      light: "#d6edf4",
      element: "水",
      tags: ["沟通", "平静", "舒缓"],
      meaning: "让紧绷的表达慢下来，为重要的话找到温和、清楚又不伤人的入口。",
      emotion: "沟通、平静与情绪舒缓",
      usage: "把想说的话删改成一句事实和一句需求，等呼吸平稳后再开口。",
      energies: { stability: 72, clarity: 78, courage: 42, softness: 90, intuition: 54, action: 36 },
    },
    {
      id: "white-agate",
      name: "白玛瑙",
      en: "White Agate",
      color: "#dfe6e1",
      dark: "#98a39f",
      light: "#ffffff",
      element: "金",
      tags: ["净化", "安定", "重启"],
      meaning: "为混乱的思绪做一次清空，把注意力重新带回最简单、最必要的事情。",
      emotion: "安定、净化与重新开始",
      usage: "关闭一个不必要的通知，清理桌面上三件无用物品，再开始今天最重要的一件事。",
      energies: { stability: 90, clarity: 60, courage: 44, softness: 76, intuition: 50, action: 42 },
    },
    {
      id: "black-agate",
      name: "黑玛瑙",
      en: "Black Agate",
      color: "#373d42",
      dark: "#14191c",
      light: "#818a90",
      element: "水",
      tags: ["边界", "坚定", "保护"],
      meaning: "帮助收回分散的注意力，让边界、立场和真正的优先事项变得坚定。",
      emotion: "边界、坚定与自我保护",
      usage: "写下今天最想拒绝的一件事，用一句简短的话练习拒绝，不需要解释过多。",
      energies: { stability: 92, clarity: 62, courage: 80, softness: 34, intuition: 46, action: 74 },
    },
    {
      id: "prehnite",
      name: "葡萄石",
      en: "Prehnite",
      color: "#91b86a",
      dark: "#577840",
      light: "#d0e2b8",
      element: "木",
      tags: ["预判", "安心", "疗愈"],
      meaning: "在行动前收集足够信息，也用更柔和的方式照料疲惫的身体与心。",
      emotion: "安心、预判与温和疗愈",
      usage: "做决定前只补充三条真正需要的信息，同时取消一项今天不必要的任务。",
      energies: { stability: 74, clarity: 66, courage: 52, softness: 80, intuition: 86, action: 56 },
    },
    {
      id: "fluorite",
      name: "萤石",
      en: "Fluorite",
      color: "#7377b0",
      dark: "#414575",
      light: "#b9bde4",
      element: "金",
      tags: ["专注", "整理", "逻辑"],
      meaning: "把散乱的念头排出顺序，适合学习、分析和需要深度专注的时刻。",
      emotion: "专注、整理与思维清晰",
      usage: "把眼前任务拆成“已知道、待确认、下一步”三栏，只处理下一栏。",
      energies: { stability: 50, clarity: 94, courage: 48, softness: 56, intuition: 82, action: 60 },
    },
    {
      id: "black-tourmaline",
      name: "黑碧玺",
      en: "Black Tourmaline",
      color: "#242a2d",
      dark: "#0c1012",
      light: "#697579",
      element: "土",
      tags: ["防护", "落地", "清理"],
      meaning: "像一道安静的保护线，帮助你区分自己的责任、情绪与他人的投射。",
      emotion: "防护、落地与能量清理",
      usage: "把不属于你的三条担忧写下来并划掉，只保留今天真正需要你负责的一件事。",
      energies: { stability: 90, clarity: 66, courage: 86, softness: 30, intuition: 52, action: 80 },
    },
    {
      id: "peridot",
      name: "橄榄石",
      en: "Peridot",
      color: "#99af46",
      dark: "#617128",
      light: "#d5df9a",
      element: "木",
      tags: ["新生", "轻盈", "释怀"],
      meaning: "帮助放下旧的负担，把注意力交给更新鲜、更富有生命力的方向。",
      emotion: "新生、轻盈与释怀",
      usage: "整理一件已经结束却仍占用注意力的事，明确告诉自己“这一页已经翻过”。",
      energies: { stability: 62, clarity: 70, courage: 74, softness: 56, intuition: 52, action: 82 },
    },
    {
      id: "rhodochrosite",
      name: "红纹石",
      en: "Rhodochrosite",
      color: "#cf7785",
      dark: "#8c4250",
      light: "#efb9c2",
      element: "火",
      tags: ["自爱", "心轮", "修复"],
      meaning: "把过度向外付出的注意力收回来，先照顾自己的感受与真实需要。",
      emotion: "自爱、情感修复与温柔力量",
      usage: "今天拒绝一次超出精力的付出，把省下的时间用于一件真正让自己舒服的事。",
      energies: { stability: 60, clarity: 48, courage: 58, softness: 94, intuition: 72, action: 44 },
    },
    {
      id: "charoite",
      name: "紫龙晶",
      en: "Charoite",
      color: "#78678f",
      dark: "#483d5c",
      light: "#c0afd7",
      element: "水",
      tags: ["洞察", "转化", "直觉"],
      meaning: "在复杂情绪里辨认真正的信号，帮助旧经验转化为新的理解。",
      emotion: "洞察、转化与深层直觉",
      usage: "回忆一个反复出现的情绪模式，用一个更成熟的视角写下新的解释。",
      energies: { stability: 58, clarity: 72, courage: 58, softness: 74, intuition: 90, action: 52 },
    },
    {
      id: "morganite",
      name: "摩根石",
      en: "Morganite",
      color: "#e0a7ae",
      dark: "#a35f6a",
      light: "#f6d6da",
      element: "木",
      tags: ["温柔", "爱意", "接纳"],
      meaning: "用不牺牲自己的方式表达爱，也在关系里允许更多轻松与接纳。",
      emotion: "温柔、爱意与被接纳感",
      usage: "对一个重要的人说一句真实感谢，同时为自己保留一项不被打扰的时间。",
      energies: { stability: 64, clarity: 58, courage: 50, softness: 95, intuition: 70, action: 42 },
    },
    {
      id: "kyanite",
      name: "蓝晶石",
      en: "Kyanite",
      color: "#6f95b8",
      dark: "#3f668a",
      light: "#b8d2e7",
      element: "水",
      tags: ["表达", "对齐", "冷静"],
      meaning: "让想法、语言与行动重新对齐，减少因为勉强和含糊造成的消耗。",
      emotion: "表达、对齐与冷静判断",
      usage: "把“我想要、我需要、我愿意做”分别写一句，检查它们是否彼此一致。",
      energies: { stability: 60, clarity: 84, courage: 70, softness: 50, intuition: 78, action: 68 },
    },
    {
      id: "iolite",
      name: "堇青石",
      en: "Iolite",
      color: "#5c6482",
      dark: "#33394f",
      light: "#a7afca",
      element: "水",
      tags: ["方向", "直觉", "自律"],
      meaning: "在分心与犹豫中重新辨认方向，让直觉和长期目标一起参与决定。",
      emotion: "方向感、直觉与自律",
      usage: "先写下三个月后仍重要的目标，再删除今天不服务于它的一个干扰。",
      energies: { stability: 56, clarity: 76, courage: 58, softness: 52, intuition: 92, action: 54 },
    },
    {
      id: "kunzite",
      name: "紫锂辉",
      en: "Kunzite",
      color: "#c39cc7",
      dark: "#80588b",
      light: "#edcfee",
      element: "水",
      tags: ["温柔", "梦境", "接纳"],
      meaning: "让过强的自我要求暂时松开，为柔软、感受和休息留出空间。",
      emotion: "温柔、梦境与无条件接纳",
      usage: "睡前不安排新任务，只听一首喜欢的歌，让身体先于头脑进入休息。",
      energies: { stability: 50, clarity: 58, courage: 44, softness: 94, intuition: 88, action: 34 },
    },
  ];

  const MARKET_CATALOG = {
    white: {
      label: "白色系",
      names: [
        "白水晶", "白幽灵", "白兔毛", "喜马拉雅白", "白阿塞",
        "白月光", "白萤石", "白玉髓", "白珍珠", "白蝶贝",
        "欧泊", "白翡翠", "和田白玉", "白松石", "白珊瑚",
        "黑银钛", "银发晶",
      ],
    },
    black: {
      label: "黑色系",
      names: [
        "黑水晶", "黑碧玺", "黑玛瑙", "黑骨干", "金运石",
        "黑曜石", "彩虹黑曜", "金曜石", "银曜石", "冰种黑曜",
        "黑透辉石", "黑龙晶", "黑极光", "黑草莓", "黑月光",
        "地狱海蓝", "黑银钛", "黑发晶", "毒液超七", "黑烟超七",
        "黑幽灵", "黑金阿塞", "茶晶", "黑金超七", "黑金骨干",
        "黑闪灵", "灰月光",
      ],
    },
    yellow: {
      label: "黄色系",
      names: [
        "黄碧玺", "黄萤石", "利比亚陨石", "柠檬黄晶", "金葡萄",
        "黄水晶", "黄阿塞", "橙黄水晶", "黄塔晶", "黄托帕",
        "黄兔毛", "金发晶", "钛晶", "铜发晶", "黄幽灵",
        "黄玛瑙", "黄胶花", "蜜蜡", "黄龙玉", "黄方解石",
        "橙月光", "太阳石", "红东陵玉", "橙红石榴", "黄虎眼",
      ],
    },
    green: {
      label: "绿色系",
      names: [
        "绿幽灵", "绿兔毛", "绿发晶", "绿草莓", "绿萤石",
        "绿水晶", "葡萄石", "绿碧玺", "绿玉髓", "东陵玉",
        "绿方解", "孔雀石", "绿松石", "绿虎眼", "绿锂云母",
        "透辉石", "祖母绿", "翠榴石", "翡翠", "绿龙晶",
        "橄榄石", "沙弗莱", "金绿石", "捷克陨石", "岫玉",
      ],
    },
    red: {
      label: "红粉色系",
      names: [
        "冰粉晶", "樱花玛瑙", "粉白幽", "粉幽灵", "粉月光",
        "莫粉", "粉欧泊", "星光粉", "马粉", "粉玉髓",
        "粉烟超七", "粉兔毛", "草莓晶", "红纹石", "蔷薇石",
        "红超七", "红发晶", "红兔毛", "红胶花", "红锂云母",
        "石榴石", "红碧玺", "金草莓", "金太阳", "红幽灵",
        "红玉髓", "南红玛瑙", "朱砂", "红玛瑙", "红虎眼",
      ],
    },
    purple: {
      label: "紫色系",
      names: [
        "玻利维亚紫", "巴西紫", "乌拉圭紫", "薰衣草紫", "梦幻紫",
        "紫玉髓", "紫玉晶", "紫锂辉", "紫萤石", "紫牙乌石榴",
        "紫阿塞", "紫发晶", "紫幽灵", "紫黄晶", "紫锂云母",
        "紫翡翠", "紫方钠", "紫月光", "紫龙晶", "俱舒来",
        "紫粉超七", "紫超七",
      ],
    },
    blue: {
      label: "蓝色系",
      names: [
        "蓝绿晶", "蓝萤石", "蓝碧玺", "天河石", "绿松石",
        "蓝发晶", "蓝玛瑙", "蓝兔毛", "蓝托帕", "海蓝宝",
        "蓝针", "蓝月光", "蓝纹玛瑙", "天使石", "蓝晶石",
        "蓝方解石", "蓝东陵玉", "异极矿", "蓝磷辉", "海纹石",
        "苏打石", "蓝虎眼", "堇青石", "坦桑石", "蓝纹方钠",
        "蓝砂石", "青金石", "深蓝月光", "彼得石", "蓝铜矿",
      ],
    },
  };

  const MARKET_PROFILES = {
    white: {
      element: "金",
      tags: ["清明", "净化", "安定"],
      meaning: "帮助整理杂念、恢复透明度，让真正重要的事重新变得清楚。",
      usage: "清理一个不必要的干扰，再只保留今天真正重要的一件事。",
      energies: { stability: 74, clarity: 88, courage: 46, softness: 72, intuition: 62, action: 44 },
      palettes: [
        ["#85969b", "#d9e5e7", "#ffffff"],
        ["#9d9c92", "#e8e4d9", "#ffffff"],
        ["#7e8d91", "#c8d7da", "#f8ffff"],
        ["#a68e87", "#e8d7d1", "#fffaf8"],
      ],
    },
    black: {
      element: "水",
      tags: ["边界", "保护", "坚定"],
      meaning: "像一道安静的保护线，帮助区分自己的责任、情绪与他人的投射。",
      usage: "写下今天最想停止承担的一件事，并给出清楚、简短的边界。",
      energies: { stability: 92, clarity: 64, courage: 82, softness: 32, intuition: 58, action: 76 },
      palettes: [
        ["#07090a", "#252b2e", "#9ba4a8"],
        ["#101518", "#3a3f44", "#b6b7b5"],
        ["#251e1a", "#6b594b", "#d8c7ae"],
        ["#141326", "#46445f", "#b9b6d1"],
      ],
    },
    yellow: {
      element: "火",
      tags: ["自信", "行动", "丰盛"],
      meaning: "把注意力带回仍可行动的地方，让信心从一次次小进展中重新长出。",
      usage: "为一个拖延目标只做十分钟，完成后记录一次真实进展。",
      energies: { stability: 62, clarity: 74, courage: 84, softness: 48, intuition: 54, action: 92 },
      palettes: [
        ["#7a5016", "#d7a53f", "#ffe5a4"],
        ["#765116", "#c48a2d", "#ffd889"],
        ["#8a3f14", "#dc7b32", "#ffc27d"],
        ["#826612", "#d2c150", "#fff2a4"],
      ],
    },
    green: {
      element: "木",
      tags: ["成长", "平衡", "舒展"],
      meaning: "为长期成长补充稳定的生命力，让改变以可持续的速度发生。",
      usage: "回看一个正在成长的目标，只推进最需要耐心的一步。",
      energies: { stability: 78, clarity: 68, courage: 68, softness: 72, intuition: 66, action: 74 },
      palettes: [
        ["#28533b", "#58a078", "#bce0c5"],
        ["#284e32", "#6ba25d", "#d2e9b7"],
        ["#1d5551", "#4ba39b", "#b9e7df"],
        ["#5f611e", "#aeb545", "#eef2a7"],
      ],
    },
    red: {
      element: "火",
      tags: ["温柔", "情感", "勇气"],
      meaning: "让感受重新流动，在照顾自己的同时保留表达与靠近的勇气。",
      usage: "写下今天一个真实感受，并补上一句你真正需要什么。",
      energies: { stability: 60, clarity: 54, courage: 72, softness: 90, intuition: 70, action: 60 },
      palettes: [
        ["#763449", "#cf7f94", "#f7c8d3"],
        ["#78252a", "#c84a4e", "#f3a2a0"],
        ["#6d2332", "#ad3452", "#eb8ca8"],
        ["#7d351c", "#d26734", "#f7b183"],
      ],
    },
    purple: {
      element: "水",
      tags: ["直觉", "洞察", "转化"],
      meaning: "在复杂情绪里辨认真正的信号，让旧经验转化为新的理解。",
      usage: "把一个反复出现的情绪模式写成一句新的解释，不急着判断对错。",
      energies: { stability: 58, clarity: 74, courage: 56, softness: 74, intuition: 92, action: 52 },
      palettes: [
        ["#3e245f", "#865fb2", "#e1c8fb"],
        ["#4a2868", "#9d73c5", "#eddcff"],
        ["#31294f", "#665c91", "#c7c0e9"],
        ["#56234b", "#a95398", "#efb6df"],
      ],
    },
    blue: {
      element: "水",
      tags: ["沟通", "冷静", "清晰"],
      meaning: "让表达更流畅，也为紧张的情绪腾出更清楚的思考空间。",
      usage: "把想说的话整理成一句事实和一句需求，等呼吸平稳后再开口。",
      energies: { stability: 68, clarity: 82, courage: 56, softness: 70, intuition: 66, action: 58 },
      palettes: [
        ["#234e79", "#5c96c6", "#c1ddf3"],
        ["#184c73", "#3b8fc2", "#a8dff0"],
        ["#283257", "#6672a5", "#c4c9eb"],
        ["#17536b", "#4ca8b8", "#bfe9ee"],
      ],
    },
  };

  const MARKET_COLOR_OVERRIDES = [
    { pattern: /黑|墨|毒液|黑烟|地狱|深蓝|苏打/, palette: ["#080b0d", "#32383d", "#a8b1b5"] },
    { pattern: /银|灰月光/, palette: ["#50575b", "#aeb6b8", "#f2f5f5"] },
    { pattern: /粉|樱|莫粉|蔷薇|草莓|胶花/, palette: ["#77314b", "#d26f92", "#f8bed2"] },
    { pattern: /紫|薰衣草|巴西|乌拉圭|梦幻|俱舒/, palette: ["#40245f", "#8b63b5", "#e5cdf8"] },
    { pattern: /蓝|海|坦桑|托帕|异极|蓝铜|天使/, palette: ["#204f7a", "#5c9dca", "#c4e2f4"] },
    { pattern: /绿|翠|橄榄|葡萄|沙弗莱|捷克|岫玉|孔雀/, palette: ["#24553b", "#59a475", "#c1e2c8"] },
    { pattern: /黄|金|蜜蜡|柠檬|太阳|钛|铜发|龙玉/, palette: ["#775114", "#d5a23f", "#ffe3a1"] },
    { pattern: /红|朱砂|石榴|太阳石/, palette: ["#70242b", "#c34c52", "#f0a09d"] },
    { pattern: /白|冰|月光|珍珠|贝|欧泊/, palette: ["#829196", "#d9e5e6", "#ffffff"] },
  ];

  function marketPalette(name, category, index) {
    const override = MARKET_COLOR_OVERRIDES.find((item) => item.pattern.test(name));
    if (override) return override.palette;
    const palettes = MARKET_PROFILES[category].palettes;
    return palettes[index % palettes.length];
  }

  function marketBeadStyle(name, category) {
    if (/发晶|兔毛|超七|幽灵|草莓|阿塞|胶花|针/.test(name)) return "matrix";
    if (/月光|虎眼|曜石|极光|闪灵/.test(name)) return "cat-eye";
    if (/玛瑙|方解|松石|孔雀|纹|龙晶/.test(name)) return "banded";
    if (/玉|玉髓|翡翠|岫玉|珊瑚|珍珠|贝/.test(name)) return "cloudy";
    if (/白水晶|冰|净体|托帕|海蓝宝|碧玺/.test(name)) return "clear";
    return "crystal";
  }

  function createMarketCrystals() {
    const existingNames = new Set([...BASE_CRYSTALS, ...EXTRA_CRYSTALS].map((crystal) => crystal.name));
    const seen = new Set();
    return Object.entries(MARKET_CATALOG).flatMap(([category, catalog]) =>
      catalog.names.flatMap((name, index) => {
        if (existingNames.has(name) || seen.has(name)) return [];
        seen.add(name);
        const profile = MARKET_PROFILES[category];
        const [dark, color, light] = marketPalette(name, category, index);
        const energy = { ...profile.energies };
        if (/发晶|超七|钛晶|铜发/.test(name)) {
          energy.clarity += 6;
          energy.courage += 8;
          energy.action += 6;
        }
        if (/月光|幽灵|欧泊|极光/.test(name)) energy.intuition += 7;
        if (/玛瑙|玉髓|玉|翡翠|珍珠|贝/.test(name)) energy.stability += 6;
        if (/太阳|金|黄/.test(name)) energy.action += 6;
        if (/粉|红纹|蔷薇|胶花|珊瑚/.test(name)) energy.softness += 6;
        ENERGY_DIMENSIONS.forEach((dimension) => {
          energy[dimension.key] = Math.max(28, Math.min(99, energy[dimension.key]));
        });
        return [{
          id: `market-${category}-${index + 1}`,
          name,
          en: `${catalog.label}成品珠`,
          color,
          dark,
          light,
          element: profile.element,
          tags: profile.tags,
          meaning: `${name}以${profile.tags.join("、")}为主要象征。${profile.meaning}`,
          emotion: `${profile.tags.join("、")}与日常情绪陪伴`,
          usage: profile.usage,
          beadStyle: marketBeadStyle(name, category),
          energies: energy,
          catalogGroup: catalog.label,
        }];
      }),
    );
  }

  // Append to preserve existing saved market IDs.
  MARKET_CATALOG.purple.names.push("紫祖母晶");
  MARKET_CATALOG.green.names.push("绿祖母晶","和田玉碧玉","和田玉晴水料");
  MARKET_CATALOG.red.names.push("粉祖母晶","锦鲤胶花");
  MARKET_CATALOG.white.names.push("斯里兰卡白月光石");
  const commonNames="红胶花 黄胶花 白幽灵 紫水晶 白水晶 蓝晶石 青金石 草莓晶 粉水晶 紫龙晶 紫祖母晶 绿祖母晶 绿松石 海蓝宝 南红玛瑙 朱砂 喜马拉雅白水晶 斯里兰卡白月光石 和田玉碧玉 和田玉晴水料 粉祖母晶 黄虎眼石 红虎眼石 锦鲤胶花 天河石".split(" ");
  const displayNames={红胶花水晶:"红胶花",黄胶花水晶:"黄胶花",粉晶:"粉水晶",喜马拉雅白:"喜马拉雅白水晶"};
  const material={
    紫祖母晶:"浅紫里带着雾白的层次。用白幽灵过渡到紫龙晶，让深紫只在手腕正面出现。",
    绿祖母晶:"浓绿和浅绿在一颗珠子里交错。两侧各留一颗透明白水晶，能看清深浅变化。",
    粉祖母晶:"浅粉的底色与细碎的明暗面相叠。和柔雾感的粉水晶并排，比较两者的透光感。",
    朱砂:"细细的红色颗粒聚成浓郁的朱红。小颗点缀在深色碧玉间，红绿对比更鲜明。",
    喜马拉雅白水晶:"透亮的底色里散着细白冰纹。选一颗纹路清楚的，穿在两颗海蓝宝之间。",
    斯里兰卡白月光石:"乳白的底色里浮着一层淡蓝光。把它放在蓝晶石和白水晶之间，衔接深蓝与透明。",
    和田玉碧玉:"菠菜绿里有浓淡起伏。用一枚金色花托收住深绿，旁边留一颗晴水料。",
    和田玉晴水料:"浅青绿带着淡淡的水雾感。搭配白月光石，整串会呈现柔和的冷色过渡。",
    锦鲤胶花:"橘红与乳白在透明底色里错落分布。取一颗作中心，两侧依次排红胶花、白水晶。",
    白幽灵:"看透明珠子里一层层叠起的白色轮廓。配紫水晶时，白色层纹会更显眼。",
    绿松石:"蓝绿底色里穿过深色细纹。与青金石相邻，配一枚银色花托提亮。",
    南红玛瑙:"从橘红到柿红，浅色条带勾出深浅。用小颗黄虎眼石呼应暖色。",
  };
  const MARKET_CRYSTALS = createMarketCrystals();
  const CRYSTALS_BASE = [...BASE_CRYSTALS, ...EXTRA_CRYSTALS, ...MARKET_CRYSTALS];
  const BEAD_STYLE_BY_ID = {
    clear: "clear",
    "white-agate": "clear",
    howlite: "clear",
    obsidian: "banded",
    "black-agate": "banded",
    "red-agate": "banded",
    "blue-lace": "banded",
    tiger: "cat-eye",
    "red-tiger": "cat-eye",
    moonstone: "cat-eye",
    sunstone: "cat-eye",
    labradorite: "cat-eye",
    lapis: "matrix",
    sodalite: "matrix",
    "black-tourmaline": "matrix",
    smoky: "matrix",
    garnet: "matrix",
    "green-phantom": "matrix",
    strawberry: "flakes",
    "red-flower": "flakes",
    "yellow-flower": "flakes",
    citrine: "flakes",
    rose: "cloudy",
    rhodonite: "cloudy",
    rhodochrosite: "cloudy",
    charoite: "cloudy",
    morganite: "cloudy",
    kunzite: "cloudy",
    amazonite: "cloudy",
    aventurine: "cloudy",
    prehnite: "cloudy",
    peridot: "cloudy",
    fluorite: "cloudy",
    kyanite: "cloudy",
    iolite: "cloudy",
    amethyst: "crystal",
    aquamarine: "crystal",
  };

  const plates = [
    'amethyst charoite rose citrine clear aventurine obsidian smoky tiger lapis sodalite moonstone aquamarine garnet amazonite rhodonite',
    'labradorite sunstone howlite red-flower yellow-flower red-tiger strawberry green-phantom red-agate blue-lace white-agate black-agate prehnite fluorite black-tourmaline peridot',
    'rhodochrosite morganite kyanite iolite kunzite 薰衣草紫 巴西紫 乌拉圭紫',
    '白幽灵 白兔毛 白珍珠 白蝶贝 欧泊 和田白玉 银发晶 黑水晶 彩虹黑曜 金曜石 银曜石 灰月光 黑发晶 金发晶 铜发晶 蜜蜡',
    '孔雀石 绿松石 翡翠 绿发晶 樱花玛瑙 粉欧泊 粉兔毛 南红玛瑙 紫萤石 紫黄晶 紫锂云母 紫幽灵 海纹石 蓝虎眼 蓝月光 彼得石',
    '紫祖母晶 绿祖母晶 粉祖母晶 朱砂 喜马拉雅白水晶 斯里兰卡白月光石 和田玉碧玉 和田玉晴水料 锦鲤胶花 _a _b 白幽灵 绿松石 南红玛瑙 strawberry kyanite'
  ];
  const cells = new Map();
  plates.forEach((names,i)=>names.split(' ').forEach((name,j)=>cells.set(name,[i+1,j])));
  const aliases = {巴西浅紫:'薰衣草紫',梦幻紫:'乌拉圭紫',净体白水晶:'clear',红胶花:'red-flower',黄胶花:'yellow-flower',红虎眼:'red-tiger',黄虎眼:'tiger',苏打石:'sodalite',东陵玉:'aventurine',红玉髓:'red-agate',冰粉晶:'rose',白月光:'moonstone'};
  const platePath = i => './assets/jade'+i+'.webp';
  const illustratedRows = [
    "红胶花 黄胶花 白幽灵 白水晶",
    "蓝晶石 青金石 草莓晶 粉水晶",
    "紫祖母晶 绿祖母晶 绿松石 海蓝宝",
    "南红玛瑙 朱砂 喜马拉雅白水晶 斯里兰卡白月光石",
    "和田玉碧玉 和田玉晴水料 粉祖母晶 黄虎眼石",
    "红虎眼石 锦鲤胶花 天河石"
  ];
  const samples=new Map();
  illustratedRows.forEach((row,i)=>row.split(" ").forEach((name,j)=>samples.set(name,[i,j])));
  const moreStones = new Map();
  ["白阿塞 白萤石 白玉髓 白翡翠 白松石 白珊瑚 黑银钛 黑骨干 金运石 冰种黑曜 黑透辉石 黑龙晶 黑极光 黑草莓 黑月光 地狱海蓝","毒液超七 黑烟超七 黑幽灵 黑金阿塞 黑金超七 黑金骨干 黑闪灵 黄碧玺 黄萤石 利比亚陨石 柠檬黄晶 金葡萄 黄阿塞 橙黄水晶 黄塔晶 黄托帕","黄兔毛 钛晶 黄幽灵 黄玛瑙 黄龙玉 黄方解石 橙月光 红东陵玉 橙红石榴 绿兔毛 绿草莓 绿萤石 绿水晶 绿碧玺 绿玉髓 绿方解","绿虎眼 绿锂云母 透辉石 祖母绿 翠榴石 绿龙晶 沙弗莱 金绿石 捷克陨石 岫玉 粉白幽 粉幽灵 粉月光 莫粉 星光粉 马粉","粉玉髓 粉烟超七 蔷薇石 红超七 红发晶 红兔毛 红锂云母 红碧玺 金草莓 金太阳 红幽灵 玻利维亚紫 紫玉髓 紫玉晶 紫牙乌石榴 紫阿塞","紫发晶 紫翡翠 紫方钠 紫月光 俱舒来 紫粉超七 紫超七 蓝绿晶 蓝萤石 蓝碧玺 蓝发晶 蓝玛瑙 蓝兔毛 蓝托帕 蓝针 天使石","蓝方解石 蓝东陵玉 异极矿 蓝磷辉 坦桑石 蓝纹方钠 蓝砂石 深蓝月光 蓝铜矿"].forEach((names,i)=>names.split(" ").forEach((name,n)=>moreStones.set(name,[i,n])));
  const extendedSamples="白月光 梦幻紫 苏打石 东陵玉 红玉髓 冰粉晶 白松石 红纹石 绿幽灵 黑曜石 红玛瑙 月光石 黄水晶 粉玉髓 拉长石 茶晶".split(" ");
  const varietyCount=c=>samples.has(c.name)?4:["amethyst","charoite"].includes(c.id)?5:extendedSamples.indexOf(c.name)>=7?2:1;
  function tile(c,index=0) {
    const catalogCell=extendedSamples.indexOf(c.name);
    if(catalogCell>=0&&(catalogCell<7||index%2===1)){
      return {src:"./assets/extra-7.webp",cx:catalogCell%4+.5,cy:Math.floor(catalogCell/4)+.504,side:.947};
    }
    if(moreStones.has(c.name)){
      const [i,n]=moreStones.get(c.name);
      return {src:`./assets/extra-${i}.webp`,cx:n%4+.5,cy:Math.floor(n/4)+.504,side:.942};
    }
    if(samples.has(c.name)){
      const [sheet,row]=samples.get(c.name);
      const col=(index+([3,3,2,2][row])*(sheet===0?1:0))%4;
      return {src:`./assets/beads-v4-${sheet}.webp`,cx:col+.5,cy:row+.506,side:.955};
    }
    let loc=cells.get(c.id)||cells.get(aliases[c.name]||c.name);
    if(!loc)return null;
    let [plate,slot]=loc;
    if(index%5 && ['amethyst','charoite'].includes(c.id)){
      plate=3;
      slot=(c.id==='amethyst'?12:8)+(index%5)-1;
    }
    const side=[0,.924,.93,.925,.89,.91,.929][plate];
    return {src:platePath(plate),cx:slot%4+.5,cy:Math.floor(slot/4)+.51,side};
  }
  const notes={
    charoite:'紫龙晶的看点在纹路。留意银白纤维怎样卷进深紫色里，像油画里的旋涡。把纹路明显的一颗放在正中，两侧用通透的紫水晶衬托。',
    amethyst:'紫水晶的看点在透光。把珠子放到浅色背景前，观察从浅丁香到浓葡萄紫的色带。相邻两颗一深一浅，手链就有了层次。',
    clear:'留意透明处与雾状内含物的反差。每隔几颗深色珠放一颗白水晶，可以让整串显得更轻。',
    moonstone:'转动珠子看柔和的浮光。冷白底色适合与海蓝宝相邻，用一颗茶晶收尾，色调会更沉静。',
    tiger:'观察金棕色光带的方向。间隔加入黑曜石，金色会更醒目。',lapis:'深蓝底色里常有细碎金色斑点。搭配少量金色隔片，呼应这些细节。',
    rose:'浅粉色里带有柔和的雾感。想要低对比的搭配，可以试试白月光和摩根石。',aquamarine:'从浅水蓝到蓝绿，颜色轻重各异。用白水晶留出间隔，让蓝色显得更清透。',
    labradorite:'底色与闪光的反差最值得看。选购时可请店家在自然光下缓慢转动，看看哪些角度会出现蓝绿光。',citrine:'看蜂蜜色的深浅过渡。用茶晶压住暖黄，再配一两颗白水晶提亮。'
  };
  Object.assign(notes,{
    aventurine:'绿色底子里有细碎的亮点。用白色珠子在两侧留白，绿色更显轻盈。',obsidian:'亮黑色表面会映出周围的光。搭配哑光金属隔片，能减少整串的反光感。',smoky:'透光处偏茶褐，阴影里接近深咖。配琥珀色、浅金色都很自然。',sodalite:'白色纹路穿过深蓝色底子。用白纹石连接深浅两色，呼应石头里的白线。',garnet:'背光时酒红接近黑色，迎光时红色更鲜明。和浅色珠交替，更容易看清色泽。',amazonite:'蓝绿之间夹着细白纹。配奶白色有清爽感，加入茶色会更沉稳。',rhodonite:'粉色与深色脉纹互相穿插。配一两颗黑色珠子，延续石头里的线条。',sunstone:'暖橙色中散落细碎亮片。用小颗作点缀，让闪光集中在一两处。',howlite:'乳白底上的灰色线条适合与黑白色衣物呼应。避免连续使用过多纹路复杂的配石。',strawberry:'细小的红色内含物让浅粉有了颗粒感。用白水晶或粉晶衔接，让色彩慢慢加深。',fluorite:'紫色和绿色常在同一颗里分层。先找出最明显的一条色带，再选同色系的伴石。',kyanite:'蓝色中可见方向感很强的丝状纹理。和月光石搭配，能衬出深浅变化。',peridot:'黄绿色在浅色背景上更明亮，间隔少量茶晶能让绿色显得沉稳。',prehnite:'柔和的浅绿带一点雾感。配白色更清新，配深绿则更有层次。',rhodochrosite:'玫瑰粉与浅色条带相间。挑一颗条纹清楚的放在手链正面，两侧配浅粉。',morganite:'蜜桃色与粉橙色之间过渡轻柔。少量香槟色隔珠可以衬托暖调。',iolite:'深蓝紫色容易在暗处沉下去。用浅色珠交替排列，留出透光的位置。',kunzite:'淡粉紫适合搭配白色和浅灰色。想突出浅紫，可以在旁边加一颗深紫水晶。',
    'red-flower':'留意透明底色里的红色片状纹理。选择一颗形状明显的作为主珠。','yellow-flower':'浅金色纹理像散开的花瓣。用透明配石承接比连续排满更轻盈。','red-tiger':'红棕色光带与暖金色隔片搭配，会有更清晰的明暗节奏。','green-phantom':'透过晶体看层层叠起的绿色轮廓。两旁用通透的珠子才容易看清内部。','red-agate':'红橙色适合少量点缀。搭配茶晶能降低饱和感，搭配白色则更醒目。','blue-lace':'浅蓝和白色波纹相间。搭配颗粒较小的白水晶，给纹路多留一些空间。','white-agate':'用乳白色隔开两种饱和度较高的主石，配色更容易协调。','black-agate':'看黑色与浅色条带之间的对比。与白纹石相配，比纯黑白更有细节。','black-tourmaline':'浓黑色适合用作间隔，让两组浅色珠子之间有一个停顿。'
  });
  const withImages=CRYSTALS_BASE.map(c=>{
    const name=displayNames[c.name]||c.name;
    const item={...c,name,searchName:c.name+(name==="锦鲤胶花"?" 锦鲤浇花":"")};
    if(material[name]){
      item.meaning=material[name];
      item.en="圆珠搭配示意 · 品名与产地请以实物凭证为准";
    }
    item.realImage=tile(item)?.src||"";
    return item;
  });
  const CRYSTAL_MAP=new Map(withImages.map(c=>[c.id,c]));
  const CRYSTALS=withImages.filter(c=>!["红胶花","黄胶花","黄虎眼","红虎眼"].includes(c.searchName))
    .sort((a,b)=>(commonNames.includes(a.name)?commonNames.indexOf(a.name):99)-(commonNames.includes(b.name)?commonNames.indexOf(b.name):99));
  const CORE_CRYSTALS=CRYSTALS.filter(c=>commonNames.includes(c.name));
  const CORE_CRYSTAL_IDS=new Set(CORE_CRYSTALS.map(c=>c.id));
  const OTHER_CRYSTALS=CRYSTALS.filter(c=>!CORE_CRYSTAL_IDS.has(c.id));
  const byGroup=group=>group==="spacer"?SPACERS:group==="other"?OTHER_CRYSTALS:CORE_CRYSTALS;
  const searchAlso={"紫龙晶":"查罗石","和田玉碧玉":"和田碧玉","和田玉晴水料":"和田晴水 晴水玉","斯里兰卡白月光石":"斯里兰卡月光 白月光 月光石","喜马拉雅白水晶":"喜马拉雅水晶","黄虎眼石":"金虎眼 虎睛石","红虎眼石":"红虎睛 红虎眼","南红玛瑙":"南红","粉水晶":"粉晶 蔷薇石英","绿松石":"土耳其石","天河石":"亚马逊石","俱舒来":"舒俱来"};
  function matchesName(c,query){
    const search=[c.name,c.searchName,c.en,c.emotion,...c.tags,shortName(c.name),searchAlso[c.name],...study[c.name]?.slice(0,2)||[]].join(" ").toLowerCase();
    return query.trim().split(/\s+/).every(term=>search.includes(term));
  }
  const IMAGE_DATA = window.CRYSTAL_IMAGE_DATA || {};

  const SPACER_SPECS = [
    { id: "spacer-gold-flower", name: "金色花托", type: "flower", color: "#d2a34a", dark: "#8c641f", light: "#ffe6a5", tags: ["隔珠", "花托"], spacerAspect: 0.82 },
    { id: "spacer-silver-flower", name: "银色花托", type: "flower", color: "#aeb9c1", dark: "#66737b", light: "#f3f7f9", tags: ["隔珠", "花托"], spacerAspect: 0.82 },
    { id: "spacer-gold-disc", name: "金色隔片", type: "disc", color: "#d2a34a", dark: "#8c641f", light: "#ffe6a5", tags: ["隔珠", "隔片"], spacerAspect: 0.78 },
    { id: "spacer-black-gold", name: "黑金隔片", type: "disc", color: "#7d6b43", dark: "#26292d", light: "#e8c678", tags: ["隔珠", "隔片"], spacerAspect: 0.78 },
    { id: "spacer-pink-star", name: "粉金星隔珠", type: "star", color: "#d98fa7", dark: "#9a516a", light: "#ffe4ee", tags: ["隔珠", "星形"], spacerAspect: 0.96 },
    { id: "spacer-moon", name: "月光小隔珠", type: "moon", color: "#a8bdc8", dark: "#667d8b", light: "#eef8fb", tags: ["隔珠", "月形"], spacerAspect: 0.94 },
    { id: "spacer-butterfly", name: "蝴蝶隔珠", type: "butterfly", color: "#c49b53", dark: "#735420", light: "#f7dc9d", tags: ["隔珠", "蝴蝶"], spacerAspect: 1.02 },
    { id: "spacer-cylinder", name: "圆柱隔珠", type: "cylinder", color: "#9faeb5", dark: "#57666f", light: "#edf5f6", tags: ["隔珠", "圆柱"], spacerAspect: 0.76 },
  ];
  const SPACERS = SPACER_SPECS.map((spacer,i) => {
    const preview = "./assets/metal"+i+".webp";
    return {
      ...spacer,
      preview,
      realImage: preview,
      beadStyle: "spacer",
      emotion: ["浮雕花瓣","银色做旧","金色滚珠边","黑金滚珠边","玫瑰金色","银色卷纹","雕花双翼","复古银纹"][i],
      size: 6,
    };
  });
  const SPACER_MAP = new Map(SPACERS.map((spacer) => [spacer.id, spacer]));
  const isSpacerBead = (bead) => bead?.kind === "spacer";
  const beadEntity = (bead) =>
    isSpacerBead(bead) ? SPACER_MAP.get(bead.spacerId) : CRYSTAL_MAP.get(bead?.stoneId);
  const CORE_CRYSTAL_GALLERY = window.CORE_CRYSTAL_GALLERY || {};
  const PORTRAIT_PROFILES = {
    stability: {
      title: "安定的守护者",
      copy: "你重视安全感、秩序和可持续的节奏，不太喜欢失控的变化。",
      strength: "稳定、可靠、能把混乱重新整理成秩序。",
      caution: "容易为了维持稳定而压住真实需求。",
      advice: "给变化留一个小入口，不必一次推翻全部。",
    },
    clarity: {
      title: "清醒的观察者",
      copy: "你习惯先看清事实，再决定是否靠近。对模糊和含糊比较敏感。",
      strength: "洞察、判断、能把复杂问题说清楚。",
      caution: "有时候会因为想得太清楚而迟迟不行动。",
      advice: "先做一个最小动作，让行动帮你补充新的信息。",
    },
    courage: {
      title: "勇敢的开拓者",
      copy: "你不怕面对阻力，遇到重要的事愿意往前站。",
      strength: "勇气、担当、能在关键时刻推动局面。",
      caution: "容易把承担变成习惯，忽略自己的消耗。",
      advice: "在承担之前先问一句：这件事真的必须由我完成吗？",
    },
    softness: {
      title: "温柔的共情者",
      copy: "你对他人的情绪和关系变化很敏锐，愿意给出理解与照顾。",
      strength: "温柔、包容、能让人感到被接住。",
      caution: "容易把别人的需要放在自己前面。",
      advice: "先把一部分温柔留给自己，再决定要为谁多做一点。",
    },
    intuition: {
      title: "敏锐的直觉者",
      copy: "你常常先感觉到答案，再慢慢找到解释。直觉是你的重要导航。",
      strength: "直觉、灵感、能捕捉别人没注意的信号。",
      caution: "容易在感受太多时失去清晰的边界。",
      advice: "把直觉写下来，再用一件具体的小事去验证它。",
    },
    action: {
      title: "果决的行动派",
      copy: "你更愿意边做边调整，行动本身会带给你方向和信心。",
      strength: "执行、推进、能把想法快速变成现实。",
      caution: "有时会因为太快而忽略节奏和后续整理。",
      advice: "在冲刺之后留十分钟复盘，让下一步更省力。",
    },
  };
  const COLOR_FILTERS = [
    {id:"white",label:"白色系",members:new Set("白幽灵 白水晶 喜马拉雅白水晶 斯里兰卡白月光石 月光石 白纹石 白玛瑙 白兔毛 白阿塞 白月光 白萤石 白玉髓 白珍珠 白蝶贝 欧泊 白翡翠 和田白玉 白松石 白珊瑚 银发晶 黑闪灵".split(" "))},
    {id:"black",label:"黑灰色系",members:new Set("黑曜石 黑玛瑙 黑碧玺 黑银钛 黑水晶 黑骨干 金运石 彩虹黑曜 金曜石 银曜石 冰种黑曜 黑龙晶 黑极光 黑草莓 黑月光 黑发晶 毒液超七 黑幽灵 黑金阿塞 黑金超七 灰月光".split(" "))},
    {id:"purple",label:"紫色系",members:new Set("紫水晶 紫龙晶 紫祖母晶 萤石 紫锂辉 玻利维亚紫 巴西紫 乌拉圭紫 薰衣草紫 梦幻紫 紫玉髓 紫玉晶 紫萤石 紫阿塞 紫发晶 紫幽灵 紫黄晶 紫锂云母 紫翡翠 紫方钠 紫月光 俱舒来 紫粉超七 紫超七".split(" "))},
    {id:"blue",label:"蓝色系",members:new Set("蓝晶石 青金石 海蓝宝 天河石 方钠石 拉长石 蓝纹玛瑙 堇青石 地狱海蓝 蓝绿晶 蓝萤石 蓝碧玺 蓝发晶 蓝玛瑙 蓝兔毛 蓝托帕 蓝针 蓝月光 天使石 蓝方解石 蓝东陵玉 异极矿 蓝磷辉 海纹石 苏打石 蓝虎眼 坦桑石 蓝纹方钠 蓝砂石 深蓝月光 彼得石 蓝铜矿".split(" "))},
    {id:"green",label:"绿色系",members:new Set("绿祖母晶 绿松石 和田玉碧玉 和田玉晴水料 绿东陵 绿幽灵 葡萄石 橄榄石 黑透辉石 绿兔毛 绿发晶 绿草莓 绿萤石 绿水晶 绿碧玺 绿玉髓 东陵玉 绿方解 孔雀石 绿虎眼 绿锂云母 透辉石 祖母绿 翠榴石 翡翠 绿龙晶 沙弗莱 金绿石 捷克陨石 岫玉".split(" "))},
    {id:"yellow",label:"金黄色系",members:new Set("黄胶花 黄虎眼石 黄水晶 太阳石 黄碧玺 黄萤石 利比亚陨石 柠檬黄晶 金葡萄 黄阿塞 橙黄水晶 黄塔晶 黄托帕 黄兔毛 金发晶 钛晶 黄幽灵 黄玛瑙 蜜蜡 黄龙玉 黄方解石 橙月光 金草莓 金太阳".split(" "))},
    {id:"red",label:"红粉色系",members:new Set("红胶花 草莓晶 粉水晶 南红玛瑙 朱砂 粉祖母晶 红虎眼石 锦鲤胶花 石榴石 蔷薇辉石 红玛瑙 红纹石 摩根石 红东陵玉 橙红石榴 冰粉晶 樱花玛瑙 粉白幽 粉幽灵 粉月光 莫粉 粉欧泊 星光粉 马粉 粉玉髓 粉烟超七 粉兔毛 蔷薇石 红超七 红发晶 红兔毛 红锂云母 红碧玺 红幽灵 红玉髓 紫牙乌石榴".split(" "))},
    {id:"brown",label:"茶棕色系",members:new Set("茶晶 黑烟超七 黑金骨干 铜发晶".split(" "))}
  ];
  const FEATURE_FILTERS = [
    {id:"clear",label:"透明与冰纹",members:new Set("紫水晶 白水晶 绿祖母晶 海蓝宝 喜马拉雅白水晶 粉祖母晶 黄水晶 茶晶 石榴石 橄榄石 摩根石 堇青石 白阿塞 冰种黑曜 黑透辉石 黑闪灵 黄碧玺 柠檬黄晶 黄阿塞 橙黄水晶 黄托帕 橙红石榴 绿水晶 透辉石 祖母绿 翠榴石 沙弗莱 冰粉晶 玻利维亚紫 巴西紫 乌拉圭紫 紫牙乌石榴 紫阿塞 紫黄晶 蓝绿晶 蓝托帕 蓝磷辉 坦桑石".split(" "))},
    {id:"needle",label:"针状与丝纹",members:new Set("蓝晶石 紫龙晶 黑碧玺 紫锂辉 白兔毛 黑银钛 银发晶 黑龙晶 黑发晶 黄兔毛 金发晶 钛晶 铜发晶 绿兔毛 绿发晶 绿碧玺 绿龙晶 粉兔毛 红发晶 红兔毛 红碧玺 紫玉晶 紫发晶 蓝碧玺 蓝发晶 蓝兔毛 蓝针 彼得石".split(" "))},
    {id:"cloud",label:"轻雾棉絮",members:new Set("粉水晶 紫祖母晶 葡萄石 白翡翠 黑水晶 地狱海蓝 毒液超七 黑烟超七 金葡萄 翡翠 莫粉 马粉 薰衣草紫 紫翡翠 紫超七".split(" "))},
    {id:"banded",label:"条带与网纹",members:new Set("白幽灵 绿松石 南红玛瑙 天河石 方钠石 蔷薇辉石 白纹石 绿幽灵 红玛瑙 蓝纹玛瑙 白玛瑙 黑玛瑙 萤石 红纹石 白萤石 白松石 黑骨干 黑幽灵 黑金骨干 黄萤石 黄塔晶 黄幽灵 黄玛瑙 黄方解石 绿萤石 绿方解 孔雀石 粉白幽 粉幽灵 蔷薇石 红幽灵 梦幻紫 紫萤石 紫幽灵 紫方钠 蓝萤石 蓝玛瑙 蓝方解石 海纹石 苏打石 蓝纹方钠".split(" "))},
    {id:"cat-eye",label:"光带与浮光",members:new Set("斯里兰卡白月光石 黄虎眼石 红虎眼石 月光石 拉长石 白月光 白珍珠 白蝶贝 欧泊 彩虹黑曜 金曜石 银曜石 黑极光 黑月光 灰月光 橙月光 绿虎眼 金绿石 粉月光 星光粉 金太阳 紫月光 蓝月光 蓝虎眼 深蓝月光".split(" "))},
    {id:"matrix",label:"矿点与碎片",members:new Set("红胶花 黄胶花 青金石 草莓晶 朱砂 锦鲤胶花 绿东陵 太阳石 白珊瑚 金运石 黑草莓 黑金阿塞 黑金超七 利比亚陨石 红东陵玉 绿草莓 东陵玉 绿锂云母 捷克陨石 樱花玛瑙 粉烟超七 红超七 红锂云母 金草莓 紫锂云母 俱舒来 紫粉超七 蓝东陵玉 异极矿 蓝砂石 蓝铜矿".split(" "))},
    {id:"crystal",label:"细腻色面",members:new Set("和田玉碧玉 和田玉晴水料 黑曜石 白玉髓 和田白玉 蜜蜡 黄龙玉 绿玉髓 岫玉 粉欧泊 粉玉髓 红玉髓 紫玉髓 天使石".split(" "))}
  ];

  const SCENE_FILTERS = [
    { id: "calm", label: "静心放松", pattern: /静|安|柔|眠|舒缓|温柔|柔软|放松/ },
    { id: "clarity", label: "清晰专注", pattern: /清晰|专注|逻辑|判断|表达|洞察|聚焦/ },
    { id: "action", label: "行动自信", pattern: /行动|勇气|自信|执行|活力|热情|坚持|突破/ },
    { id: "relationship", label: "关系情感", pattern: /关系|爱|接纳|修复|宽恕|情感|温柔/ },
    { id: "growth", label: "成长机会", pattern: /成长|机会|丰盛|转化|灵感|创造/ },
    { id: "boundary", label: "边界保护", pattern: /边界|保护|守护|稳定|落地|安全感|防护/ },
  ];

  function firstMatchingBucket(crystal, buckets) {
    const haystack = [
      crystal.name,
      crystal.en,
      crystal.emotion,
      crystal.meaning,
      ...(crystal.tags || []),
    ].join(" ");
    return buckets.find((bucket) => bucket.pattern.test(haystack))?.id || "other";
  }

  function colorBucket(crystal){
    return COLOR_FILTERS.find(group=>group.members.has(crystal.name))?.id||"other";
  }

  function featureBucket(crystal){
    return FEATURE_FILTERS.find(group=>group.members.has(crystal.name))?.id||"other";
  }

  function sceneBucket(crystal) {
    return firstMatchingBucket(crystal, SCENE_FILTERS);
  }

  const paletteIds=names=>names.split(" ").map(name=>CORE_CRYSTALS.find(stone=>stone.name===name).id);
  const ZODIAC = [
    { id: "aries", name: "白羊座", short: "火", title:"余烬初明", story:"暗红的光带绕过橘红玛瑙，在透亮的锦鲤胶花里，留下一点火星。", ids:paletteIds("红虎眼石 南红玛瑙 锦鲤胶花") },
    { id: "taurus", name: "金牛座", short: "土", title:"枝上春桃", story:"用半透明的晴水料垫在柔粉之间，像桃花底下探出一枝浅绿。", ids:paletteIds("粉水晶 和田玉晴水料 草莓晶") },
    { id: "gemini", name: "双子座", short: "风", title:"气泡汽水", story:"把浅海蓝和小片蜜黄藏在白水晶中。转半圈，颜色就换了个重心。", ids:paletteIds("白水晶 海蓝宝 黄胶花") },
    { id: "cancer", name: "巨蟹座", short: "水", title:"浅湾月升", story:"一半是月光，一半是薄雾。几颗小天河石勾出水湾的轮廓。", ids:paletteIds("斯里兰卡白月光石 白幽灵 天河石") },
    { id: "leo", name: "狮子座", short: "火", title:"日落鎏金", story:"让金棕色光带占满视线，只在转折处，露一抹珊瑚色。", ids:paletteIds("黄虎眼石 黄胶花 南红玛瑙") },
    { id: "virgo", name: "处女座", short: "土", title:"雨后新瓷", story:"细白纹路沉在青绿底色里。两种冷色之间，用一颗透明白珠隔开。", ids:paletteIds("天河石 白水晶 蓝晶石") },
    { id: "libra", name: "天秤座", short: "风", title:"贝壳微光", story:"用深浅不同的粉做过渡。腕间偶然闪过的蓝白色，让整串有了凉意。", ids:paletteIds("粉祖母晶 粉水晶 斯里兰卡白月光石") },
    { id: "scorpio", name: "天蝎座", short: "水", title:"墨池落朱", story:"浓绿贴着深红，乍看是沉静的暗色。亮朱红藏在两种深色的交界处。", ids:paletteIds("和田玉碧玉 红虎眼石 朱砂") },
    { id: "sagittarius", name: "射手座", short: "火", title:"旷野星子", story:"金黄碎片落在深蓝之间。把三种珠子转到光下，看看哪一颗最像星星。", ids:paletteIds("青金石 黄胶花 蓝晶石") },
    { id: "capricorn", name: "摩羯座", short: "土", title:"旧木深庭", story:"深棕和墨绿并排，像雨后的木窗与叶片。一线金棕沿着木纹走。", ids:paletteIds("红虎眼石 和田玉碧玉 黄虎眼石") },
    { id: "aquarius", name: "水瓶座", short: "风", title:"悬浮花园", story:"白色山影和紫色旋纹，一静一动。透光的紫水晶把二者接起来。", ids:paletteIds("白幽灵 紫水晶 紫龙晶") },
    { id: "pisces", name: "双鱼座", short: "水", title:"海上薄暮", story:"把紫色当作傍晚的天，月光石是云。腕间细小的海蓝宝，留给最后一点天光。", ids:paletteIds("紫水晶 斯里兰卡白月光石 海蓝宝") },
  ];

  const ELEMENTS = [
    { id: "metal", name: "金", short: "收敛与秩序", title:"霜白", story:"全用白色，改用通透、雾感和山形纹路来分出层次。", ids:paletteIds("喜马拉雅白水晶 白水晶 白幽灵") },
    { id: "wood", name: "木", short: "生长与舒展", title:"林间来信", story:"草木深处有一小段浅青，带着天河石特有的蓝意。", ids:paletteIds("绿祖母晶 和田玉晴水料 天河石") },
    { id: "water", name: "水", short: "流动与直觉", title:"冰川入海", story:"水蓝由浅入深，散落的蓝白微光像浮在海边的薄冰。", ids:paletteIds("海蓝宝 蓝晶石 斯里兰卡白月光石") },
    { id: "fire", name: "火", short: "热情与行动", title:"石榴灯", story:"南红的温润压住亮朱红，透光的红胶花给整串留出呼吸。", ids:paletteIds("南红玛瑙 红胶花 朱砂") },
    { id: "earth", name: "土", short: "稳定与承载", title:"麦田黄昏", story:"碎金、麦黄、赤棕三层暖色，从阳光一直排到泥土。", ids:paletteIds("黄胶花 黄虎眼石 红虎眼石") },
  ];

  const MBTI = [
    { id: "INTJ", name: "INTJ", short: "战略者", title:"玄青格线", story:"两种蓝色划出清晰的间隔。透明小珠让浓蓝在光下各有边界。", ids:paletteIds("青金石 蓝晶石 白水晶") },
    { id: "INTP", name: "INTP", short: "思考者", title:"冰蓝棱镜", story:"透明和深蓝交错，像一块转动的棱镜。偶然出现的紫色，是光线折向另一侧的瞬间。", ids:paletteIds("蓝晶石 白水晶 紫祖母晶") },
    { id: "ENTJ", name: "ENTJ", short: "指挥官", title:"赭色航标", story:"深蓝衬出红棕光带。在两种重色之间，黄胶花像明亮的信号灯。", ids:paletteIds("红虎眼石 青金石 黄胶花") },
    { id: "ENTP", name: "ENTP", short: "辩论家", title:"错位色谱", story:"清透白珠给两种跳色让出位置。冷紫和绿松石每次相遇，都有一点意外。", ids:paletteIds("白水晶 紫祖母晶 绿松石") },
    { id: "INFJ", name: "INFJ", short: "提倡者", title:"深夜鸢尾", story:"透紫里藏着银白旋纹，最小的青金石把花瓣的边缘慢慢压暗。", ids:paletteIds("紫水晶 紫龙晶 青金石") },
    { id: "INFP", name: "INFP", short: "调停者", title:"雾中花笺", story:"柔粉一层层叠上去，再铺开几颗半透明的白雾，像手写信上的水印。", ids:paletteIds("粉水晶 粉祖母晶 白幽灵") },
    { id: "ENFJ", name: "ENFJ", short: "主人公", title:"初夏庭院", story:"细小的红点散在粉色里。只取几颗浅绿，恰好够衬出花的颜色。", ids:paletteIds("草莓晶 粉祖母晶 和田玉晴水料") },
    { id: "ENFP", name: "ENFP", short: "竞选者", title:"蜜柑跳糖", story:"红点、金片、橘色小斑块都藏在透明珠子里。换个角度，图案也会跟着变。", ids:paletteIds("锦鲤胶花 草莓晶 黄胶花") },
    { id: "ISTJ", name: "ISTJ", short: "物流师", title:"青砖白缝", story:"冷白切开深蓝的色块，给有方向的蓝色丝纹留下一段整齐的间隔。", ids:paletteIds("蓝晶石 喜马拉雅白水晶 青金石") },
    { id: "ISFJ", name: "ISFJ", short: "守卫者", title:"茉莉小雪", story:"白里透出很淡的粉。把颜色最浅的一面转到腕上，像一朵还未展开的茉莉。", ids:paletteIds("喜马拉雅白水晶 粉水晶 白幽灵") },
    { id: "ESTJ", name: "ESTJ", short: "总经理", title:"金石印", story:"虎眼石的光带贴着实色的碧玉，朱橘色的小珠像一方落款。", ids:paletteIds("黄虎眼石 和田玉碧玉 南红玛瑙") },
    { id: "ESFJ", name: "ESFJ", short: "执政官", title:"桃花茶", story:"粉色里揉入叶绿与莓红，像春日杯底还没舒展开的花茶。", ids:paletteIds("粉水晶 绿祖母晶 草莓晶") },
    { id: "ISTP", name: "ISTP", short: "鉴赏家", title:"深潭石", story:"墨绿和深蓝收得很紧。几颗有网纹的绿松石，露出水面那层明亮的青色。", ids:paletteIds("和田玉碧玉 蓝晶石 绿松石") },
    { id: "ISFP", name: "ISFP", short: "探险家", title:"海盐玫瑰", story:"把粉色放进一整片浅蓝，白水晶透出一点冷光，像花瓣上结了海盐。", ids:paletteIds("海蓝宝 粉祖母晶 白水晶") },
    { id: "ESTP", name: "ESTP", short: "企业家", title:"山路夕照", story:"浓烈的红棕被一颗亮青打断。胶花里的橙红碎片把暖色接回来。", ids:paletteIds("红虎眼石 锦鲤胶花 绿松石") },
    { id: "ESFP", name: "ESFP", short: "表演者", title:"珊瑚舞会", story:"以明亮的朱红开场，柔和的橘红跟在后面。金色碎片像舞裙上的亮片。", ids:paletteIds("朱砂 南红玛瑙 黄胶花") },
  ];

  const ISSUES = [
    { id: "work", name: "工作卡顿", short: "推进困难、缺少突破口", title:"青苔石径", story:"绿色像石缝里长出的苔藓。明净的白与细小的棕红，把小径分成几段。", ids:paletteIds("白水晶 绿祖母晶 红虎眼石") },
    { id: "relationship", name: "关系疲惫", short: "付出很多却没有被看见", title:"轻声絮语", story:"让红点从稀到密散开，在两颗红胶花中间，留下一点柔粉色的空白。", ids:paletteIds("粉水晶 草莓晶 红胶花") },
    { id: "sleep", name: "睡眠不稳", short: "思绪停不下来", title:"窗边月影", story:"深浅紫色慢慢沉下去，清透的白和月光的蓝像映在窗沿上的月色。", ids:paletteIds("紫水晶 喜马拉雅白水晶 斯里兰卡白月光石") },
    { id: "low", name: "情绪低落", short: "提不起劲、缺少活力", title:"杏色晨光", story:"用几种透光的暖色接住清晨的光，最轻的一层是杏花一样的粉。", ids:paletteIds("黄胶花 锦鲤胶花 粉水晶") },
    { id: "boundary", name: "边界感弱", short: "总是不好意思拒绝", title:"墨绿留白", story:"浓绿和朱红都很有分量。让透明白珠隔开两者，各自占一段位置。", ids:paletteIds("和田玉碧玉 白水晶 朱砂") },
    { id: "creative", name: "创作堵塞", short: "没有灵感、迟迟无法开始", title:"画室午后", story:"大片冷色里落进一点明黄，像调色盘上刚刚挤出的颜料。", ids:paletteIds("紫祖母晶 青金石 黄胶花") },
    { id: "money", name: "金钱焦虑", short: "对未来的安全感不足", title:"山茶小径", story:"深绿与棕红像山茶的叶与枝，余下的几颗金黄，留给透过树隙的光。", ids:paletteIds("绿祖母晶 黄胶花 红虎眼石") },
    { id: "social", name: "社交耗竭", short: "见完人只想把自己关机", title:"竹影入窗", story:"水绿里有一层很浅的灰，白色山形纹理像一小片落在窗上的竹影。", ids:paletteIds("和田玉晴水料 白幽灵 天河石") },
    { id: "decision", name: "决策犹豫", short: "想得很多却做不了决定", title:"一线晨蓝", story:"清浅的青绿划开两种深蓝，把最细的一线亮色留在正面。", ids:paletteIds("蓝晶石 青金石 天河石") },
    { id: "tension", name: "过于紧绷", short: "放松不下来、总在备战", title:"松雪", story:"让浅蓝与淡绿慢慢交替，穿过一小片雾白，再回到最初的蓝。", ids:paletteIds("天河石 和田玉晴水料 喜马拉雅白水晶") },
  ];

  const QUOTES = [
    { text: "知人者智，自知者明。", author: "老子《道德经》" },
    { text: "千里之行，始于足下。", author: "老子《道德经》" },
    { text: "知止而后有定，定而后能静。", author: "《大学》" },
    { text: "天行健，君子以自强不息。", author: "《周易》" },
    { text: "穷则变，变则通，通则久。", author: "《周易》" },
    { text: "静胜躁，寒胜热。清静为天下正。", author: "老子《道德经》" },
    { text: "水善利万物而不争。", author: "老子《道德经》" },
    { text: "君子求诸己，小人求诸人。", author: "《论语》" },
    { text: "不迁怒，不贰过。", author: "《论语》" },
    { text: "虚室生白，吉祥止止。", author: "《庄子》" },
  ];

  const SOURCE_CONFIG = {
    zodiac: {
      title: "选择你的星座",
      copy: "不确定上升星座也没关系，选太阳星座即可。",
      items: ZODIAC,
      multiple: false,
    },
    element: {
      title: "此刻最想补充哪一种五行力量？",
      copy: "只按偏好选一个，作为配色灵感。",
      items: ELEMENTS,
      multiple: false,
    },
    mbti: {
      title: "选择你的人格类型",
      copy: "如果不确定，也可以选最像你的工作与思考方式。",
      items: MBTI,
      multiple: false,
    },
    issue: {
      title: "最近更在意什么？",
      copy: "选一到三项，看看适合当下心情的颜色。",
      items: ISSUES,
      multiple: true,
      limit: 3,
    },
  };

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const sum = (values) => values.reduce((total, value) => total + value, 0);

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  const BUDGET_FILTERS = [
    { id: "under50", label: "50元以下", min: 0, max: 50 },
    { id: "50-200", label: "50-200元", min: 50, max: 200 },
    { id: "200-500", label: "200-500元", min: 200, max: 500 },
    { id: "500-1000", label: "500-1000元", min: 500, max: 1000 },
    { id: "over1000", label: "1000元以上", min: 1000, max: Infinity },
  ];

  function singleBeadPrice(crystal, size = 8) {
    const style = crystal.beadStyle || BEAD_STYLE_BY_ID[crystal.id] || "crystal";
    const styleBase = {
      clear: 2.6,
      cloudy: 4.0,
      crystal: 4.8,
      banded: 3.8,
      matrix: 6.2,
      flakes: 6.0,
      "cat-eye": 7.2,
      spacer: 1.8,
    }[style] || 5;
    const name = crystal.name || "";
    const tier = priceTierForCrystal(crystal);
    const tierMultiplier = {
      入门: 0.82,
      轻奢: 1.22,
      高阶: 2.35,
      收藏: 5.4,
    }[tier.label] || 1;
    const sizeFactor = { 6: 0.72, 8: 1, 10: 1.5, 12: 2.2 }[size] || 1;
    const special = /超七|钛晶|金发晶|铜发晶|绿幽灵|红纹石|彼得石/.test(name) ? 1.35 : 1;
    return Math.max(1, Math.round(styleBase * tierMultiplier * special * sizeFactor));
  }

  function priceTierForCrystal(crystal) {
    const name = crystal.name || "";
    if (/翡翠|祖母绿|沙弗莱|帕拉伊巴|红宝石|蓝宝石|和田玉|南红|蜜蜡/.test(name)) {
      return { id: "collector", label: "收藏", color: "#a84f65" };
    }
    if (/超七|钛晶|金发晶|铜发晶|绿幽灵|红纹石|紫锂辉|摩根石|海蓝宝|拉长石|彼得石|阿塞|胶花/.test(name)) {
      return { id: "premium", label: "高阶", color: "#9a6c32" };
    }
    if (/紫水晶|乌拉圭|巴西紫|粉水?晶|草莓|石榴|月光|青金|方钠|堇青|绿松|孔雀|发晶|兔毛|幽灵|托帕|碧玺|黄水晶|太阳石/.test(name)) {
      return { id: "mid", label: "轻奢", color: "#4f8f8b" };
    }
    return { id: "entry", label: "入门", color: "#788a8b" };
  }

  function estimatedBraceletPrice(crystal, size = 8, count = 12) {
    return singleBeadPrice(crystal, size) * count;
  }

  function priceRange(crystal, size = 8, count = 12) {
    const estimate = estimatedBraceletPrice(crystal, size, count);
    return {
      min: Math.max(1, Math.round(estimate * 0.86)),
      max: Math.round(estimate * 1.16),
    };
  }

  function formatPrice(value) {
    return Number.isFinite(value) ? `¥${Math.round(value)}` : "面议";
  }

  function formatPriceRange(range) {
    return `${formatPrice(range.min)}-${formatPrice(range.max).replace("¥", "")}`;
  }

  function budgetBucket(crystal,count) {
    const estimate = estimatedBraceletPrice(crystal,8,count);
    return (
      BUDGET_FILTERS.find((filter) => estimate >= filter.min && estimate < filter.max)?.id ||
      "over1000"
    );
  }

  function recipePriceRange(recipe) {
    const estimate = recipe.reduce(
      (total, item) =>
        total + singleBeadPrice(item.crystal, item.size) * item.count,
      0,
    );
    return {
      min: Math.max(1, Math.round(estimate * 0.86)),
      max: Math.round(estimate * 1.16),
    };
  }

  function rgbaFromHex(hex, alpha) {
    const clean = hex.replace("#", "");
    const value = Number.parseInt(clean, 16);
    const red = (value >> 16) & 255;
    const green = (value >> 8) & 255;
    const blue = value & 255;
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatNumber(value) {
    return Math.round(value * 10) / 10;
  }

  // Artwork, reusable interface glyphs and collection recipes.
  const el = id => document.getElementById(id);
  const glyphs = {
    album:'<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M7.5 3.5v17m6-13 1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8L9.5 11.5l2.8-1.2z"/>',
    stars:'<path d="M9.6 4.2c.5 5.5 1.9 7.2 7.3 8.1-5.4.9-6.8 2.6-7.3 8.3-.7-5.7-2-7.4-7.4-8.3 5.4-.9 6.7-2.6 7.4-8.1ZM18 2v6m-3-3h6m-2 11v4m-2-2h4"/>',
    bracelet:Array.from({length:10},(_,i)=>`<circle cx="${12+8.5*Math.cos(i*Math.PI/5)}" cy="${12+8.5*Math.sin(i*Math.PI/5)}" r="1.85"/>`).join(""),
    library:'<path d="M3 5c3-1.2 6-1.1 9 1 3-2.1 6-2.2 9-1v14c-3-1.2-6-1.1-9 1-3-2.1-6-2.2-9-1zM12 6v14"/>',
    user:'<circle cx="12" cy="8" r="4.3"/><path d="M4 21a8 7 0 0 1 16 0"/>',
    left:'<path d="m14.5 6-6 6 6 6"/>',right:'<path d="m9.5 6 6 6-6 6"/>',
    arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
    undo:'<path d="M4 9h10a5 5 0 1 1 0 10h-3M9 4 4 9l5 5"/>',
    redo:'<path d="M20 9H10a5 5 0 1 0 0 10h3m2-15 5 5-5 5"/>',
    reverse:'<path d="M4 8h16l-4-4m4 12H4l4 4"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7"/>',
    heart:'<path d="M12 20.5 4.6 13C-2 6 7.5-.6 12 6.3 16.5-.6 26 6 19.4 13Z"/>',
    search:'<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6"/>',
    expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    ruler:'<path d="m3 15 12-12 6 6L9 21Zm3-3 2.5 2.5M9 9l1.6 1.6M12 6l2.5 2.5"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    bookmark:'<path d="M5.5 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.4z"/>',
    filter:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  };
  function icon(key){
    return `<svg aria-hidden="true" class="jx-icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${glyphs[key]||''}</svg>`;
  }
  function decorate(root=document){
    root.querySelectorAll("[data-icon]").forEach(n=>{
      n.insertAdjacentHTML(n.hasAttribute("data-after")?"beforeend":"afterbegin",icon(n.dataset.icon));
      n.removeAttribute("data-icon");
    });
  }
  const lookbook = [
    {name:"紫藤暮色",label:"VIOLET HOUR",file:4,tone:"#693760",paper:"#efe4eb",
      caption:"紫水晶 × 紫龙晶",story:"深浅相间的紫水晶里，留几颗给紫龙晶的银白旋纹。两枚细金隔片，把最抢眼的一颗框在腕间。",
      gems:["紫水晶","紫龙晶"],front:["spacer-gold-disc",1,"spacer-gold-disc"],wing:[0,0,0,1,0,0,0,0,1,0,0]},
    {name:"潮汐来信",label:"TIDAL BLUE",file:0,tone:"#30576e",paper:"#e1ebef",
      caption:"海蓝宝 × 蓝晶石",story:"让海蓝宝占去大半圈。每隔几颗，换一颗泛蓝光的白月光石，最后用三颗浓蓝压住水色。",
      gems:["海蓝宝","蓝晶石","斯里兰卡白月光石"],front:["spacer-cylinder",1,"spacer-cylinder"],wing:[2,0,0,2,0,1,0,2,0,0,2,0]},
    {name:"山涧晴岚",label:"JADE GARDEN",file:1,tone:"#365340",paper:"#e4ebdf",
      caption:"晴水料 × 碧玉",story:"晴水料的浅青里藏着一点雾。把深色碧玉分成两簇，中间留出一段干净的浅绿，停一只金色小蝶。",
      gems:["和田玉晴水料","和田玉碧玉","白水晶"],front:["spacer-butterfly"],wing:[0,0,2,"spacer-gold-disc",1,1,0,0,0,2,1,0]},
    {name:"赤霞流金",label:"EMBER GLOW",file:2,tone:"#843e28",paper:"#f4e3d5",
      caption:"南红玛瑙 × 黄虎眼石",story:"暖红铺底，夹一两颗透亮的红胶花。让虎眼石的金棕光带错开方向，转动手腕还能看见另一层光。",
      gems:["南红玛瑙","黄虎眼石","红胶花"],front:[0,"spacer-gold-disc",1],wing:[0,2,0,0,1,0,2,0,0,0,2]},
    {name:"蔷薇初雾",label:"ROSE VEIL",file:3,tone:"#8c475b",paper:"#f5e3df",
      caption:"粉水晶 × 草莓晶",story:"把草莓晶的细小红点，散在雾粉色的珠子之间。白幽灵隔出几处透光的空隙，让一颗小星星落在正中。",
      gems:["粉水晶","草莓晶","白幽灵"],front:["spacer-pink-star"],wing:[0,0,1,2,0,0,1,0,2,0,1,0]}
  ];
  const photoFor = entry => entry.file===4 ? "./assets/jade0.webp" : `./assets/folio-${entry.file}.webp`;
  const getCore = name=>CORE_CRYSTALS.find(item=>item.name===name);
  const two = n=>String(n).padStart(2,"0");
  function bgIndex(name){return ["sand","mist","ink"].includes(name)?name:"sand"}
  const grounds={
    sand:{light:"#fffbef",base:"#f2e7d9",dark:"#ddccbf",ink:"#512d41",accent:"#8b6341"},
    mist:{light:"#f5f8f2",base:"#dde6e3",dark:"#b8ccc9",ink:"#264847",accent:"#436764"},
    ink:{light:"#51404f",base:"#342738",dark:"#1c1621",ink:"#fff7e9",accent:"#dec7b5"}
  };
  const shortName=name=>({"和田玉晴水料":"晴水料","和田玉碧玉":"碧玉","斯里兰卡白月光石":"白月光石","喜马拉雅白水晶":"喜马拉雅白"}[name]||name);
  const cloneBeads=beads=>beads.map(b=>({...b}));
  function newBead(item,size=8,variant){
    if(item.beadStyle==="spacer")return {kind:"spacer",spacerId:item.id,size:item.size||6};
    return {kind:"stone",stoneId:item.id,size,...(Number.isInteger(variant)?{variant}:{})};
  }
  function vary(beads){
    const used=new Map();
    for(const b of beads){
      if(isSpacerBead(b))continue;
      const n=used.get(b.stoneId)||0;
      if(!Number.isInteger(b.variant))b.variant=n%varietyCount(beadEntity(b));
      used.set(b.stoneId,n+1);
    }
    return beads;
  }
  function validBeads(data){
    return Array.isArray(data)&&data.every(b=>b && (b.kind===undefined||b.kind==="stone"||b.kind==="spacer")&&beadEntity(b)&&[6,8,10,12].includes(b.size)&&(b.variant===undefined||(Number.isInteger(b.variant)&&b.variant>=0&&b.variant<5)));
  }
  function beadWidth(b){
    return b.size*(beadEntity(b)?.type==="disc"?0.63:1);
  }
  // Treat the cord as a circle through bead centres. Each chord spans half
  // the width of both neighbours. Short strands are drawn as individual beads.
  function geometry(beads){
    const n=beads.length,widths=beads.map(beadWidth),total=sum(widths);
    if(n<2)return {radius:0,angles:[0],inner:0};
    const chords=widths.map((w,i)=>(w+widths[(i+1)%n])/2);
    const span=(c,r)=>2*Math.asin(Math.min(1,c/(2*r)));
    let lo=Math.max(...chords)/2,hi=Math.max(lo,total/4);
    for(let pass=0;pass<23;pass++){
      const mid=(lo+hi)/2;
      if(chords.reduce((acc,c)=>acc+span(c,mid),0)>2*Math.PI)lo=mid;else hi=mid;
    }
    const radius=hi,angles=[];
    let a=-Math.PI/2;
    for(const c of chords){angles.push(a);a+=span(c,radius)}
    const mean=sum(beads.map(b=>b.size))/n;
    return {radius,angles,inner:n<3?0:Math.max(0,2*Math.PI*(radius-mean/2))};
  }
  function sampleLook(entry,wrist,ease,size=8){
    const make=t=>newBead(typeof t==="string"?SPACER_MAP.get(t):getCore(entry.gems[t]),size);
    const wing=[];let best=[],diff=Infinity;
    for(let side=0;side<30;side++){
      for(const odd of [false,true]){
        const symbols=[...wing.slice().reverse(),...entry.front,...wing,...(odd?[0]:[])];
        if(symbols.length<5)continue;
        const candidate=symbols.map(make);
        const d=Math.abs(geometry(candidate).inner-wrist*10-ease);
        if(d<diff){best=candidate;diff=d}
        if(geometry(candidate).inner>wrist*10+ease+size)return vary(best);
      }
      wing.push(entry.wing[side]??0);
    }
    return vary(best);
  }
  function pairedDesign(stones,main,order,target){
    const colors=[stones[main],...stones.filter((_,i)=>i!==main)];
    const sequences=[
      {2:[0,0,0,1],3:[0,0,1,0,0,2],4:[0,0,1,0,0,2,0,3]},
      {2:[0,1],3:[0,1,2,0,2,1],4:[0,1,2,3,0,3,2,1]},
      {2:[0,1,0,0,0,1,1,0],3:[0,2,1,1,0,0,2,0,0,0],4:[0,2,1,1,3,0,0,2,0,0]}
    ];
    const seed=sequences[order][colors.length].map(i=>newBead(colors[i],i?order===1?6:8:order===2?10:8));
    return makePattern(seed,order===2?"mirror":"repeat",target);
  }
  function makePattern(source,mode,target){
    let best=[],diff=Infinity,inner=0;
    // For even lengths the bead at the back is also on the mirror axis.
    for(let n=5;n<=76;n++){
      const sequence=Array.from({length:n},(_,i)=>{
        const distance=Math.abs(i-Math.floor((n-1)/2));
        const j=mode==="mirror"?(distance&&source.length>1?(distance-1)%(source.length-1)+1:0):i%source.length;
        const b=source[j];
        const firstCycle=mode==="mirror"?distance<source.length&&i>=Math.floor((n-1)/2):i<source.length;
        return firstCycle?{...b}:newBead(beadEntity(b),b.size);
      });
      const size=geometry(sequence).inner,d=Math.abs(size-target);
      if(d<diff){best=sequence;diff=d;inner=size}
      if(size>target+12)break;
    }
    return {beads:vary(best),inner};
  }
  function fitExisting(source,target,selected){
    const a=cloneBeads(source), targetMm=target;
    if(!a.length)return [];
    let current=geometry(a).inner;
    if(current<targetMm){
      const stones=a.filter(b=>!isSpacerBead(b));
      const counts=new Map();
      for(const b of stones)counts.set(b.stoneId,(counts.get(b.stoneId)||0)+1);
      const common=stones.sort((x,y)=>counts.get(y.stoneId)-counts.get(x.stoneId))[0];
      const append=common?()=>newBead(beadEntity(common),common.size):()=>newBead(selected?.beadStyle!=="spacer"&&selected||getCore("白水晶"),8);
      while(a.length<60){
        const next=append();a.push(next);
        const inner=geometry(a).inner;
        if(inner>=targetMm&&Math.abs(inner-targetMm)>Math.abs(current-targetMm)){a.pop();break}
        current=inner;if(current>=targetMm)break;
      }
    }else{
      while(a.length>3){
        const counts=new Map();
        for(const b of a)if(!isSpacerBead(b))counts.set(b.stoneId,(counts.get(b.stoneId)||0)+1);
        let index=-1,score=-1;
        for(let i=a.length-1;i>=0;i--){
          if(isSpacerBead(a[i]))continue;
          const n=counts.get(a[i].stoneId);
          if(n>score){index=i;score=n}
        }
        if(index<0)break;
        const removed=a.splice(index,1)[0],inner=geometry(a).inner;
        if(Math.abs(inner-targetMm)>=Math.abs(current-targetMm)){a.splice(index,0,removed);break}
        current=inner;if(inner<=targetMm)break;
      }
    }
    return vary(a);
  }
  function balancedRecipe(primary,support,balance,wrist,ease,sequence=0){
    const stones=[primary,support,balance],pattern=[
      [0,1,0,2,0,1,0,2,0,1],
      [0,0,0,2,1,1,2,0,0,1],
      [0,0,1,0,0,2,1,2,0,1],
      [0,1,1,0,2,0,0,2,0,0],
      [0,2,1,2,0,0,0,1,1,0]
    ][sequence];
    let best=[],diff=Infinity;
    for(let n=8;n<=48;n++){
      const beads=Array.from({length:n},(_,i)=>{
        const j=pattern[i%pattern.length];
        return newBead(stones[j],j===2?6:8);
      });
      const d=Math.abs(geometry(beads).inner-wrist*10-ease);
      if(d<diff){diff=d;best=beads}
      else break;
    }
    const recipe=stones.map((crystal,i)=>({role:["主石","辅石","平衡石"][i],crystal,size:i===2?6:8,count:best.filter(b=>b.stoneId===crystal.id).length}));
    return {recipe,beads:vary(best)};
  }
  function totals(beads){
    const groups=new Map();
    for(const b of beads){
      const item=beadEntity(b);
      if(!item)continue;
      const key=item.id+"-"+b.size;
      if(!groups.has(key))groups.set(key,{item,size:b.size,count:0});
      groups.get(key).count++;
    }
    return [...groups.values()].sort((a,b)=>b.count-a.count);
  }
  function readLocal(key,fallback){
    try{return JSON.parse(localStorage.getItem(key)||"null")??fallback}catch{return fallback}
  }
  function persist(key,data){
    try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}
  }
  const worksKey="jingxu-works-v1",draftKey="jingxu-draft-v1";
  function safeRecord(work){
    if(!work||typeof work.name!=="string"||!work.name.trim()||!validBeads(work.beads)||!work.beads.length||
       !Number.isFinite(work.wrist)||work.wrist<12||work.wrist>24||![2,6,10].includes(work.ease))return null;
    return {id:typeof work.id==="string"&&/^[a-z0-9-]{1,70}$/.test(work.id)?work.id:newId(),name:work.name.trim().slice(0,20),
      bg:bgIndex(work.bg),wrist:work.wrist,ease:work.ease,updated:Number.isSafeInteger(work.updated)?work.updated:Date.now(),
      beads:vary(work.beads.map(b=>({...newBead(beadEntity(b),b.size,b.variant),size:b.size})))};
  }
  const newId=()=>Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12);
  const pxCm=mm=>(mm/10).toFixed(1)+" cm";
  const libraryGroups={featured:"常见款",other:"其他",all:"全部品种"};
  const stopMotion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  function scrollToItem(node){
    requestAnimationFrame(()=>node?.scrollIntoView({block:"start",behavior:stopMotion()?"instant":"smooth"}));
  }
  function swipe(node,change){
    let start;
    node.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
    node.addEventListener("touchend",e=>{
      if(!start||!e.changedTouches.length)return;
      const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
      start=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.7)change(dx<0?1:-1);
    },{passive:true});
  }
  function prepareCover(){
    const hero=document.querySelector(".still");
    if(!hero)return;
    let index=0;
    const show=i=>{
      index=(i+5)%5;
      const entry=lookbook[index];
      hero.style.setProperty("--cover",`url("${photoFor(entry)}")`);
      el("cover-caption").textContent=entry.caption;
      hero.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",j===index));
    };
    el("cover-pager").innerHTML=lookbook.map((entry,i)=>`<button type="button" aria-label="查看${entry.name}" data-cover="${i}"></button>`).join("");
    hero.querySelectorAll("button").forEach(b=>b.onclick=()=>show(+b.dataset.cover));
    swipe(hero,d=>show(index+d));show(0);
  }
  // Observations refer to the illustrated swatches, not certified provenance.
  const study={
    "红胶花":["锈红 · 冰白","点状包裹体","把红色最集中的一颗放在中间，两边渐次减少红点。隔一颗白水晶，才能看清红点散开的形状。","白水晶 南红玛瑙 黄胶花"],
    "黄胶花":["麦芽金 · 透明","金黄碎片","挑一颗金色碎片靠近边缘的，紧贴黄虎眼石摆放。两种金色连在一起，仍看得出一透一实。","黄虎眼石 白水晶 和田玉晴水料"],
    "白幽灵":["雾白 · 浅灰","层叠山形","挑出白色层纹高低不同的三颗，按山形从低到高排。紫色或深蓝色放在两端，会让白纹更清楚。","紫水晶 蓝晶石 白水晶"],
    "紫水晶":["丁香紫 · 葡萄紫","深浅色带","从浅紫过渡到葡萄紫，在颜色最浓的地方接一颗银白旋纹的紫龙晶。金色隔片留一对就够。","紫龙晶 紫祖母晶 白幽灵"],
    "白水晶":["无色 · 冰白","细小冰纹","同一处放两颗白水晶，能把两段深色隔开。若只想留一点呼吸感，一颗小珠就足够。","天河石 红胶花 紫水晶"],
    "蓝晶石":["湖蓝 · 靛青","定向丝纹","先找出丝纹方向最明显的一颗，放在两颗白月光石之间。旁边的珠子越淡，蓝色纹路越清晰。","斯里兰卡白月光石 海蓝宝 青金石"],
    "青金石":["群青 · 砂金","星点与白脉","选金点稀疏的做底，把带有白脉的那颗留在正面。小金隔片能与蓝底里的金色相互呼应。","绿松石 白水晶 黄虎眼石"],
    "草莓晶":["莓红 · 淡粉","细籽状红点","把红点密的珠子分开，穿进一圈粉水晶。想让整条手链更鲜明，可以把它们两两并在一起。","粉水晶 粉祖母晶 白幽灵"],
    "粉水晶":["浅粉 · 奶白","柔雾色面","先用相近的浅粉铺满一圈，再把其中三四颗换成草莓晶。细小红点会让柔和的底色多一点节奏。","草莓晶 白幽灵 粉祖母晶"],
    "紫龙晶":["鸢尾紫 · 银白","卷曲纤维纹","挑旋纹最清楚的一颗当主珠。让旁边两颗紫水晶的颜色稍浅，银白色的细线就会显出来。","紫水晶 紫祖母晶 斯里兰卡白月光石"],
    "紫祖母晶":["藤紫 · 淡藕","浅色雾面与冰纹","把淡紫放在白色与深紫之间，只用两三颗做过渡。浅藕色轻轻接住白色，深紫也没那么突兀。","白水晶 紫水晶 粉祖母晶"],
    "绿祖母晶":["翠绿 · 湖绿","浓淡色块","把最浓的绿夹在两颗透明珠之间。再试着把透明珠换成浅青色，比较鲜明和柔和的两种感觉。","白水晶 和田玉晴水料 天河石"],
    "绿松石":["孔雀蓝 · 青绿","深色网脉","有密集网脉的珠子适合单独做重点。两边用纯色面积更大的珠子，让纹路停在一个地方。","青金石 天河石 和田玉碧玉"],
    "海蓝宝":["浅海蓝 · 水青","清透羽纹","把海蓝宝按蓝色深浅排在一起，中间加入白月光石。用少量深蓝晶石勾出整圈的轮廓。","斯里兰卡白月光石 蓝晶石 白水晶"],
    "南红玛瑙":["柿红 · 橙红","柔和条带","先找一对色调相近的柿红，分放在虎眼石两侧。再往外试一颗通透的红胶花，暖红会慢慢变轻。","黄虎眼石 红胶花 锦鲤胶花"],
    "朱砂":["朱红 · 暗红","细密颗粒","用小颗朱红点在一片墨绿中，先试一颗，再试三颗。留意红色占比变化时，视线会落在哪里。","和田玉碧玉 南红玛瑙 红虎眼石"],
    "喜马拉雅白水晶":["冰白 · 银灰","碎冰状纹理","选冰纹丰富的一颗与净透的白水晶并排，深色背景更容易看出区别。用浅蓝衔接两种白色。","白水晶 海蓝宝 斯里兰卡白月光石"],
    "斯里兰卡白月光石":["乳白 · 冷蓝","柔和浮光","把带蓝光的乳白色放在海蓝宝旁边，另一侧试一颗粉晶。同一颗白珠，在冷暖色旁会显出不同的调子。","海蓝宝 蓝晶石 粉水晶"],
    "和田玉碧玉":["松绿 · 墨绿","深绿浓淡斑纹","三颗碧玉连排，再接一颗浅青色。要是墨绿显重，就把最外面一颗换成白水晶。","和田玉晴水料 白水晶 朱砂"],
    "和田玉晴水料":["浅青 · 水绿","薄雾状色层","让浅青占去大半圈，少量深色碧玉分散在两侧。一只暖金色小蝶放在浅色段上，会更醒目。","和田玉碧玉 白水晶 斯里兰卡白月光石"],
    "粉祖母晶":["蜜桃粉 · 浅杏","细碎透光面","蜜桃色夹在粉水晶和黄胶花之间，能把冷粉带向暖金。可以用小颗白水晶缓一下色差。","粉水晶 黄胶花 草莓晶"],
    "黄虎眼石":["蜂蜜金 · 深棕","丝绸般的光带","把金棕色光带朝向不同的两颗分开，用南红连接。喜欢沉稳一点，就让红虎眼石占更多位置。","南红玛瑙 红虎眼石 黄胶花"],
    "红虎眼石":["赤铜 · 栗棕","明暗平行光带","用一颗金色虎眼石打亮栗棕色，邻近两颗选更深的红。细金隔片适合留在背面作呼应。","黄虎眼石 朱砂 南红玛瑙"],
    "锦鲤胶花":["橘红 · 乳白","红白交错的絮片","挑一颗红白交叠清楚的当主珠，沿两侧依次放红胶花、白水晶。颜色会从中间向外逐渐散开。","红胶花 白水晶 南红玛瑙"],
    "天河石":["薄荷蓝 · 水绿","白色带纹","浅青色顺着白纹延伸，很适合接一段白色珠子。再把一颗浓蓝放到另一端，试试不对称的排法。","绿松石 海蓝宝 白幽灵"],
    "黄水晶":["蜜黄 · 茶金","薄片冰纹","让大颗蜜黄居中，往外逐渐减小珠径。黄胶花接住暖色，白水晶给亮处留白。","黄胶花 白水晶"],
    "绿东陵":["松绿 · 银绿","密集微闪","试把三颗深绿并排，浅青放在两端。用一颗碧玉接回深色，细小的亮点更显眼。","和田玉晴水料 和田玉碧玉"],
    "黑曜石":["墨黑 · 炭灰","镜面暗波","黑色占大半圈时，给正面留一小段透白和栗红。两种亮度能衬出黑珠的轮廓。","白水晶 红虎眼石"],
    "茶晶":["茶褐 · 烟灰","烟色薄层","用两颗浅色冰纹白珠把茶色隔开，再让一线虎眼金光落在侧面。","黄虎眼石 喜马拉雅白水晶"],
    "方钠石":["靛蓝 · 雾白","斜向白脉","将白脉清晰的一颗和青金石紧挨着放。雾白的幽灵珠向外过渡，能看出两种蓝的差别。","青金石 白幽灵"],
    "月光石":["月白 · 浅蓝","蓝白浮光","可让蓝光夹在一冷一暖之间，再把两颗粉水晶移到背面，试试只留浅蓝的正面。","海蓝宝 粉水晶"],
    "石榴石":["酒红 · 黑樱桃","暗处透红","背光时酒红很深，间隔放入透亮的红胶花。旁边再补一颗与酒红接近的红棕珠。","红虎眼石 红胶花"],
    "蔷薇辉石":["玫红 · 墨黑","深色岔纹","让黑色纹路最密的部位朝外。用淡粉衬出玫红，在背面加一小段墨绿与暗线呼应。","粉水晶 和田玉碧玉"],
    "拉长石":["铅灰 · 孔雀蓝","斜向彩光","先以蓝晶石接住蓝闪，再点一颗金棕。三种光带错开，会比都朝一个方向更有变化。","蓝晶石 黄虎眼石"],
    "太阳石":["橘金 · 铜红","细片金闪","把两种橘色放在一起，一颗温润，一颗闪亮。用黄胶花把暖色慢慢带浅。","南红玛瑙 黄胶花"],
    "白纹石":["瓷白 · 石墨灰","灰黑网纹","灰线很密的白珠适合与透明珠交替。最后加一颗深蓝，让纹路集中在视线前方。","白水晶 青金石"],
    "绿幽灵":["苔绿 · 冰白","层叠山影","排一组深浅相间的山形，再从两侧接上浅青。想看清轮廓，旁边少放有细点的珠子。","白幽灵 和田玉晴水料"],
    "红玛瑙":["枣红 · 橘红","浅色横带","红色横带与虎眼石的金棕线条可以连成一段，余下用温润的柿红收住。","南红玛瑙 黄虎眼石"],
    "蓝纹玛瑙":["雾蓝 · 蓝白","波浪层纹","把细白波纹接到乳白月光，再在两边各放一颗浓蓝。浅色的间隔能显出波纹宽窄。","斯里兰卡白月光石 蓝晶石"],
    "白玛瑙":["象牙白 · 暖灰","同心条带","用两段温白把杏粉和淡青分开。珠径相同，颜色的变化会显得更轻。","和田玉晴水料 粉祖母晶"],
    "黑玛瑙":["玄黑 · 银灰","细直灰带","黑珠上的银灰细线很醒目，可以每隔三颗换一颗纯色深蓝，用透明小珠打断长线。","白水晶 青金石"],
    "葡萄石":["嫩绿 · 青柠","水雾与细点","用透明白珠打底，让浅绿色从白色里浮出来。最深的一点绿留在中间。","绿祖母晶 白水晶"],
    "萤石":["紫罗兰 · 青绿","蓝绿紫分带","一侧接紫水晶，另一侧接天河石。中间这颗的两种色带正好顺着两端的颜色走。","紫水晶 天河石"],
    "黑碧玺":["乌黑 · 钢灰","平行柱纹","选一小段蓝色丝纹紧贴黑色柱纹，白水晶只放在相反的一边，黑蓝的界线会更清楚。","蓝晶石 白水晶"],
    "橄榄石":["橄榄绿 · 黄绿","透明碎光","让黄绿由浅入深，麦芽色放在浅端，浓绿放在深端。用小珠径更容易做出细长的渐变。","黄胶花 绿祖母晶"],
    "红纹石":["覆盆子红 · 奶油白","蕾丝状层纹","把弯曲的浅色层纹留在最显眼处。两旁用雾粉和雾白，减少与条纹争抢视线的亮点。","粉水晶 白幽灵"],
    "摩根石":["桃粉 · 香槟色","清透碎冰","桃粉与浅杏之间很接近，试用一颗黄胶花把暖金带进来，保留一段近乎透明的浅粉。","粉祖母晶 黄胶花"],
    "堇青石":["蓝紫 · 灰紫","深浅蓝紫区","让蓝紫做中间色，向一端排深蓝，另一端排透紫。先把两边的深色控制在相近颗数。","蓝晶石 紫水晶"],
    "紫锂辉":["浅藕紫 · 雾粉","纵向亮纹","顺着亮纹接一对浅紫，柔和的粉色放在最外面。多留浅色能把细丝感衬出来。","粉水晶 紫祖母晶"],
    "白兔毛":["银白 · 雾灰","细密纤维","在成片的白雾之间留一颗能看穿的浅蓝，前后夹入冰纹白珠，比较细丝和裂隙的不同。","喜马拉雅白水晶 海蓝宝"],
    "白阿塞":["无色 · 银白","交错冰片","把冰片明显的珠子排在纯净白珠旁。只用一处浓蓝，透明处的边缘会更清晰。","白水晶 蓝晶石"],
    "白月光":["奶白 · 淡蓝","柔蓝光晕","用透明白珠衬着乳白，尝试在最末端加一颗杏粉，看看蓝色浮光在暖色边的变化。","粉祖母晶 白水晶"],
    "白萤石":["冰灰 · 浅紫","水平层带","让浅浅的平行带纹与深紫相连，中间穿插白色山形纹，淡灰也会有层次。","紫水晶 白幽灵"],
    "白玉髓":["乳白 · 淡灰","均匀朦胧感","用均匀乳白做整串的底，沿手腕一侧排三颗浅青，再在另一侧点一颗薄荷蓝。","天河石 和田玉晴水料"],
    "白珍珠":["暖白 · 淡金","柔和珠光","两颗浅粉夹住一颗暖白，另一端用小颗金棕衬底。亮面精简些，柔光更突出。","粉水晶 黄虎眼石"],
    "白蝶贝":["贝白 · 浅虹彩","斜向丝光","贝壳般的斜光和蓝白月光可以交替，浅蓝只点在一侧，像留了一道水面。","斯里兰卡白月光石 海蓝宝"],
    "欧泊":["乳白 · 彩色","细碎彩斑","把彩斑留在正面一两颗，两侧顺次用透明和浅杏。整串少加跳色，彩点才清楚。","白水晶 粉祖母晶"],
    "白翡翠":["青白 · 浅灰","局部青晕","先找珠子里那一点浅青，用晴水料延长这段颜色，再用一颗碧玉落下深绿。","和田玉晴水料 和田玉碧玉"],
    "和田白玉":["暖白 · 米灰","细腻柔光","暖白铺开一整段，墨绿排成一对，中间点一颗小朱红，三种实色就有了疏密。","和田玉碧玉 朱砂"],
    "白松石":["瓷白 · 沙金","浅褐网脉","以细线的沙金色挑一颗相近的黄胶花。再配网纹浓的绿松石，呼应两种线条。","黄胶花 绿松石"],
    "白珊瑚":["米白 · 灰白","蜂窝状细点","浅蓝能托起米白的细点。若想在腕间留个记号，用一颗小南红压住连接处。","海蓝宝 南红玛瑙"],
    "黑银钛":["黑灰 · 银白","银色交叉细线","明亮的银线像穿过黑色底面。深绿负责衬暗，冰白负责提亮，别把两种浅色挤在一起。","喜马拉雅白水晶 和田玉碧玉"],
    "银发晶":["银灰 · 透明","直线状银丝","把几根亮银丝对着深蓝摆。白水晶隔开相邻的银丝，光线穿过去，线条不会混成一团。","白水晶 青金石"],
    "黑水晶":["烟黑 · 透明","墨色絮团","用白色山形衬出不规则的黑雾。想把反差减小一点，在两者之间穿入透紫。","白幽灵 紫水晶"],
    "黑骨干":["银灰 · 墨黑","不规则阶梯纹","先用透白把层纹框在中间，再用红棕收边。小面积暖色足以分开黑与灰。","白水晶 红虎眼石"],
    "金运石":["煤黑 · 暗金","零散金斑","把金斑和青金石的细小金点排在一处，用虎眼石做更宽的一笔金色。","黄虎眼石 青金石"],
    "彩虹黑曜":["墨黑 · 紫绿","环状彩光","取彩光外圈的紫和内圈的绿，分别放在黑色两端。两端各一颗，已经足够鲜明。","紫龙晶 绿祖母晶"],
    "金曜石":["深黑 · 香槟金","斜面金晕","把金色光晕压在两种暖金之间。透明胶花可以多用几颗，虎眼石留一对。","黄胶花 黄虎眼石"],
    "银曜石":["碳黑 · 冷银","细密银辉","沿着银辉最亮的一侧放白幽灵，再用蓝色丝纹收住偏冷的灰调。","白幽灵 蓝晶石"],
    "冰种黑曜":["烟黑 · 浅褐","弧形暗带","深烟色透过来的棕适合与栗红相接。另一端连续排两颗白水晶，试试黑白反差。","白水晶 红虎眼石"],
    "黑透辉石":["乌绿 · 橄榄绿","深绿透光边","让最深的乌绿和碧玉相连，再接一颗亮绿。透光的边缘会让深浅更好分辨。","和田玉碧玉 绿祖母晶"],
    "黑龙晶":["铁灰 · 银灰","羽状旋丝","两种旋纹都很抢眼，隔一颗冰白再放紫龙晶。把深灰放在上方，紫色留在下方。","紫龙晶 喜马拉雅白水晶"],
    "黑极光":["黑紫 · 电光蓝","紫蓝斜光","把紫蓝斜光当成两种深色的交界。一段选蓝色丝纹，一段选透明紫色。","紫水晶 蓝晶石"],
    "黑草莓":["透灰 · 墨色","细小黑点","试着让深浅两种点状纹理隔着白珠相望。黑点做底，莓红只留两三颗。","白水晶 草莓晶"],
    "黑月光":["银灰 · 烟黑","银色弧光","浓灰到乳白之间有一道银亮的弧线。沿着弧线放一颗浅蓝光的白珠，下一颗接浓蓝。","斯里兰卡白月光石 蓝晶石"],
    "地狱海蓝":["暗海蓝 · 烟灰","深色雾层","用浅海蓝衬显烟灰的一面，再选一颗实色深蓝收尾。让它们像由岸边走向深水。","海蓝宝 青金石"],
    "黑发晶":["透明 · 墨黑","交叉黑针","细黑针相交的地方很密，前后各放一颗无色珠，墨绿只用来勾边。","白水晶 和田玉碧玉"],
    "毒液超七":["透灰 · 浓黑","团簇状暗纹","把最深的一簇黑色单独留在正面，白色山影和淡紫从两侧向外散开。","白幽灵 紫水晶"],
    "黑烟超七":["烟褐 · 深灰","烟丝与暗点","透褐的烟丝适合靠近栗棕珠。用碎冰白珠分出一处亮面，别让暗色连成整圈。","红虎眼石 喜马拉雅白水晶"],
    "黑幽灵":["透明 · 炭黑","层叠黑山形","黑白两座山影交替排开，中间隔一颗透明白珠。把纹路少的一面留在背后。","白幽灵 白水晶"],
    "黑金阿塞":["乌黑 · 淡金","金色薄片","用透亮的黄胶花接住暗底里的金片，再让红棕的光带横穿过去。","黄胶花 红虎眼石"],
    "黑金超七":["深褐 · 铜金","金棕颗粒","选同样偏铜的金棕光带，与深色颗粒成对。只加一两颗南红，暖色就很显眼。","黄虎眼石 南红玛瑙"],
    "黑金骨干":["琥珀褐 · 深黑","棱角层纹","顺着阶梯状纹路从褐色排到浅金，最后落在透明白珠上，轮廓会越来越轻。","黄胶花 白水晶"],
    "黑闪灵":["冰白 · 炭灰","零星暗片","先排一段近乎无色的白珠，再用暗片引出紫龙晶。细小黑点让浓紫不会突然出现。","白水晶 紫龙晶"],
    "灰月光":["雾灰 · 冷蓝","蓝色光斑","让灰月光、白月光和浅海蓝按深浅轮换。把明亮的蓝光集中在手背一侧。","斯里兰卡白月光石 海蓝宝"],
    "黄碧玺":["浅金 · 蜜黄","细长金纹","细长的暖金纹比起碎片更有方向感。旁边用胶花打散线条，浅青收掉一部分暖意。","黄胶花 和田玉晴水料"],
    "黄萤石":["蛋黄 · 奶白","平直浅带","乳白条带向一侧延伸到雾白色，另一侧用金棕加深。两颗黄珠就能成为中心。","白幽灵 黄虎眼石"],
    "利比亚陨石":["麦秆黄 · 透明","气泡状小点","选一边放透明珠，另一边放金黄碎片。浅麦色里的小点适合靠近干净的实色面。","白水晶 黄胶花"],
    "柠檬黄晶":["明黄 · 柠檬色","亮黄冰片","给薄荷蓝里加几颗鲜亮的黄，隔着透明白珠，两种清爽颜色不会挤在同一处。","天河石 白水晶"],
    "金葡萄":["黄绿 · 浅金","朦胧色团","在青与金之间留两颗黄绿色。用相近的通透感把冷暖两段慢慢接起来。","和田玉晴水料 黄胶花"],
    "黄阿塞":["冰白 · 香槟金","浅金冰面","冰白和香槟色都有细碎亮面，选一颗偏暖的杏粉，作为两段碎光的停顿。","喜马拉雅白水晶 粉祖母晶"],
    "橙黄水晶":["蜜橙 · 金黄","橙色透光块","橙黄是从柿红过渡到蜜金的好位置。放两颗在中间，两端各留三颗暖色。","南红玛瑙 黄胶花"],
    "黄塔晶":["琥珀黄 · 焦糖色","塔形深纹","把一高一低的两种山形排成一对，金棕光带放在最外侧，能让轮廓看得更清。","白幽灵 黄虎眼石"],
    "黄托帕":["麦芽糖色 · 金棕","透亮折光面","金棕与麦芽色相近，透明感很不一样。让一颗白珠把两种光泽隔开，再试试相邻。","黄虎眼石 白水晶"],
    "黄兔毛":["浅金 · 白雾","柔软金丝","让细密的金丝连上一段冰白，再加一点浅杏，整串像罩了一层很薄的暖光。","喜马拉雅白水晶 粉祖母晶"],
    "金发晶":["透明 · 亮金","直线金针","把细金针集中在手背正面，向两边逐渐换成碎金和无色。线条从密到疏更有层次。","黄胶花 白水晶"],
    "钛晶":["金黄 · 浅褐","宽束金线","宽金线与虎眼石的光带平行时很醒目，穿一颗青金石打断连续的亮色。","黄虎眼石 青金石"],
    "铜发晶":["蜜茶 · 赤铜","铜红交叉线","把赤铜针线夹在同色的光带和碎片之间。三种纹理在同一色系里各有轻重。","红虎眼石 红胶花"],
    "黄幽灵":["冰白 · 金黄","黄色山影","先把金色山影靠近白色山影，再加两颗碎金。清晰的线逐渐散成细点。","白幽灵 黄胶花"],
    "黄玛瑙":["琥珀黄 · 乳白","弧状宽带","用透明白珠延续玛瑙的浅色弧线，在另一边加一颗更深的金棕压住亮黄。","黄虎眼石 白水晶"],
    "蜜蜡":["蜂蜜色 · 橙黄","浑厚暖色面","两颗温暖的蜜色夹一颗墨绿，外侧再排橘红。实色多时，把主珠留大一号。","南红玛瑙 和田玉碧玉"],
    "黄龙玉":["姜黄 · 暖白","零散浅色晕","沿着黄珠里的浅色晕染，接上柔和的雾白。再留一点水绿，颜色轻而清楚。","和田玉晴水料 白幽灵"],
    "黄方解石":["淡黄 · 米白","半透明横纹","米白横纹靠近白色山形，浅黄色块靠近金黄碎片，浅色也能排出前后顺序。","白幽灵 黄胶花"],
    "橙月光":["桃橙 · 浅蓝","珍珠状蓝晕","一侧是接近桃橙的杏粉，另一侧接蓝光月白。让冷暖两色在浮光里相遇。","粉祖母晶 斯里兰卡白月光石"],
    "红东陵玉":["砖红 · 铜红","砂粒微闪","把细小闪点穿进一段柿红里，再在结尾放一颗金棕珠，让光泽由点变成一线。","南红玛瑙 黄虎眼石"],
    "橙红石榴":["血橙 · 赤褐","橙红碎光","深处像橙皮，亮处近似果肉。用实色的南红托底，锦鲤胶花只铺开一小段。","南红玛瑙 锦鲤胶花"],
    "绿兔毛":["草绿 · 透明","细密浅绿丝","让纤细的浅绿色从透明白珠过渡到晴水的雾面。主珠留大一点，丝状感会更明显。","白水晶 和田玉晴水料"],
    "绿发晶":["冷绿 · 深青","交叉绿针","交错的深绿针线放在透明珠之间，再给外围加两颗翠绿，线条和色块就分开了。","绿祖母晶 白水晶"],
    "绿草莓":["浅绿 · 冰白","苔绿小点","细小的苔绿点像落在冰面上。试着用一对晴水料垫底，接一颗饱满的翠绿。","和田玉晴水料 绿祖母晶"],
    "绿萤石":["薄荷绿 · 湖绿","宽窄平行色带","同样有浅色条带的天河石接在两端，白色山形放在侧面，保留绿色条纹的方向感。","天河石 白幽灵"],
    "绿水晶":["鲜绿 · 浅黄绿","明亮冰面","一两颗透亮鲜绿就能点亮整段白珠。喜欢清新的黄绿时，加一点点麦芽金。","黄胶花 白水晶"],
    "绿碧玺":["冷翠 · 墨绿","平行深绿丝","纵向丝线与蓝晶石放在一起很和谐，碧玉接在较深的一端，让浓色有个停顿。","蓝晶石 和田玉碧玉"],
    "绿玉髓":["苹果绿 · 浅青","均匀柔光","鲜亮的浅绿可以减到三颗，夹在大片雾白之间，再用一颗浅粉添一点暖色。","白幽灵 粉水晶"],
    "东陵玉":["灰绿 · 鼠尾草绿","银色砂点","浅灰绿的银点很细，适合与素面晴水交替。背面连排三颗深绿，整串更沉静。","和田玉晴水料 和田玉碧玉"],
    "绿方解":["豆绿 · 奶白","波浪白纹","让柔和的波浪纹过渡到白色带纹，再用透白隔开，清楚地看见两种绿的冷暖。","白水晶 天河石"],
    "孔雀石":["墨绿 · 翠绿","弧形同心纹","一颗弧纹清楚的孔雀石就能成为主角。深绿压低背景，金棕小珠给弧线描边。","和田玉碧玉 黄虎眼石"],
    "绿虎眼":["深绿 · 黄绿","明亮横向光带","金色和黄绿色的光带错开半个方向，在远端放碧玉，明暗便集中在一处。","黄虎眼石 和田玉碧玉"],
    "绿锂云母":["灰绿 · 银绿","碎片状亮面","雾绿做一圈柔和的底，银绿色碎片集中放在中段。用一颗白水晶接回浅色。","和田玉晴水料 白水晶"],
    "透辉石":["深翠 · 近黑","边缘透绿","深翠中央近黑，边缘透绿。用较浅的翠绿承接边缘，再用碎冰白珠提亮一侧。","绿祖母晶 喜马拉雅白水晶"],
    "祖母绿":["冷翠 · 蓝绿","浓绿碎面","把这颗偏蓝的绿放在天河石与无色珠之间，清凉的浅蓝能衬出绿色的深度。","白水晶 天河石"],
    "翠榴石":["苗绿 · 黄绿","明暗碎光","从小颗亮黄开始，接上鲜亮的黄绿，收在沉稳翠绿处。浅色一边可以多排几颗。","黄胶花 绿祖母晶"],
    "翡翠":["凝白 · 翠绿","云团状绿斑","把白底里最浓的翠色转到正中，两旁从水绿逐渐排到墨绿，白色的留白自然显出来。","和田玉晴水料 和田玉碧玉"],
    "绿龙晶":["墨绿 · 银青","旋卷纤维","墨绿搭配银青旋丝时，保留一段光滑的深色。另一侧用白幽灵接出浅色的层次。","和田玉碧玉 白幽灵"],
    "沙弗莱":["青翠 · 松绿","通透晶面","让亮绿从几颗碧玉中间透出来，远处点两颗金黄小珠，绿色会更鲜明。","和田玉碧玉 黄胶花"],
    "金绿石":["橄榄绿 · 金黄","竖向亮带","竖向光带适合与金棕横带错开。其余位置只用浅青，正面的两束光会很清楚。","黄虎眼石 和田玉晴水料"],
    "捷克陨石":["苔绿 · 深橄榄绿","深色凹点纹","在暗绿细点旁放一颗光面金棕，一颗透白。三种不同光泽能让深绿不显沉闷。","黄虎眼石 白水晶"],
    "岫玉":["黄绿 · 嫩青","浅色雾带","提取浅青中的黄调，接一点淡金。大半圈用柔和的晴水，保留整串的轻盈感。","和田玉晴水料 黄胶花"],
    "冰粉晶":["水粉 · 冰白","浅粉冰纹","在一圈很淡的粉里只换两颗草莓晶。透白留在红点密的一边，粉色会更清爽。","白水晶 草莓晶"],
    "樱花玛瑙":["杏粉 · 奶白","花团状白斑","先把花团清晰的一颗置于中心，浅杏和雾白各一对，顺着花团的两种颜色排开。","粉祖母晶 白幽灵"],
    "粉白幽":["珠灰 · 淡粉","灰粉山形","试试先排白色山影，再排浅粉山影，最外面用无纹的柔粉收边。","白幽灵 粉水晶"],
    "粉幽灵":["豆沙粉 · 灰白","粉红叠层","豆沙色的山脊需要浅色衬底。两边以粉水晶打底，一颗杏色小珠就能拉出冷暖。","粉水晶 粉祖母晶"],
    "粉月光":["桃粉 · 淡蓝","斜向蓝白晕","把蓝色浮光交替排在两种底色上。雾粉填在空隙中，冷光会随着珠子的间隔出现。","斯里兰卡白月光石 粉水晶"],
    "莫粉":["灰粉 · 浅玫瑰","雾面细裂","灰调的粉色很适合做大面积底色。将浅杏粉两两相邻，再用一颗透明小珠隔开。","粉祖母晶 白水晶"],
    "粉欧泊":["珊瑚粉 · 乳白","柔和色层","把较实的粉与半透的粉相间排列，在浅色一边留一点莓红，像花瓣上的小斑点。","粉水晶 草莓晶"],
    "星光粉":["蔷薇粉 · 银白","星芒状亮线","星形亮线留给正面的一颗就够了。透明白珠放在两侧，外圈用素粉，不再添强光带。","粉水晶 白水晶"],
    "马粉":["浓粉 · 玫红","深浅粉云","让粉色由浓到浅，成对的草莓晶放在最浓的一端，杏粉色放在最浅的一端。","草莓晶 粉祖母晶"],
    "粉玉髓":["糖粉 · 乳白","细腻色面","整段温润粉色中点一抹浅青，再用雾粉把两种实色隔开，色彩会比较柔和。","粉水晶 和田玉晴水料"],
    "粉烟超七":["烟粉 · 赤褐","深色细碎点","用红棕回应粉色里的暗点，再把偏淡的桃粉挪到侧面，让亮面靠近皮肤。","粉祖母晶 红虎眼石"],
    "粉兔毛":["透粉 · 玫瑰色","细柔粉丝","把白水晶、淡粉丝和雾粉连排三颗，可以看到透明度慢慢降低，线条也融进粉色里。","白水晶 粉水晶"],
    "蔷薇石":["桃红 · 灰黑","不规则深纹","用墨绿呼应深色岔纹，浅粉留在邻近的另一边。深色只放一两颗就能压住桃红。","和田玉碧玉 粉水晶"],
    "红超七":["透明 · 赤红","密集红片","一颗碎片密的，一颗红点稀的，中间穿入透明珠。两种红色从远处就能分清。","红胶花 白水晶"],
    "红发晶":["铜红 · 透白","长直红针","细长红针与栗红光带同向时，像一条逐渐变宽的线。把它们放在白珠之间试试。","红虎眼石 白水晶"],
    "红兔毛":["铁锈红 · 冰白","絮状红丝","一侧选细密的冰纹白珠，另一侧选大片红胶花。中间这团细丝正好衔接两种纹理。","红胶花 喜马拉雅白水晶"],
    "红锂云母":["浆果红 · 浅银","片状亮斑","用莓红的小点陪衬银白亮片，再加一段安静的雾粉。这样闪亮的部分只落在一侧。","草莓晶 粉水晶"],
    "红碧玺":["覆盆子红 · 深粉","平行红色带","选几颗浅粉和两颗草莓晶，把最浓的一段红色夹在中间，像果汁从深到浅晕开。","粉祖母晶 草莓晶"],
    "金草莓":["香槟金 · 杏粉","金色细籽","让细小金点落在杏粉与浅金之间。颗数稍多也很轻盈，适合把整圈排成暖淡色。","黄胶花 粉祖母晶"],
    "金太阳":["橙红 · 赤金","密集铜金闪","金色亮片已经很密，贴近一段素净的柿红，再从另一端抽出一条虎眼金线。","南红玛瑙 黄虎眼石"],
    "红幽灵":["铁红 · 透明","叠层红山形","让铁红山形与白色山形隔珠相对。红胶花的碎点沿两边排开，像山影慢慢散去。","红胶花 白幽灵"],
    "红玉髓":["蜜橘红 · 赤红","均匀透红面","把两颗透橘红夹在较实的南红中间，留一处透明白珠。相似的红会透出不同亮度。","南红玛瑙 白水晶"],
    "玻利维亚紫":["晶紫 · 蜂蜜金","局部黄紫分区","两种颜色在珠子边缘交界。把露出金色的一侧接向黄胶花，另一侧续上清透紫色。","紫水晶 黄胶花"],
    "巴西紫":["葡萄紫 · 浅藤紫","渐变色块","从最深的一颗开始，沿两侧加浅紫，最后合在无色白珠处。试着只保留三档深浅。","紫祖母晶 白水晶"],
    "乌拉圭紫":["深葡萄紫 · 黑紫","浓紫透光边","让浓紫分布在银白旋纹两边，再用小颗月光石隔开。深色边缘会多出一点蓝光。","紫龙晶 斯里兰卡白月光石"],
    "薰衣草紫":["雾紫 · 冰白","浅紫冰层","淡粉、浅紫和雾白都很轻，试把浅紫成组排列，在每组尾端只加一颗粉色。","白幽灵 粉水晶"],
    "梦幻紫":["葡萄紫 · 乳白","折角白色带","将折角白纹朝向正面，旁边接一颗没有白带的透紫。另一侧用白色山形呼应折角。","紫水晶 白幽灵"],
    "紫玉髓":["藕紫 · 淡灰","均匀淡紫面","细腻的浅藕色适合连排，碎冰纹与浅紫雾面则成对出现。硬朗和柔和的光泽会彼此衬托。","紫祖母晶 喜马拉雅白水晶"],
    "紫玉晶":["深紫 · 亮紫","丝状亮纹","把不同方向的紫色丝纹拆开，中间换一颗柔和杏粉，两端的旋纹就更容易看清。","紫龙晶 粉祖母晶"],
    "紫萤石":["深紫 · 薄荷绿","宽幅双色带","绿色带一侧放浅青，紫色带一侧放葡萄紫。连接处用同样大小的珠子，不必再加隔珠。","紫水晶 天河石"],
    "紫牙乌石榴":["紫酒红 · 黑樱桃","暗色红光","压暗的酒红适合衬一小点鲜朱红，再加两颗莓红碎点，在明暗之间留个台阶。","草莓晶 朱砂"],
    "紫阿塞":["冰紫 · 浅丁香","片状浅紫雾","冰紫靠近透白时几乎融进去，挪到浅藕紫旁就能看见细碎的透光面。两种排法都值得试。","白水晶 紫祖母晶"],
    "紫发晶":["淡紫 · 深紫","交错紫针","紫针清楚的一颗放在浅色段上，浓紫留给另一半圈。冰纹白珠能把两者衔接起来。","紫水晶 喜马拉雅白水晶"],
    "紫幽灵":["浅紫 · 深莓紫","紫色山脊","一边放同样层叠的白色山脊，另一边放流动的紫色旋纹。相近的颜色也能排出动静。","白幽灵 紫龙晶"],
    "紫黄晶":["紫罗兰 · 金黄","双色分界","用这颗双色珠连接一段蜜黄与一段葡萄紫。两种颜色相遇处，选通透感接近的珠子。","黄胶花 紫水晶"],
    "紫锂云母":["灰紫 · 银白","薄片微光","灰紫里的银亮碎片适合靠近柔和蓝光。让中间一段颜色偏淡，纹理看得更清楚。","紫祖母晶 斯里兰卡白月光石"],
    "紫翡翠":["芋紫 · 奶白","团状浅紫云","雾紫和水绿都带一点白。先把两色相邻，再加入一颗透一点的浅紫，比较哪种过渡更自然。","紫祖母晶 和田玉晴水料"],
    "紫方钠":["蓝紫 · 亮白","不规则白脉","用一段有方向的蓝色丝纹衬出交错白线。让一颗透明白珠靠在白脉最宽的一侧。","蓝晶石 白水晶"],
    "紫月光":["淡紫 · 天蓝","雾面蓝晕","从偏白的蓝光一路排到浅紫的蓝光，再用一颗透明紫收住，光泽和色调会分两步改变。","斯里兰卡白月光石 紫水晶"],
    "俱舒来":["紫红 · 深紫","浓淡紫斑","浓紫中心很有分量。用银白旋纹作边，外面接两颗雾粉，能照出紫里偏红的一面。","紫龙晶 粉水晶"],
    "紫粉超七":["浅紫 · 玫红","玫色小片","让浅粉去接玫红的小片，透紫去接底色。中间用两颗小珠，颜色的变化会更细。","粉祖母晶 紫水晶"],
    "紫超七":["深紫 · 烟灰","烟雾与亮点","把烟灰感最重的一颗置于浅紫之间，再加入透明白珠。明亮的背景能托出深色里的碎光。","紫水晶 白水晶"],
    "蓝绿晶":["孔雀蓝 · 海绿","透明色层","浅蓝放在一边，湖绿放在另一边。蓝绿交叠的一颗刚好把两种水色连起来。","海蓝宝 绿祖母晶"],
    "蓝萤石":["深湖蓝 · 水绿","蓝绿色带","顺着带纹的深浅在一端加薄荷蓝，另一端接靛青，让深色只占手背的小半圈。","天河石 蓝晶石"],
    "蓝碧玺":["深青蓝 · 湖蓝","绿蓝纵纹","两种蓝色丝纹可以成对排，浅海蓝则每次穿入两颗，在深色之间空出一小段清亮。","蓝晶石 海蓝宝"],
    "蓝发晶":["灰蓝 · 靛青","蓝色交叉针","浅灰底上的长蓝针适合夹在冰白和浓蓝之间，透明感会顺着针线慢慢加深。","喜马拉雅白水晶 蓝晶石"],
    "蓝玛瑙":["蓝灰 · 雾白","波浪细线","连排三颗细波纹，雾白放在两端，再用浅青带色的小珠接回去，像水面的涟漪。","白幽灵 天河石"],
    "蓝兔毛":["晴蓝 · 浅白","云絮状蓝丝","水蓝色的细丝很轻，靠近海蓝宝时连成一片。用一颗透明珠将两组蓝色隔开。","海蓝宝 白水晶"],
    "蓝托帕":["亮湖蓝 · 冰蓝","清透折光面","一颗明亮的湖蓝加两颗浅水蓝就足够，剩下用透明白珠，视线会停在蓝色最浓的地方。","海蓝宝 白水晶"],
    "蓝针":["冰白 · 钴蓝","稀疏长蓝针","把线条最清楚的蓝针放在白珠中。手背另一端再落一颗群青，像是从细线里取出一块蓝。","白水晶 青金石"],
    "蓝月光":["雾白 · 亮蓝","冷蓝浮光","先把两种浮光相近的月白珠错开，浅海蓝填在中间。留意两侧蓝色边缘的变化。","海蓝宝 斯里兰卡白月光石"],
    "天使石":["粉蓝 · 乳白","细腻柔雾","柔和的粉蓝适合与雾白交替。把很浅的粉色加在蓝珠旁边，试一段低对比的冷暖变化。","粉水晶 白幽灵"],
    "蓝方解石":["天青 · 乳白","斜向白纹","让不规则的白纹从雾白里延续到浅蓝。透一点的海蓝宝放在最外面，蓝色会更轻。","白幽灵 海蓝宝"],
    "蓝东陵玉":["牛仔蓝 · 银灰","星砂细闪","银色细点靠近碎冰白时更明显。深蓝丝纹留在背面，转动时会看到不同的蓝。","蓝晶石 喜马拉雅白水晶"],
    "异极矿":["天蓝 · 白色","云团白斑","让白色云团挨着透亮的白珠，再放一颗有网纹的绿松石，白斑和深线各自清楚。","白水晶 绿松石"],
    "蓝磷辉":["海蓝 · 深青","亮蓝碎面","由浅海蓝往深青排，最后用一颗色面扎实的群青压住尾端，保留中段细碎的亮光。","海蓝宝 青金石"],
    "海纹石":["潟湖蓝 · 沙白","白色水网","浅色水网旁边适合放两颗透明珠，接上一段天河石，让浅蓝里的白线慢慢变细。","天河石 白水晶"],
    "苏打石":["牛仔蓝 · 米白","分叉浅色脉","沿着细白岔纹放上白幽灵。远端再补浓蓝，像给靛青色的石面留了一道浅色缝隙。","青金石 白幽灵"],
    "蓝虎眼":["藏蓝 · 钢蓝","丝状蓝光带","让深蓝光带和靛蓝丝纹连成一段，在对面点一颗暖金虎眼。冷暖两束光各有位置。","蓝晶石 黄虎眼石"],
    "坦桑石":["矢车菊蓝 · 蓝紫","蓝紫碎光","把偏蓝的紫和偏紫的蓝排在一起，再用一颗坦桑色小珠做连接，深色也能渐变。","紫水晶 蓝晶石"],
    "蓝纹方钠":["钴蓝 · 雪白","斜向宽白带","借一颗雾白延长斜带，再让实色群青截住它。白色尽量集中在同一段。","白幽灵 青金石"],
    "蓝砂石":["午夜蓝 · 银蓝","密集星点","把银蓝细点和群青里的小金点放在一起，用透明珠分开两段夜色，远看好像两小片星空。","青金石 白水晶"],
    "深蓝月光":["墨蓝 · 电光蓝","深底蓝晕","一边接深蓝丝纹，另一边用乳白的蓝晕作对照。深底与浅底上的浮光各有亮处。","蓝晶石 斯里兰卡白月光石"],
    "彼得石":["深海蓝 · 赭金","交错绸缎纹","取一颗有赭色的蓝珠放在正中，两边沿着纹路接上蓝丝与金棕光带，像两股线交织。","黄虎眼石 蓝晶石"],
    "蓝铜矿":["群青 · 孔雀绿","蓝绿岛状斑","把孔雀绿的斑块与绿松石相接，深蓝一侧留给青金石。转半圈就能换一种主色。","绿松石 青金石"]
  };
  class CrystalApp {
    constructor() {
      this.state = {
        source: "zodiac",
        selections: {
          zodiac: null,
          element: null,
          mbti: null,
          issue: [],
        },
        result: null,
        detailId: "amethyst",
        view: "home",
        library: {
          scope: "featured",
          search: "",
          color: "all",
          feature: "all",
          scene: "all",
          budget: "all",
        },
        favorites: this.loadStringList("crystal-favorites-v1"),
        recent: this.loadStringList("crystal-recent-v1"),
        wristCm: this.loadWristSize(),
        portrait: {
          step: 0,
          favorites: [],
          zodiac: null,
          element: null,
          mbti: null,
          result: null,
        },
        purchaseRecipe: null,
        studio: {
          selectedStoneId: "amethyst",
          selectedSize: 8,
          search: "",
          beads: this.loadStudio(),
          selectedBeadIndex: null,
          editorOpen: false,
          picker: {
            tab: "stone",
            search: "",
            color: "all",
          },
        },
      };
      this.braceletHits = new WeakMap();
      this.crystalImages = new Map();
      this.imageRedrawQueued = false;
      this.toastTimer = null;
      this.dragIndex = null;
      this.dom = this.collectDom();
      this.bindEvents();
      this.initJournal();
      this.renderSourceChoices();
      this.renderStonePicker();
      this.renderLibraryFilters();
      this.renderCrystalIndex();
      this.dom.catalogCount.textContent = `${CRYSTALS.length} 种成品水晶珠`;
      this.selectCrystalDetail("amethyst");
      this.renderStudio();

      this.renderImageCredits();

      this.observeCanvases();
      this.renderShopLinks();
      this.renderProfile();
      this.openRoute();
    }

    loadStringList(key) {
      try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
      } catch {
        return [];
      }
    }

    saveStringList(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage is optional; the live state remains available for this session.
      }
    }

    loadWristSize() {
      const value = Number(readLocal("crystal-wrist-size-v1",16));
      return Number.isFinite(value) && value >= 12 && value <= 24 ? value : 16;
    }

    saveWristSize(value) {
      this.state.wristCm = value;
      try {
        localStorage.setItem("crystal-wrist-size-v1", String(value));
      } catch {
        // Storage is optional; the live state remains available for this session.
      }
    }

    collectDom() {
      return {
        nav: document.getElementById("main-nav"),
        navButtons: [...document.querySelectorAll(".nav-button")],
        views: [...document.querySelectorAll("[data-view-panel]")],
        sourceTabs: [...document.querySelectorAll(".source-tab")],
        sourceTitle: document.getElementById("source-title"),
        sourceCopy: document.getElementById("source-copy"),
        choiceArea: document.getElementById("choice-area"),
        selectionNote: document.getElementById("selection-note"),
        analyzeButton: document.getElementById("analyze-button"),
        analyzeLabel: document.getElementById("analyze-label"),
        engineStatus: document.getElementById("engine-status"),
        emptyResult: document.getElementById("empty-result"),
        resultPanel: document.getElementById("result-panel"),
        resultContent: document.getElementById("result-content"),
        resultMatchLabel: document.getElementById("result-match-label"),
        resultBracelet: document.getElementById("result-bracelet"),
        primaryName: document.getElementById("primary-crystal-name"),
        primaryEn: document.getElementById("primary-crystal-en"),
        primaryMeaning: document.getElementById("primary-crystal-meaning"),
        primaryTags: document.getElementById("primary-crystal-tags"),
        recipeStrip: document.getElementById("recipe-strip"),
        purchasePlan: document.getElementById("purchase-plan"),
        resultStoreMatch: document.getElementById("result-store-match"),
        resultEnergyChart: document.getElementById("result-energy-chart"),
        energyDominantLabel: document.getElementById("energy-dominant-label"),
        ritualList: document.getElementById("ritual-list"),
        quoteText: document.getElementById("quote-text"),
        quoteAuthor: document.getElementById("quote-author"),
        copyResultButton: document.getElementById("copy-result-button"),
        copyPurchaseButton: document.getElementById("copy-purchase-button"),
        purchaseResultButton: document.getElementById("purchase-result-button"),
        useRecipeButton: document.getElementById("use-recipe-button"),
        rerollButton: document.getElementById("reroll-button"),
        sizeSelector: document.getElementById("size-selector"),
        studioPickerPanel: document.querySelector(".studio-picker-panel"),
        stoneSearch: document.getElementById("stone-search"),
        stonePicker: document.getElementById("stone-picker"),
        selectedSizeReadout: document.getElementById("selected-size-readout"),
        addBeadButton: document.getElementById("add-bead-button"),
        studioBracelet: document.getElementById("studio-bracelet"),
        studioCanvasEmpty: document.getElementById("studio-canvas-empty"),
        beadCount: document.getElementById("bead-count"),
        compositionStats: document.getElementById("composition-stats"),
        braceletPrice: document.getElementById("bracelet-price"),
        braceletPriceNote: document.getElementById("bracelet-price-note"),
        studioEnergyChart: document.getElementById("studio-energy-chart"),
        studioEnergyLabel: document.getElementById("studio-energy-label"),
        sequenceList: document.getElementById("sequence-list"),
        beadEditor: document.getElementById("bead-editor"),
        editorStoneName: document.getElementById("editor-stone-name"),
        editorSize: document.getElementById("editor-size"),
        removeBeadButton: document.getElementById("remove-bead-button"),
        moveBeadLeft: document.getElementById("move-bead-left"),
        moveBeadRight: document.getElementById("move-bead-right"),
        insertBeadLeft: document.getElementById("insert-bead-left"),
        insertBeadRight: document.getElementById("insert-bead-right"),
        closeBeadEditor: document.getElementById("close-bead-editor"),
        clearBraceletButton: document.getElementById("clear-bracelet-button"),
        copyBraceletButton: document.getElementById("copy-bracelet-button"),
        crystalIndex: document.getElementById("crystal-index"),
        catalogCount: document.getElementById("catalog-count"),
        detailGemCanvas: document.getElementById("detail-gem-canvas"),
        detailName: document.getElementById("detail-name"),
        detailEn: document.getElementById("detail-en"),
        detailMeaning: document.getElementById("detail-meaning"),
        detailTags: document.getElementById("detail-tags"),
        detailEmotion: document.getElementById("detail-emotion"),
        detailElement: document.getElementById("detail-element"),
        detailGallerySection: document.getElementById("detail-gallery-section"),
        detailGallery: document.getElementById("detail-gallery"),
        detailEnergyChart: document.getElementById("detail-energy-chart"),
        detailRitual: document.getElementById("detail-ritual"),
        addDetailButton: document.getElementById("add-detail-to-bracelet"),
        shareDetailButton: document.getElementById("share-detail-button"),
        favoriteDetailButton: document.getElementById("favorite-detail-button"),
        detailCare: document.getElementById("detail-care"),
        detailPairing: document.getElementById("detail-pairing"),
        detailSizeNote: document.getElementById("detail-size-note"),
        detailPriceRange: document.getElementById("detail-price-range"),
        detailNaturalNote: document.getElementById("detail-natural-note"),
        detailPurchaseButton: document.getElementById("detail-purchase-button"),
        librarySearch: document.getElementById("library-search"),
        libraryScope: document.getElementById("library-scope"),
        libraryColorFilter: document.getElementById("library-color-filter"),
        libraryFeatureFilter: document.getElementById("library-feature-filter"),
        librarySceneFilter: document.getElementById("library-scene-filter"),
        libraryBudgetFilter: document.getElementById("library-budget-filter"),
        libraryResultNote: document.getElementById("library-result-note"),
        wristSizeInput: document.getElementById("wrist-size-input"),
        wristResult: document.getElementById("wrist-result"),
        shareResultButton: document.getElementById("share-result-button"),
        shareModal: document.getElementById("share-modal"),
        shareImage: document.getElementById("share-image"),
        closeShareButton: document.getElementById("close-share-button"),
        downloadShareImage: document.getElementById("download-share-image"),
        purchaseModal: document.getElementById("purchase-modal"),
        closePurchaseButton: document.getElementById("close-purchase-button"),
        purchaseSummary: document.getElementById("purchase-summary"),
        purchaseCopyButton: document.getElementById("purchase-copy-button"),
        purchaseShareButton: document.getElementById("purchase-share-button"),
        purchaseStoreMatches: document.getElementById("purchase-store-matches"),
        purchaseShopLinks: document.getElementById("purchase-shop-links"),
        profileShopLinks: document.getElementById("profile-shop-links"),
        profileFavoriteCount: document.getElementById("profile-favorite-count"),
        profileRecentCount: document.getElementById("profile-recent-count"),
        profileBeadCount: document.getElementById("profile-bead-count"),
        profileResultNote: document.getElementById("profile-result-note"),
        profileFavoriteNote: document.getElementById("profile-favorite-note"),
        favoriteCrystalList: document.getElementById("favorite-crystal-list"),
        recentCrystalList: document.getElementById("recent-crystal-list"),
        profileStartTest: document.getElementById("profile-start-test"),
        profileOpenStudio: document.getElementById("profile-open-studio"),
        clearRecentButton: document.getElementById("clear-recent-button"),
        beadActionPopover: document.getElementById("bead-action-popover"),
        beadActionAdd: document.getElementById("bead-action-add"),
        beadActionDelete: document.getElementById("bead-action-delete"),
        beadPickerModal: document.getElementById("bead-picker-modal"),
        closeBeadPicker: document.getElementById("close-bead-picker"),
        beadPickerTabs: document.getElementById("bead-picker-tabs"),
        beadPickerToolbar: document.getElementById("bead-picker-toolbar"),
        beadPickerSearch: document.getElementById("bead-picker-search"),
        beadPickerColor: document.getElementById("bead-picker-color"),
        beadPickerGrid: document.getElementById("bead-picker-grid"),
        openPortraitButton: document.getElementById("open-portrait-button"),
        portraitModal: document.getElementById("portrait-modal"),
        closePortraitButton: document.getElementById("close-portrait-button"),
        portraitStepTitle: document.getElementById("portrait-step-title"),
        portraitStepCopy: document.getElementById("portrait-step-copy"),
        portraitProgressBar: document.getElementById("portrait-progress-bar"),
        portraitBody: document.getElementById("portrait-body"),
        portraitPrevButton: document.getElementById("portrait-prev-button"),
        portraitNextButton: document.getElementById("portrait-next-button"),
        imageCreditsList: document.getElementById("image-credits-list"),
        toast: document.getElementById("toast"),
      };
    }

    loadStudio() {
      try {
        const raw = JSON.parse(localStorage.getItem("crystal-studio-v3") || "null");
        if (validBeads(raw)) {
          return raw;
        }
      } catch {
        // A disabled or full storage layer should not block the app.
      }
      return sampleLook(lookbook[0],this.loadWristSize(),6);
    }

    initJournal(){
      this.folioIndex=0;
      this.compareIds=[];
      this.undoStack=[];this.redoStack=[];
      this.studioTool="pick";this.currentGroup="stone";
      const saved=readLocal(worksKey,[]);
      this.works=Array.isArray(saved)?saved.map(safeRecord).filter(Boolean):[];
      const draft=readLocal(draftKey,{});
      this.ground=bgIndex(draft.bg);
      this.ease=[2,6,10].includes(draft.ease)?draft.ease:6;
      this.draftTitle=typeof draft.name==="string"?draft.name.slice(0,20):"我的手链";
      this.currentId=this.works.find(w=>w.id===draft.id)?.id||null;
      vary(this.state.studio.beads);
      this.head=this.snapshot();
      this.compact=matchMedia("(max-width: 760px)");
      this.compact.addEventListener?.("change",()=>this.moveSummary());
      this.moveSummary();
      el("folio-rail").innerHTML=lookbook.map((book,i)=>`<button class="folio-choice" data-folio="${i}" type="button" style="--tone:${book.tone}">
        <img src="./assets/thumb-${book.file}.webp" alt=""><span><strong>${book.name}</strong><small>${book.caption}</small></span></button>`).join("");
      el("bench-looks").innerHTML=lookbook.map((book,i)=>`<button data-try="${i}" type="button"><img src="./assets/thumb-${book.file}.webp" alt=""><span>${book.name}</span></button>`).join("");
      const chosen=["红胶花","草莓晶","粉水晶","紫龙晶","蓝晶石","天河石","和田玉晴水料","黄虎眼石","南红玛瑙","白幽灵"];
      el("material-ribbon").innerHTML=chosen.map(name=>{
        const item=getCore(name);
        return `<button type="button" data-gem="${item.id}">${this.gemThumbMarkup(item)}<span>${shortName(name)}</span></button>`;
      }).join("");
      document.querySelector(".brand").onclick=e=>{e.preventDefault();this.switchView("home")};
      document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>this.switchView(n.dataset.go));
      document.querySelectorAll("[data-folio]").forEach(n=>n.onclick=()=>this.showFolio(+n.dataset.folio));
      document.querySelectorAll("[data-page]").forEach(n=>n.onclick=()=>this.showFolio(this.folioIndex+Number(n.dataset.page)));
      document.querySelectorAll("[data-try]").forEach(n=>n.onclick=()=>this.applyLook(+n.dataset.try));
      document.querySelectorAll("[data-close]").forEach(n=>n.onclick=()=>n.closest("dialog").close());
      document.querySelectorAll(".work-dialog").forEach(n=>n.addEventListener("click",e=>{if(e.target===n){
        const box=n.getBoundingClientRect();
        if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)n.close();
      }}));
      document.addEventListener("click",e=>{
        const gem=e.target.closest("[data-gem]");
        if(gem){
          const parent=gem.closest("dialog");
          if(parent)parent.close();
          this.goToStone(gem.dataset.gem);
        }
      });
      swipe(document.querySelector(".folio-photo"),delta=>this.showFolio(this.folioIndex+delta));
      el("try-folio").onclick=()=>this.applyLook(this.folioIndex);
      el("try-violet").onclick=()=>this.applyLook(0);
      el("open-photo").onclick=()=>{
        const book=lookbook[this.folioIndex];
        el("photo-title").textContent=book.name;
        el("photo-body").innerHTML=`<img alt="${book.caption}" src="${photoFor(book)}">`;
        el("photo-dialog").showModal();
      };
      el("continue-studio").onclick=()=>this.switchView("studio");
      el("home-portrait").onclick=()=>this.openPortrait();
      el("expand-design").onclick=()=>{
        el("photo-title").textContent=this.draftTitle;
        el("photo-body").innerHTML='<canvas width="1440" height="1440" id="photo-canvas" aria-label="放大手链"></canvas>';
        this.paintPreview(el("photo-canvas"),this.state.studio.beads,this.ground);
        el("photo-dialog").showModal();
      };
      this.bindDesk();
      this.bindWorks();
      this.bindLibrary();
      this.showFolio(0);
      window.addEventListener("hashchange",()=>this.openRoute());
      document.addEventListener("keydown",e=>{
        if(document.querySelector("dialog[open]"))return;
        const layer=["share","purchase","portrait","bead-picker"].find(id=>!el(id+"-modal").hidden);
        if(layer){
          if(e.key==="Escape")el(layer+"-modal").hidden=true;
          if(e.key==="Tab"){
            const nodes=[...el(layer+"-modal").querySelectorAll('button:not(:disabled),a[href],input,select')].filter(n=>n.getClientRects().length);
            if(nodes.length){
              const last=nodes[nodes.length-1],first=nodes[0];
              if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
              else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
            }
          }
          return;
        }
        if(this.state.view!=="studio"||e.target.closest("input,select,textarea,[contenteditable]"))return;
        if((e.ctrlKey||e.metaKey)&&["z","y"].includes(e.key.toLowerCase())){
          e.preventDefault();this.travel(e.key.toLowerCase()==="y"||e.shiftKey);
        }
        if(e.key==="Escape")this.endEdit();
      });
      for(const id of ["share","purchase","portrait","bead-picker"]){
        const layer=el(id+"-modal");
        layer.setAttribute("role","dialog");layer.setAttribute("aria-modal","true");
        const heading=layer.querySelector("h2");
        if(heading){heading.id=heading.id||id+"-label";layer.setAttribute("aria-labelledby",heading.id)}
        let trigger;
        new MutationObserver(()=>{
          if(layer.hidden){if(trigger?.isConnected&&!document.querySelector('[aria-modal="true"]:not([hidden])'))trigger.focus({preventScroll:true})}
          else{trigger=document.activeElement;layer.querySelector("button")?.focus({preventScroll:true})}
        }).observe(layer,{attributes:true,attributeFilter:["hidden"]});
      }
    }

    openRoute(){
      const name=location.hash.slice(1);
      const view=["home","studio","test","library","profile"].includes(name)?name:"home";
      this.switchView(view,false);
    }

    showFolio(index){
      const i=this.folioIndex=(index+lookbook.length)%lookbook.length;
      const book=lookbook[i];
      const node=el("folio"),img=el("folio-image");
      node.style.setProperty("--tone",book.tone);
      node.style.setProperty("--paper",book.paper);
      const src=photoFor(book);
      if(img.getAttribute("src")!==src){
        img.src=src;
        if(!stopMotion()&&img.animate)img.animate([{opacity:.42,transform:"scale(1.026)"},{opacity:1,transform:"scale(1)"}],{duration:460,easing:"ease-out"});
      }
      img.alt=book.name+" · "+book.caption;
      el("folio-title").textContent=book.name;
      el("folio-number").textContent=two(i+1);
      el("season-name").textContent=book.label;
      el("folio-story").textContent=book.story;
      el("folio-stones").innerHTML=book.gems.map(name=>{
        const stone=getCore(name);
        return `<button type="button" data-gem="${stone.id}" title="查看${name}">${this.gemThumbMarkup(stone)}<span>${shortName(name)}</span></button>`;
      }).join("");
      const rail=el("folio-rail");
      rail.querySelectorAll("button").forEach((n,j)=>n.setAttribute("aria-pressed",i===j));
      const current=rail.children[i];
      if(rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:current.offsetLeft-(rail.clientWidth-current.offsetWidth)/2,behavior:stopMotion()?"instant":"smooth"});
    }

    drawMini(){
      const a=this.state.studio.beads;
      this.paintPreview(el("current-mini"),a,this.ground,true);
      el("home-draft-note").textContent=a.length?`${this.draftTitle} · ${a.length} 颗`:"从空白手链开始";
    }

    applyLook(index){
      const book=lookbook[index];
      const s=this.state.studio;
      const size=s.selectedSize;
      s.beads=sampleLook(book,this.state.wristCm,this.ease,size);
      this.draftTitle=book.name;this.currentId=null;
      this.ground=index===1||index===2?"mist":"sand";
      s.selectedBeadIndex=null;s.editorOpen=false;
      this.setStone(getCore(book.gems[0]));
      this.saveStudio();
      this.switchView("studio");this.setTool("pick");
      this.showToast("已按手围试串，可撤销");
    }

    snapshot(){
      return {id:this.currentId,name:this.draftTitle,bg:this.ground,wrist:this.state.wristCm,ease:this.ease,beads:cloneBeads(this.state.studio.beads)};
    }

    persistSession(){
      const {beads,...meta}=this.snapshot();
      const ok=persist("crystal-studio-v3",beads)&&persist(draftKey,meta);
      if(!ok&&!this.storageWarning){this.showToast("浏览器未能保存草稿，请导出备份");this.storageWarning=true}
      el("undo-edit").disabled=!this.undoStack.length;
      el("redo-edit").disabled=!this.redoStack.length;
    }

    saveStudio(){
      vary(this.state.studio.beads);
      const snapshot=this.snapshot();
      if(JSON.stringify(snapshot)!==JSON.stringify(this.head)){
        this.undoStack.push(this.head);
        if(this.undoStack.length>80)this.undoStack.shift();
        this.redoStack.length=0;this.head=snapshot;
      }
      this.persistSession();
    }

    setSnapshot(snap){
      const s=this.state.studio;
      s.beads=cloneBeads(snap.beads);s.selectedBeadIndex=null;s.editorOpen=false;
      this.saveWristSize(snap.wrist);
      this.draftTitle=snap.name;this.currentId=snap.id;
      this.ground=snap.bg;this.ease=snap.ease;
    }

    travel(forward){
      const [from,to]=forward?[this.redoStack,this.undoStack]:[this.undoStack,this.redoStack];
      if(!from.length)return;
      to.push(this.head);this.head=from.pop();
      this.setSnapshot(this.head);
      this.persistSession();this.renderStudio();
    }

    moveSummary(){
      const container=this.compact.matches?el("mobile-summary"):document.querySelector(".studio-preview-panel");
      container.append(document.querySelector(".studio-summary"));
    }

    setTool(tool){
      this.studioTool=tool;
      el("view-studio").dataset.tool=tool;
      document.querySelectorAll("[data-tool-tab]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.toolTab===tool));
    }

    endEdit(){
      this.state.studio.editorOpen=false;
      this.state.studio.selectedBeadIndex=null;
      this.renderStudio();
    }

    setStone(item){
      const s=this.state.studio;
      s.group=item.beadStyle==="spacer"?"spacer":CORE_CRYSTAL_IDS.has(item.id)?"stone":"other";
      s.selectedStoneId=item.id;
      this.dom.stoneSearch.value=s.search="";
      this.renderStonePicker();
      const selected=this.dom.stonePicker.querySelector(".is-selected");
      if(selected)this.dom.stonePicker.scrollTop=Math.max(0,selected.offsetTop-this.dom.stonePicker.offsetTop-6);
    }

    bindWrist(){
      this.model=0;this.handPhotos=[];
      el("preview-wrist").onclick=()=>{
        const s=this.state.studio;
        if(!s.beads.length)return;
        this.face=s.selectedBeadIndex??Math.floor((s.beads.length-1)/2);
        el("wear-title").textContent=this.draftTitle;
        el("wear-dialog").showModal();
        this.wear();
      };
      const turn=delta=>{
        const count=this.state.studio.beads.length;
        this.face=(this.face+delta+count)%count;
        this.wear();
      };
      el("turn-left").onclick=()=>turn(-1);
      el("turn-right").onclick=()=>turn(1);
      el("wear-dialog").onkeydown=e=>{
        if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
          e.preventDefault();turn(e.key==="ArrowLeft"?-1:1);
        }
      };
      document.querySelectorAll("[data-skin]").forEach(n=>n.onclick=()=>{this.model=+n.dataset.skin;this.wear()});
      el("wear-fit").onclick=()=>{el("wear-dialog").close();el("open-fit").click()};
      let previous=null;
      const canvas=el("wear-canvas");
      canvas.onpointerdown=e=>{previous=e.clientX+e.clientY;canvas.setPointerCapture(e.pointerId)};
      canvas.onpointermove=e=>{
        if(previous===null||!canvas.hasPointerCapture(e.pointerId))return;
        const now=e.clientX+e.clientY;
        const threshold=Math.max(22,canvas.clientWidth*.062);
        if(Math.abs(now-previous)>=threshold){turn(now>previous?-1:1);previous=now}
      };
      canvas.onlostpointercapture=()=>{previous=null};
      el("export-wear").onclick=()=>{
        if(el("export-wear").disabled)return;
        const card=document.createElement("canvas");card.width=1200;card.height=1200;
        const ctx=card.getContext("2d");
        ctx.drawImage(canvas,0,0);
        ctx.fillStyle="#fffaf2";ctx.fillRect(0,1060,1200,140);
        ctx.fillStyle="#49253f";ctx.font='500 42px "Songti SC",SimSun,serif';
        ctx.fillText("晶 序   /   "+this.draftTitle,60,1142,660);
        ctx.textAlign="right";ctx.fillStyle="#746168";ctx.font='26px "Microsoft YaHei",sans-serif';
        ctx.fillText("AI 试戴示意 · 以实物为准",1140,1140);
        try{
          const url=card.toDataURL("image/png");
          el("wear-dialog").close();
          this.showCard(url,`晶序-试戴-${this.draftTitle}.png`,"试戴图");
        }catch{el("wear-hint").textContent="浏览器限制了本地图片导出，请从晶序网站打开。"}
      };
    }

    async wear(){
      const beads=this.state.studio.beads;
      const model=this.model,face=this.face;
      const c=el("wear-canvas"),ctx=c.getContext("2d");
      el("export-wear").disabled=true;
      el("turn-left").disabled=el("turn-right").disabled=beads.length<2;
      document.querySelectorAll("[data-skin]").forEach(n=>n.setAttribute("aria-pressed",+n.dataset.skin===model));
      const b=beads[face];
      el("facing").textContent=`正面 · 第 ${face+1} 颗　${shortName(beadEntity(b).name)} ${b.size} mm`;
      const photo=this.handPhotos[model]??new Image();
      if(!photo.src){
        this.handPhotos[model]=photo;
        photo.src=`./assets/tryon-${model}.webp`;
      }
      const version=this.wearVersion=(this.wearVersion||0)+1;
      el("wear-loading").hidden=Boolean(photo.naturalWidth);
      el("wear-loading").textContent="正在加载手模…";
      try{await Promise.all([this.ensureImages(beads),photo.decode()])}
      catch{
        if(version!==this.wearVersion)return;
        this.handPhotos[model]=null;
        el("wear-loading").hidden=false;
        el("wear-loading").textContent="底图加载失败，请点肤色重试";
        return;
      }
      if(version!==this.wearVersion||!el("wear-dialog").open)return;
      el("wear-loading").hidden=true;el("export-wear").disabled=false;
      // Align the projected ring with the two edges and axis of each photographed wrist.
      const [cx,cy,half,slope]=[[.457,.509,.162,.167],[.452,.516,.17,.13],[.452,.503,.166,.08]][model];
      const zoom=1.55*c.width;
      ctx.drawImage(photo,c.width/2-cx*zoom,c.height/2-cy*zoom,zoom,zoom);
      const shape=geometry(beads),target=this.state.wristCm*10+this.ease;
      const partial=shape.inner<target*.88;
      const large=shape.inner>target*1.12;
      el("wear-hint").textContent=(partial?"手链偏短，预览只展示已有珠子。":large?"手链偏长，预览按手模等比缩放。":"滑动图片转动手链。")+"AI 手模仅供配色参考，尺寸以实戴为准。";
      const angles=shape.angles,rate=Math.min(1,(shape.radius||1)*Math.PI*2/(target+Math.PI*8));
      const factor=partial?rate:1;
      const scale=half*zoom/Math.max(target/(Math.PI*2),shape.radius-4);
      const ry=half*zoom+scale*3.65;
      const list=[];
      for(let i=0;i<beads.length;i++){
        const offset=(angles[i]-angles[face]+3*Math.PI)%(2*Math.PI)-Math.PI;
        const t=offset*factor;
        if(Math.abs(t)>Math.PI*.555)continue;
        const z=Math.cos(t),s=Math.sin(t);
        const radius=beads[i].size*scale*.508*(.952+.048*z);
        const y=ry*s;
        const x=y*slope+ry*.134*(1-z);
        list.push({i,x:c.width/2+x,y:c.height/2+y,radius,z,a:-Math.atan(slope+.134*s/Math.max(.16,z))});
      }
      list.sort((a,b)=>a.z-b.z);
      for(const h of list){
        this.contact(ctx,h.x+3,h.y+2,h.radius*1.12,beadEntity(beads[h.i]),"sand");
      }
      for(const h of list){
        const bead=beads[h.i],item=beadEntity(bead);
        this.drawBead(ctx,h.x,h.y,h.radius,item,bead.variant||0,false,h.a,true,h.i);
        if(!isSpacerBead(bead)){
          const r=h.radius;
          ctx.save();
          ctx.beginPath();ctx.arc(h.x,h.y,r,0,2*Math.PI);ctx.clip();
          const light=ctx.createLinearGradient(h.x-r,h.y-r,h.x+r,h.y+r);
          light.addColorStop(0,"#fff3ce24");light.addColorStop(.5,"#fad4a309");light.addColorStop(1,"#40140d55");
          ctx.fillStyle=light;ctx.fillRect(h.x-r,h.y-r,2*r,2*r);
          ctx.fillStyle=`rgba(52,22,20,${Math.max(0,.20-h.z*.21)})`;
          ctx.fillRect(h.x-r,h.y-r,2*r,2*r);ctx.restore();
        }
      }
    }

    // A full design can be previewed without changing the active draft.
    bindPatterns(){
      const dialog=el("pattern-dialog"),s=this.state.studio;
      el("pattern-open").onclick=()=>{
        const single=CRYSTAL_MAP.get(s.selectedStoneId);
        const canRepeat=s.beads.some(b=>!isSpacerBead(b));
        if(!single&&!canRepeat)return;
        el("pattern-modes").querySelectorAll("button").forEach(n=>{
          n.disabled=n.dataset.mode==="one"?!single:!canRepeat;
        });
        const partial=canRepeat&&geometry(s.beads).inner<(this.state.wristCm*10+this.ease)*.82;
        this.patternMode=partial||!single?"repeat":"one";
        dialog.showModal();this.previewPattern();
      };
      el("pattern-modes").querySelectorAll("button").forEach(n=>n.onclick=()=>{
        this.patternMode=n.dataset.mode;this.previewPattern();
      });
      el("pattern-fit").onclick=()=>{dialog.close();el("open-fit").click()};
      el("pattern-submit").onclick=()=>{
        const mode=this.patternMode;
        if(!this.patternPreview?.length)return;
        if(mode==="one"){
          this.currentId=null;
          this.draftTitle=shortName(beadEntity(this.patternPreview[0]).name)+" · 素串";
        }
        s.beads=this.patternPreview;s.selectedBeadIndex=null;s.editorOpen=false;
        this.saveStudio();this.renderStudio();dialog.close();
        this.showToast("已排成一圈，可撤销");
      };
    }

    previewPattern(){
      const s=this.state.studio,mode=this.patternMode;
      const target=this.state.wristCm*10+this.ease;
      const single=CRYSTAL_MAP.get(s.selectedStoneId);
      const source=mode==="one"?[newBead(single,s.selectedSize)]:s.beads;
      if(!source.length)return;
      const {beads,inner}=makePattern(source,mode,target);
      this.patternPreview=beads;
      this.paintPreview(el("pattern-canvas"),beads,this.ground);
      el("pattern-modes").querySelectorAll("button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.mode===mode));
      el("pattern-length").textContent=`手围 ${this.state.wristCm} cm　·　${beads.length} 颗　·　内周约 ${pxCm(inner)}`;
      const subject=beadEntity(source[0]).name;
      const note=mode==="one"?
        `用 ${s.selectedSize} mm 的${subject}串满一圈。${s.beads.length?"应用后将替换当前草稿，可撤销。":"先加入几颗不同的珠子，还能试试重复和对称排法。"}`:
        mode==="mirror"?`把第 1 颗${subject}放在正中，从第 2 颗起向两侧对称排列。`:
        `将当前的 ${source.length} 颗作为一段，按顺序循环。末段按手围取到最接近的颗数。`;
      el("pattern-help").textContent=note+(mode!=="one"&&source.length>(mode==="mirror"?Math.ceil(beads.length/2):beads.length)?"手围有限，末尾部分珠子未采用。":"");
      el("pattern-submit").disabled=!beads.some(b=>!isSpacerBead(b));
      if(el("pattern-submit").disabled)el("pattern-help").textContent="正面只有配珠，请先把一颗水晶移到前面。";
    }

    bindThread(){
      const thread=el("thread-dialog"),range=el("thread-progress");
      el("thread-open").onclick=()=>{
        const beads=this.state.studio.beads;
        if(!beads.length)return;
        this.threadKey=JSON.stringify(beads.map(b=>[beadEntity(b).id,b.size,b.variant||0]));
        const stored=readLocal("jingxu-thread-v1",[]);
        this.threadMemory=Array.isArray(stored)?stored.filter(v=>Array.isArray(v)&&typeof v[0]==="string"&&Number.isSafeInteger(v[1])).slice(0,12):[];
        this.threadPosition=clamp(this.threadMemory.find(r=>r[0]===this.threadKey)?.[1]||0,0,beads.length);
        range.max=String(beads.length);
        el("thread-title").textContent=this.draftTitle;
        thread.showModal();this.paintThread();
      };
      const setStep=step=>{
        this.threadPosition=clamp(step,0,this.state.studio.beads.length);
        this.threadMemory=[[this.threadKey,this.threadPosition],...this.threadMemory.filter(r=>r[0]!==this.threadKey)].slice(0,12);
        persist("jingxu-thread-v1",this.threadMemory);this.paintThread();
      };
      range.oninput=()=>setStep(+range.value);
      el("thread-reset").onclick=()=>setStep(0);
      el("thread-back").onclick=()=>setStep(this.threadPosition-1);
      el("thread-next").onclick=()=>{
        if(this.threadPosition===this.state.studio.beads.length){thread.close();return}
        setStep(this.threadPosition+1);
      };
      el("thread-save").onclick=()=>this.saveSequence();
    }

    paintThread(){
      const beads=this.state.studio.beads,at=this.threadPosition,b=beads[at],canvas=el("thread-image");
      const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
      this.surface(ctx,w,h,"sand");
      const markers=this.paintRing(ctx,w/2,h/2,h*.88,beads,"sand",b?at:null);
      if(b){
        const hit=markers[at];
        ctx.beginPath();ctx.arc(hit.x,hit.y,hit.radius+5,0,Math.PI*2);
        ctx.lineWidth=5;ctx.strokeStyle="#663759";ctx.stroke();
      }
      if(beads.length>=8){
        ctx.textAlign="center";ctx.fillStyle="#54374a";ctx.font="52px Georgia";
        ctx.fillText(b?`${at+1} / ${beads.length}`:"✓",w/2,h/2+16,180);
      }
      el("thread-data").innerHTML=b?`${this.gemThumbMarkup(beadEntity(b),b.variant||0)}
        <div><small>第 ${at+1} 颗　 /　共 ${beads.length} 颗</small>
        <strong>${escapeHtml(beadEntity(b).name)}　${b.size} mm</strong>
        <small>${at===0?"从顶部第一颗开始，沿顺时针方向":at===beads.length-1?"这是最后一颗":"下一颗　"+escapeHtml(beadEntity(beads[at+1]).name)+" "+beads[at+1].size+" mm"}</small></div>`:
        `<span class="thread-check">${icon("check")}</span><div><small>已完成　${beads.length} / ${beads.length}</small><strong>整串穿好了</strong><small>最后核对一下珠序和松紧。</small></div>`;
      el("thread-progress").value=String(at);
      el("thread-back").disabled=el("thread-reset").disabled=at===0;
      el("thread-next").textContent=!b?"完成":at+1===beads.length?"穿好最后一颗":"已穿好，下一颗";
    }

    async saveSequence(){
      const thread=el("thread-dialog"),beads=this.state.studio.beads;
      await this.ensureImages(beads);
      if(!thread.open||this.state.studio.beads!==beads)return;
      const page=document.createElement("canvas");
      const rows=Math.ceil(beads.length/3),w=1500,h=1170+rows*130;
      const scale=Math.min(1,8192/h);
      page.width=Math.round(w*scale);page.height=Math.round(h*scale);
      const ctx=page.getContext("2d");ctx.scale(scale,scale);
      ctx.fillStyle="#fcf9f4";ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#4b2e3e";ctx.font='600 54px "Songti SC",SimSun,serif';
      ctx.fillText(this.draftTitle,74,102,890);
      ctx.font='37px "Microsoft YaHei",sans-serif';ctx.textAlign="right";
      ctx.fillText("晶 序　 /　串珠顺序",w-74,98);
      ctx.save();ctx.translate(74,154);this.surface(ctx,w-148,694,"sand");
      const markers=this.paintRing(ctx,(w-148)/2,347,599,beads,"sand",null);
      const first=markers[0];
      if(beads.length>=6){
        ctx.font="600 26px Georgia";ctx.textAlign="center";ctx.fillStyle="#643a56";
        ctx.fillText("01",first.x,first.y-first.radius-10);
      }
      ctx.restore();
      ctx.textAlign="left";ctx.fillStyle="#6d495c";ctx.font='34px "Microsoft YaHei",sans-serif';
      ctx.fillText("从正上方开始，顺时针串珠。按编号从左到右读图。",76,936,1080);
      ctx.textAlign="right";ctx.fillText("共 "+beads.length+" 颗",w-76,936);
      ctx.textAlign="left";
      beads.forEach((bead,i)=>{
        const x=76+i%3*463,y=1054+Math.floor(i/3)*130;
        ctx.fillStyle="#dcd0c6";ctx.fillRect(x,y-64,423,2);
        ctx.fillStyle="#956c58";ctx.font="italic 33px Georgia";ctx.fillText(two(i+1),x,y+9,55);
        const stone=beadEntity(bead);this.drawBead(ctx,x+115,y,41,stone,bead.variant||0,false);
        ctx.fillStyle="#3f303b";ctx.font='500 34px "Microsoft YaHei",sans-serif';
        ctx.fillText(stone.name,x+186,y-4,241);
        ctx.fillStyle="#79665e";ctx.font='30px "Microsoft YaHei",sans-serif';
        ctx.fillText(bead.size+" mm",x+186,y+37);
      });
      ctx.fillStyle="#dcd0c6";ctx.fillRect(76,h-154,w-152,2);
      ctx.fillStyle="#79665e";ctx.font="31px Georgia";ctx.fillText("JING XU    /    CRYSTAL STUDIO",76,h-70);
      ctx.font='28px "Microsoft YaHei",sans-serif';ctx.textAlign="right";ctx.fillText("AI 图像仅供配色参考，尺寸以实物为准",w-76,h-70);
      try{
        const url=page.toDataURL("image/png");
        if(url==="data:,")throw Error();
        thread.close();this.showCard(url,"晶序-珠序图-"+this.draftTitle+".png","串珠顺序");
      }catch{
        thread.close();this.showToast("图片未能导出，可在珠序页复制用料清单");
      }
    }

    bindDesk(){
      this.bindThread();
      this.bindPatterns();
      this.bindWrist();
      const s=this.state.studio;
      this.setTool("pick");
      el("undo-edit").onclick=()=>this.travel(false);
      el("redo-edit").onclick=()=>this.travel(true);
      el("show-favorites").onclick=()=>{s.group=s.group==="favorites"?"stone":"favorites";this.dom.stoneSearch.value=s.search="";this.renderStonePicker()};
      el("reverse-beads").onclick=()=>{
        s.beads.reverse();
        if(s.selectedBeadIndex!==null)s.selectedBeadIndex=s.beads.length-1-s.selectedBeadIndex;
        this.saveStudio();this.renderStudio();
      };
      document.querySelectorAll("[data-bg]").forEach(btn=>btn.onclick=()=>{
        this.ground=btn.dataset.bg;this.saveStudio();this.renderStudio();
      });
      document.querySelectorAll("[data-tool-tab]").forEach(btn=>btn.onclick=()=>this.setTool(btn.dataset.toolTab));
      el("texture-choices").onclick=e=>{
        const choice=e.target.closest("[data-texture]");
        const bead=s.beads[s.selectedBeadIndex];
        if(!choice||!s.editorOpen||!bead||varietyCount(beadEntity(bead))<2)return;
        if(+choice.dataset.texture===(bead.variant??0))return;
        bead.variant=+choice.dataset.texture;
        this.saveStudio();this.renderStudio();
        el("texture-choices").querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
      };
      el("replace-bead").onclick=()=>this.openBeadPicker(true);
      el("insert-new").onclick=()=>this.openBeadPicker(false);
      const canvas=this.dom.studioBracelet;
      let pointer;
      canvas.addEventListener("pointerdown",e=>{pointer={x:e.clientX,y:e.clientY}});
      canvas.addEventListener("pointercancel",()=>{pointer=null});
      canvas.addEventListener("pointerup",e=>{
        if(!pointer||Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)>10)return;
        pointer=null;
        const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
        const hits=this.braceletHits.get(canvas)||[];
        let best=null,d=Infinity;
        for(const h of hits){
          const dist=Math.hypot(h.x-x,h.y-y);
          if(dist<=Math.max(17,h.radius+5)&&dist<d){best=h.index;d=dist}
        }
        if(best===null||s.selectedBeadIndex===best&&s.editorOpen){this.endEdit();return}
        s.selectedBeadIndex=best;s.editorOpen=true;this.renderStudio();
      });
      el("open-fit").onclick=()=>{
        el("wrist-size-input").value=this.state.wristCm;
        el("fit-form").elements.ease.value=String(this.ease);
        this.previewFit();el("fit-dialog").showModal();
      };
      el("fit-form").oninput=()=>this.previewFit();
      el("fit-form").onsubmit=e=>{e.preventDefault();this.applyFit(true)};
      el("fit-only").onclick=()=>this.applyFit(false);
      this.dom.stonePicker.onclick=e=>{
        const btn=e.target.closest("[data-stone-id]");
        if(!btn)return;
        s.selectedStoneId=btn.dataset.stoneId;
        this.dom.stonePicker.querySelectorAll("[data-stone-id]").forEach(n=>{
          n.classList.toggle("is-selected",n===btn);
          n.setAttribute("aria-pressed",n===btn);
        });
        this.renderSizeSelector();
      };
    }

    renderStonePicker(){
      const s=this.state.studio,q=s.search.toLowerCase(),group=s.group||"stone";
      const fav=group==="favorites";
      el("show-favorites").setAttribute("aria-pressed",fav);
      el("studio-range").querySelectorAll("button").forEach(n=>{
        n.classList.toggle("is-active",n.dataset.group===group);
        n.setAttribute("aria-pressed",n.dataset.group===group);
      });
      this.dom.stoneSearch.placeholder=group==="spacer"?"搜配珠":fav?"搜收藏":"搜晶石";
      const source=fav?this.state.favorites.map(id=>CRYSTAL_MAP.get(id)).filter(Boolean):byGroup(group);
      const visible=source.filter(c=>matchesName(c,q));
      if(!visible.some(c=>c.id===s.selectedStoneId))s.selectedStoneId=visible[0]?.id;
      this.dom.addBeadButton.disabled=!visible.length;
      this.dom.addBeadButton.textContent=group==="spacer"?"加入配珠":"加入一颗";
      this.renderSizeSelector();
      this.dom.stonePicker.innerHTML=visible.length?visible.map(c=>{
        const active=s.selectedStoneId===c.id;
        return `<button type="button" class="stone-option${active?' is-selected':''}" aria-pressed="${active}" title="${escapeHtml(c.name)}" data-stone-id="${c.id}">
          ${this.gemThumbMarkup(c)}<strong>${escapeHtml(shortName(c.name))}</strong></button>`;
      }).join(""):`<div class="sequence-empty">${fav&&!q?"在图鉴收藏一颗晶石，就能在这里找到它。":'当前分类没有匹配的珠子。'}<button type="button" class="quiet" id="picker-help">${fav?'打开图鉴':'切换分类查找'}</button></div>`;
      if(el("picker-help"))el("picker-help").onclick=()=>{
        if(fav)this.switchView("library");
        else{
          const other=group==="stone"?"other":"stone";
          s.group=byGroup(other).some(c=>matchesName(c,q))?other:"spacer";
          if(!byGroup(s.group).some(c=>matchesName(c,q))){
            s.group="stone";s.search=this.dom.stoneSearch.value="";
          }
          this.renderStonePicker();
        }
      };
      this.dom.stonePicker.scrollTop=0;
    }

    renderSizeSelector(){
      const s=this.state.studio;
      this.dom.sizeSelector.querySelectorAll("[data-size]").forEach(n=>{
        const yes=+n.dataset.size===s.selectedSize;
        n.classList.toggle("is-active",yes);n.setAttribute("aria-checked",yes);
      });
      this.dom.sizeSelector.hidden=s.group==="spacer";
      const item=CRYSTAL_MAP.get(s.selectedStoneId)||SPACER_MAP.get(s.selectedStoneId);
      el("selected-material").textContent=item?.name||"待选珠子";
      el("pattern-open").disabled=!CRYSTAL_MAP.has(s.selectedStoneId)&&!s.beads.some(b=>!isSpacerBead(b));
      const size=item?.size||s.selectedSize;
      this.dom.selectedSizeReadout.textContent=item?`${size} mm · 模拟 ¥${singleBeadPrice(item,size)}/颗`:"";
    }

    addBead(variant){
      const s=this.state.studio,stone=CRYSTAL_MAP.get(s.selectedStoneId)||SPACER_MAP.get(s.selectedStoneId);
      if(!stone)return;
      s.beads.push(newBead(stone,s.selectedSize,variant));s.selectedBeadIndex=null;s.editorOpen=false;
      this.saveStudio();this.renderStudio();
      const button=this.dom.addBeadButton;
      if(!stopMotion()&&button.animate)button.animate([{transform:"scale(.96)"},{transform:"scale(1)"}],{duration:160});
      const list=this.dom.sequenceList;
      list.scrollTop=list.scrollHeight;
    }

    refreshDesk(){
      const s=this.state.studio,n=s.beads.length,fit=geometry(s.beads);
      el("desk-title").textContent=this.draftTitle;
      el("reverse-beads").disabled=n<2;
      for(const id of ["save-design","export-design","expand-design","preview-wrist","thread-open","clear-bracelet-button","copy-bracelet-button"])el(id).disabled=!n;
      document.querySelectorAll("[data-bg]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.bg===this.ground));
      const root=el("view-studio");
      root.classList.toggle("is-editing",Boolean(s.editorOpen&&s.selectedBeadIndex!==null));
      if(s.editorOpen&&s.selectedBeadIndex!==null)el("edit-index").textContent=`第 ${s.selectedBeadIndex+1} 颗`;
      const total=totals(s.beads);
      el("material-list").innerHTML=total.length?total.map(({item,size,count})=>`<div>${this.gemThumbMarkup(item)}<span>${escapeHtml(item.name)}</span><small>${size} mm</small><strong>× ${count}</strong></div>`).join(""):'<p class="hint">选好珠子，这里会按种类汇总用料。</p>';
      const delta=fit.inner-this.state.wristCm*10-this.ease;
      const verdict=delta < -5?"偏短":delta>5?"偏长":"接近目标";
      el("fit-note").textContent=`手围 ${this.state.wristCm} cm · ${n<3?"估算珠数":"内周约 "+pxCm(fit.inner)+" · "+(verdict==="接近目标"?"合适":verdict)}`;
      el("open-fit").dataset.fit=Math.abs(delta)>5&&n>2?"adjust":"ok";
      this.dom.beadEditor.querySelector("#editor-size").hidden=Boolean(isSpacerBead(s.beads[s.selectedBeadIndex]));
    }

    previewFit(){
      const form=el("fit-form"),input=el("wrist-size-input"),s=this.state.studio;
      if(!input.validity.valid){
        el("wrist-result").textContent="请输入 12 至 24 cm，可保留一位小数。";
        el("fit-apply").disabled=true;return null;
      }
      const wrist=input.valueAsNumber,ease=Number(form.elements.ease.value),target=wrist*10+ease;
      const beads=fitExisting(s.beads,target,CRYSTAL_MAP.get(s.selectedStoneId));
      const mm=geometry(beads).inner,n=beads.length,change=n-s.beads.length;
      const tip=!n?`若用 ${s.selectedSize} mm 圆珠，约需 ${Math.round(Math.PI/Math.asin(s.selectedSize/(target/Math.PI+s.selectedSize)))} 颗。`:
        `调整后 ${n} 颗，内周约 ${pxCm(mm)}。${Math.abs(mm-target)>6?"仍偏离目标，可再手动调整。":""}`;
      this.paintPreview(el("fit-canvas"),beads,this.ground);
      el("fit-canvas").hidden=!n;
      el("fit-apply").disabled=!n||!change;
      el("fit-apply").textContent=change>0?`增加 ${change} 颗`:change<0?`减少 ${-change} 颗`:"无需增减";
      el("wrist-result").textContent=`目标内周 ${pxCm(target)}。${tip}`;
      return {wrist,ease,beads};
    }

    applyFit(adjust){
      if(!el("fit-form").reportValidity())return;
      const next=this.previewFit();if(!next)return;
      this.saveWristSize(next.wrist);this.ease=next.ease;
      const s=this.state.studio;
      if(adjust)s.beads=next.beads;
      s.selectedBeadIndex=null;s.editorOpen=false;
      this.saveStudio();this.renderStudio();el("fit-dialog").close();
      this.showToast(adjust?"已按手围调整，可撤销":"手围与松量已记住");
    }

    bindReview(){
      const controls=[el("left-design"),el("right-design")];
      el("review-works").onclick=()=>{
        if(this.works.length<2)return;
        controls.forEach((node,index)=>{
          node.innerHTML=this.works.map((w,i)=>`<option value="${i}">${two(i+1)} · ${escapeHtml(w.name)}</option>`).join("");
          node.value=String(index);
          node.onchange=()=>{
            const other=controls[1-index];
            if(other.value===node.value)other.value=node.dataset.last;
            this.reviewPaint();
          };
        });
        el("review-dialog").showModal();
        this.reviewPaint();
      };
      document.querySelectorAll("[data-review-open]").forEach(node=>node.onclick=()=>{
        const i=+controls[+node.dataset.reviewOpen].value;
        const work=this.works[i];
        if(!work)return;
        el("review-dialog").close();
        this.setSnapshot(work);this.saveStudio();this.setTool("pick");this.switchView("studio");
      });
    }

    reviewPaint(){
      const controls=[el("left-design"),el("right-design")];
      controls.forEach((item,i)=>{
        const work=this.works[+item.value];
        item.dataset.last=item.value;
        const thumb=el("review-"+i);
        this.paintPreview(thumb,work.beads,"sand");
        const list=totals(work.beads);
        el("review-info-"+i).innerHTML=`<strong>${escapeHtml(work.name)}</strong>
          <small>${work.beads.length} 颗 · 内周约 ${pxCm(geometry(work.beads).inner)}</small>
          ${list.map(t=>`<div>${this.gemThumbMarkup(t.item)}<span>${escapeHtml(shortName(t.item.name))}<small>${t.size} mm × ${t.count}</small></span></div>`).join("")}`;
      });
    }

    bindWorks(){
      this.bindReview();
      el("save-design").onclick=()=>this.openWork();
      el("work-form").onsubmit=e=>{e.preventDefault();this.keepWork(false)};
      el("save-another").onclick=()=>this.keepWork(true);
      el("work-name").oninput=e=>e.target.setCustomValidity("");
      el("export-design").onclick=()=>this.exportWork(this.snapshot());
      el("backup-all").onclick=()=>{
        const data={app:"jingxu",format:1,works:this.works,favorites:this.state.favorites};
        const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
        const link=document.createElement("a");
        link.href=URL.createObjectURL(blob);link.download="晶序-作品备份.json";
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      };
      el("restore-all").onclick=()=>el("restore-file").click();
      el("restore-file").onchange=async e=>{
        const file=e.target.files[0];e.target.value="";if(!file)return;
        try{
          if(file.size>8*1024*1024)throw Error();
          const data=JSON.parse(await file.text());
          if(data.app!=="jingxu"||data.format!==1||!Array.isArray(data.works))throw Error();
          const favorites=data.favorites??[];
          if(!Array.isArray(favorites)||favorites.some(id=>!CRYSTAL_MAP.has(id))||!data.works.length&&!favorites.length)throw Error();
          const fresh=[...new Set(favorites)].filter(id=>!this.state.favorites.includes(id));
          const incoming=data.works.map(safeRecord);
          if(incoming.some(w=>!w))throw Error();
          const ids=new Set(this.works.map(w=>w.id));
          const unique=new Set(this.works.map(w=>JSON.stringify([w.name,w.beads,w.bg,w.wrist,w.ease])));
          const add=[];
          for(const w of incoming){
            const key=JSON.stringify([w.name,w.beads,w.bg,w.wrist,w.ease]);
            if(unique.has(key))continue;
            if(ids.has(w.id))w.id=newId();
            ids.add(w.id);unique.add(key);add.push(w);
          }
          if(!add.length&&!fresh.length){this.showToast("作品和收藏都已在本机");return}
          const message=[add.length?`${add.length} 件作品`:"",fresh.length?`${fresh.length} 颗收藏晶石`:""].filter(Boolean).join("和");
          this.ask("导入备份",`将添加 ${message}。已有作品、收藏和当前草稿都会保留。`,"导入",()=>{
            if(add.length&&!this.storeWorks([...add,...this.works]))return;
            if(fresh.length){
              const list=[...fresh,...this.state.favorites];
              if(!persist("crystal-favorites-v1",list)){this.showToast("收藏保存失败，请检查浏览器存储空间");return}
              this.state.favorites=list;
              this.renderProfile();this.renderFavoriteButton(CRYSTAL_MAP.get(this.state.detailId));
            }
            this.showToast(`已导入 ${message}`);
          });
        }catch{this.showToast("无法读取，请使用晶序导出的作品备份文件")}
      };
      el("my-works").onclick=e=>{
        const btn=e.target.closest("[data-work]");
        if(!btn)return;
        const work=this.works.find(w=>w.id===btn.dataset.work);
        if(!work)return;
        if(btn.dataset.action==="remove"){
          this.ask("删除这件作品？",`「${work.name}」将从本机作品簿移除，串珠台草稿不受影响。`,"删除",()=>{
            if(!this.storeWorks(this.works.filter(w=>w.id!==work.id)))return;
            if(this.currentId===work.id){this.currentId=null;this.head=this.snapshot();this.persistSession()}
            this.showToast("已移出作品簿");
          });
        }else if(btn.dataset.action==="photo")this.exportWork(work);
        else{
          this.setSnapshot(work);
          this.saveStudio();this.setTool("pick");this.switchView("studio");
          this.showToast("已载入，撤销可回到之前的草稿");
        }
      };
    }

    ask(title,copy,action,yes){
      el("confirm-title").textContent=title;el("confirm-description").textContent=copy;
      el("confirm-yes").textContent=action;
      el("confirm-yes").onclick=()=>{el("confirm-dialog").close();yes()};
      el("confirm-dialog").showModal();
    }

    openWork(){
      if(!this.state.studio.beads.length)return;
      const exists=this.works.some(w=>w.id===this.currentId);
      el("work-title").textContent=exists?"保存这次修改":"存入我的作品";
      el("save-submit").textContent=exists?"更新原作":"保存作品";
      el("save-another").hidden=!exists;
      const input=el("work-name");
      input.value=this.draftTitle==="我的手链"?`手作 ${two(this.works.length+1)}`:this.draftTitle;
      input.setCustomValidity("");
      this.paintPreview(el("save-thumb"),this.state.studio.beads,this.ground);
      el("work-dialog").showModal();
    }

    keepWork(copy){
      const field=el("work-name"),name=field.value.trim();
      if(!name){field.setCustomValidity("请输入作品名");field.reportValidity();return}
      const previous=this.works.find(w=>w.id===this.currentId);
      const work={...this.snapshot(),name,id:!copy&&previous?previous.id:newId(),updated:Date.now()};
      if(copy&&previous?.name===work.name)work.name=work.name.slice(0,16)+" · 副本";
      if(!this.storeWorks([work,...this.works.filter(w=>w.id!==work.id)]))return;
      this.currentId=work.id;this.draftTitle=work.name;
      this.head=this.snapshot();this.persistSession();
      el("work-dialog").close();this.renderStudio();this.showToast("已保存至「我的」作品簿");
    }

    storeWorks(works){
      if(!persist(worksKey,works)){this.showToast("保存失败，请检查浏览器存储空间");return false}
      this.works=works;this.renderWorks();return true;
    }

    renderWorks(){
      el("badge-works").textContent=this.works.length;
      el("work-count").textContent=this.works.length+" 件";
      el("review-works").hidden=this.works.length<2;
      el("backup-all").disabled=!this.works.length&&!this.state.favorites.length;
      el("my-works").innerHTML=this.works.map(w=>{
        const list=totals(w.beads);
        return `<article class="saved-piece">
          <button type="button" data-action="open" data-work="${w.id}" aria-label="继续设计 ${escapeHtml(w.name)}">
            <canvas width="540" height="400"></canvas><strong>${escapeHtml(w.name)}</strong>
            <span>${w.beads.length} 颗 · 手围 ${w.wrist} cm · ${escapeHtml(list.slice(0,2).map(t=>shortName(t.item.name)).join(" / "))}</span>
          </button>
          <div><button class="quiet" type="button" data-action="open" data-work="${w.id}">继续设计</button>
          <button class="round-btn" type="button" data-action="photo" data-work="${w.id}" aria-label="导出作品图" title="导出作品图">${icon("download")}</button>
          <button class="round-btn" type="button" data-action="remove" data-work="${w.id}" aria-label="删除作品" title="删除作品">${icon("trash")}</button></div>
        </article>`;
      }).join("")||`<div class="works-empty"><canvas id="draft-mini" width="360" height="320" aria-label="当前草稿"></canvas><div><h3>留住第一条手链</h3><p>在串珠台点「保存」，就能给作品命名、保留多个版本。</p><button class="quiet" type="button" id="start-piece">去串珠台 ${icon("arrow")}</button></div></div>`;
      if(el("start-piece"))el("start-piece").onclick=()=>this.switchView("studio");
      if(this.works.length===1){
        const look=lookbook.find(book=>!this.works[0].beads.some(b=>beadEntity(b).name===book.gems[0]))||lookbook[0];
        el("my-works").insertAdjacentHTML("beforeend",`<button type="button" id="journal-suggestion">
          <img src="${photoFor(look)}" alt="" loading="lazy">
          <span><small>下一组灵感</small><strong>${look.name}</strong><em>${look.caption}</em><b>翻开画册 ${icon("arrow")}</b></span>
        </button>`);
        el("journal-suggestion").onclick=()=>{this.folioIndex=lookbook.indexOf(look);this.switchView("home")};
      }
      this.drawWorks();
    }

    drawWorks(){
      if(el("draft-mini"))this.paintPreview(el("draft-mini"),this.state.studio.beads,this.ground,true);
      el("my-works").querySelectorAll("[data-work] canvas").forEach((c,i)=>{
        const w=this.works[i];if(w)this.paintPreview(c,w.beads,w.bg);
      });
    }

    async exportWork(work){
      if(!work.beads.length)return;
      await this.ensureImages(work.beads);
      const canvas=document.createElement("canvas"),w=canvas.width=1600,h=canvas.height=2000;
      const ctx=canvas.getContext("2d"),tone=grounds[work.bg];
      this.surface(ctx,w,h,work.bg);
      const label=(value,x,y,font,color,align="left",max=w-200)=>{
        ctx.fillStyle=color;ctx.font=font;ctx.textAlign=align;ctx.fillText(value,x,y,max);
      };
      const serif='"Songti SC",SimSun,serif',sans='"PingFang SC","Microsoft YaHei",sans-serif';
      const rule=(y)=>{
        ctx.fillStyle=tone.ink;ctx.globalAlpha=.26;ctx.fillRect(110,y,w-220,2);ctx.globalAlpha=1;
      };
      label("晶 序",110,134,"600 62px "+serif,tone.ink);
      label("J I N G   X U",296,130,"32px Georgia",tone.ink);
      label("B R A C E L E T    /    手 作 记",1490,130,"29px "+sans,tone.accent,"right");
      rule(187);
      this.paintRing(ctx,800,843,1140,work.beads,work.bg,null);
      const name=work.name||"我的手链";
      label(name,800,1594,"500 92px "+serif,tone.ink,"center",1320);
      const groups=totals(work.beads);
      const mains=groups.slice(0,4).map(g=>g.item.name);
      label(mains.join("  ·  ")+(groups.length>4?" 等":""),800,1696,"42px "+sans,tone.ink,"center",1310);
      const sizes=[...new Set(work.beads.map(b=>b.size))].sort((a,b)=>a-b);
      label(`${work.beads.length} 颗　 /　${sizes.join(" · ")} mm`,800,1786,"38px "+sans,tone.accent,"center");
      rule(1856);
      label("JING XU    /    CRYSTAL STUDIO",110,1920,"30px Georgia",tone.accent);
      label("AI 圆珠搭配示意　以实物为准",1490,1920,"28px "+sans,tone.accent,"right");
      try{
        const url=canvas.toDataURL("image/png");
        this.showCard(url,"晶序-"+name+".png",name);
      }catch{
        this.showToast("当前浏览器限制了本地图片导出，请在晶序网站打开");
      }
    }

    showCard(url,fileName,title){
      this.dom.shareImage.src=url;
      this.dom.downloadShareImage.href=url;
      this.dom.downloadShareImage.download=fileName;
      document.querySelector(".share-modal-heading h2").textContent=title;
      this.dom.shareModal.hidden=false;
    }

    bindPairing(){
      el("study-try").onclick=()=>{
        const stone=CRYSTAL_MAP.get(this.state.detailId);
        const partners=study[stone.name][3].split(" ").map(getCore);
        this.openPairing([stone,...partners]);
      };
      el("compare-try").onclick=()=>{
        el("compare-dialog").close();
        this.openPairing(this.compareIds.map(id=>CRYSTAL_MAP.get(id)));
      };
      el("pairing-options").querySelectorAll("button").forEach(b=>b.onclick=()=>{
        this.arrangement.order=Number(b.dataset.order);this.paintPairing();
      });
      el("pairing-stones").onclick=e=>{
        const b=e.target.closest("button");if(!b)return;
        this.arrangement.main=Number(b.dataset.main);
        this.paintPairing();
        el("pairing-stones").querySelector('[aria-pressed=true]').focus({preventScroll:true});
      };
      el("pairing-apply").onclick=()=>{
        const {stones,main,beads}=this.arrangement;
        const s=this.state.studio;
        s.beads=cloneBeads(beads);s.selectedBeadIndex=null;s.editorOpen=false;
        this.draftTitle=shortName(stones[main].name)+" · 试色";this.currentId=null;
        this.setStone(stones[main]);this.setTool("pick");this.saveStudio();
        el("pairing-dialog").close();this.switchView("studio");
        this.showToast("已放入串珠台，可撤销");
      };
    }

    openPairing(stones){
      this.arrangement={stones,main:0,order:0};
      el("pairing-dialog").showModal();this.paintPairing();
    }

    paintPairing(){
      const {stones,main,order}=this.arrangement;
      const target=this.state.wristCm*10+this.ease;
      const {beads,inner}=pairedDesign(stones,main,order,target);
      this.arrangement.beads=beads;
      this.paintPreview(el("pairing-canvas"),beads,"sand");
      el("pairing-options").querySelectorAll("button").forEach(n=>n.setAttribute("aria-pressed",Number(n.dataset.order)===order));
      el("pairing-summary").textContent=`${beads.length} 颗 · 内周约 ${pxCm(inner)}　点下方晶石换主色`;
      el("pairing-stones").innerHTML=stones.map((stone,i)=>{
        const chosen=beads.filter(b=>b.stoneId===stone.id);
        return `<button type="button" data-main="${i}" aria-pressed="${i===main}">${this.gemThumbMarkup(stone)}
          <strong>${escapeHtml(shortName(stone.name))}</strong>
          <small>${chosen[0]?.size||8} mm × ${chosen.length}</small></button>`;
      }).join("");
    }

    bindLibrary(){
      this.bindPairing();
      el("toggle-filters").onclick=()=>{
        const box=el("fine-filters");box.hidden=!box.hidden;
        el("toggle-filters").setAttribute("aria-expanded",String(!box.hidden));
      };
      el("clear-filters").onclick=()=>this.resetLibrary();
      el("compare-add").onclick=()=>{
        const id=this.state.detailId;
        if(this.compareIds.includes(id))this.compareIds=this.compareIds.filter(c=>c!==id);
        else{
          if(this.compareIds.length===3){this.showToast("最多比较三款，先移除一款");return}
          this.compareIds.push(id);
          if(this.compareIds.length===1)this.showToast("再选一颗晶石加入对比");
        }
        this.paintCompare();
      };
      el("compare-open").onclick=()=>{
        el("compare-grid").innerHTML=this.compareIds.map(id=>{
          const stone=CRYSTAL_MAP.get(id);
          const copy=study[stone.name]?.[2]||stone.meaning;
          return `<article><button type="button" data-gem="${id}">${this.gemThumbMarkup(stone)}<strong>${escapeHtml(stone.name)}</strong></button>
            <small>${escapeHtml(study[stone.name]?.[1]||stone.tags.slice(0,2).join(" · "))}</small><p>${escapeHtml(copy)}</p>
            <button type="button" data-gem="${id}" class="quiet">看详情 ${icon("right")}</button></article>`;
        }).join("");
        el("compare-dialog").showModal();
      };
      el("compare-chips").onclick=e=>{
        const b=e.target.closest("[data-unpin]");if(!b)return;
        this.compareIds=this.compareIds.filter(id=>id!==b.dataset.unpin);
        this.paintCompare();
      };
      el("back-to-index").onclick=()=>scrollToItem(el("view-library"));
      el("show-materials").onclick=()=>{
        const stone=CRYSTAL_MAP.get(this.state.detailId);
        this.setStone(stone);this.setTool("pick");this.switchView("studio");
      };
    }

    paintCompare(){
      const on=this.compareIds.includes(this.state.detailId);
      el("compare-add").textContent=on?"移出对比":"加入对比";
      el("compare-add").setAttribute("aria-pressed",on);
      el("compare-tray").hidden=!this.compareIds.length;
      el("compare-open").disabled=this.compareIds.length<2;
      el("compare-open").textContent=this.compareIds.length<2?"再选一款":"并排对比";
      el("compare-chips").innerHTML=this.compareIds.map(id=>{
        const c=CRYSTAL_MAP.get(id);
        return `<button type="button" data-unpin="${id}" title="移除${escapeHtml(c.name)}" aria-label="移除${escapeHtml(c.name)}">${this.gemThumbMarkup(c)}${icon("x")}</button>`;
      }).join("");
    }

    resetLibrary(scope=this.state.library.scope,render=true){
      const state=this.state.library;
      Object.assign(state,{scope,search:"",color:"all",feature:"all",budget:"all",scene:"all"});
      el("library-search").value="";
      el("fine-filters").querySelectorAll("select").forEach(s=>s.value="all");
      if(render)this.renderCrystalIndex();
    }

    goToStone(id){
      if(!CRYSTAL_MAP.has(id))return;
      this.resetLibrary(CORE_CRYSTAL_IDS.has(id)?"featured":"other",false);
      this.state.detailId=id;
      this.switchView("library");
      this.renderCrystalIndex();this.selectCrystalDetail(id);
      const active=this.dom.crystalIndex.querySelector(".is-selected");
      if(active){
        const panel=this.dom.crystalIndex,box=panel.getBoundingClientRect(),card=active.getBoundingClientRect();
        panel.scrollTop+=card.top-box.top-10;panel.scrollLeft+=card.left-box.left-10;
      }
      if(this.compact.matches)scrollToItem(el("crystal-detail-panel"));
    }

    renderCrystalIndex(){
      const lib=this.state.library;
      this.dom.libraryScope.querySelectorAll("[data-scope]").forEach(btn=>{
        const active=btn.dataset.scope===lib.scope;
        btn.classList.toggle("is-active",active);btn.setAttribute("aria-pressed",active);
      });
      const count=[lib.color,lib.feature,lib.scene,lib.budget].filter(k=>k!=="all").length;
      el("toggle-filters").classList.toggle("is-active",count>0);
      el("filter-label").textContent=count?`筛选 ${count}`:"筛选";
      el("clear-filters").hidden=!count&&!lib.search;
      const list=this.filteredCrystals();
      const index=this.dom.crystalIndex;
      el("crystal-detail-panel").hidden=!list.length;
      if(list.length&&!list.some(c=>c.id===this.state.detailId))this.selectCrystalDetail(list[0].id,false);
      this.dom.libraryResultNote.textContent=`${libraryGroups[lib.scope]} · ${list.length} 款`;
      index.innerHTML=list.length?list.map(c=>`<button type="button" class="crystal-index-button${c.id===this.state.detailId?' is-selected':''}" data-detail-id="${c.id}" aria-pressed="${c.id===this.state.detailId}">
        ${this.gemThumbMarkup(c)}<span><strong>${escapeHtml(c.name)}</strong><small>${escapeHtml(study[c.name]?.[1]||c.tags.slice(0,2).join(' · '))}</small></span>
      </button>`).join(""):'<div class="profile-empty">这个分类暂无匹配项。<button id="all-gems" class="quiet" type="button">查看全部品种</button></div>';
      if(el("all-gems")){
        const query=lib.search;
        const any=query&&CRYSTALS.some(c=>matchesName(c,query.toLowerCase()));
        el("all-gems").textContent=any?"在全部品种里查找":"查看全部品种";
        el("all-gems").onclick=()=>{
          this.resetLibrary("all",false);
          if(any)el("library-search").value=lib.search=query;
          this.renderCrystalIndex();
        };
      }
      index.onclick=e=>{
        const b=e.target.closest("[data-detail-id]");if(!b)return;
        this.selectCrystalDetail(b.dataset.detailId);
        if(this.compact.matches)scrollToItem(el("crystal-detail-panel"));
      };
      index.scrollTop=index.scrollLeft=0;
      this.paintCompare();
    }

    renderStudy(stone){
      const name=stone.name,info=study[name];
      const panel=el("stone-study");
      panel.hidden=!info;
      if(!info)return;
      const [tone,feature,tip,partners]=info;
      el("study-tone").textContent=tone;
      el("study-feature").textContent=feature;
      el("study-tip").textContent=tip;
      el("study-pairs").innerHTML=partners.split(" ").map(n=>{
        const c=getCore(n);
        return `<button type="button" data-gem="${c.id}">${this.gemThumbMarkup(c)}<span>${shortName(c.name)}</span></button>`;
      }).join("");
    }

    bindEvents() {
      this.dom.navButtons.forEach((button) => {
        button.addEventListener("click", () => this.switchView(button.dataset.view));
      });

      this.dom.sourceTabs.forEach((button) => {
        button.addEventListener("click", () => this.setSource(button.dataset.source));
      });

      this.dom.analyzeButton.addEventListener("click", () => this.analyze());
      this.dom.copyResultButton.addEventListener("click", () => this.copyResult());
      this.dom.useRecipeButton.addEventListener("click", () => this.useRecipeInStudio());
      this.dom.rerollButton.addEventListener("click", () => {
        this.state.selections[this.state.source]=this.state.source==="issue"?[]:null;
        this.clearMatch();this.renderSourceChoices();
        window.scrollTo({top:0,behavior:stopMotion()?"instant":"smooth"});
      });

      this.dom.sizeSelector.addEventListener("click", (event) => {
        const button = event.target.closest("[data-size]");
        if (!button) return;
        this.state.studio.selectedSize = Number(button.dataset.size);
        this.renderSizeSelector();

      });
      document.getElementById("studio-range").onclick=e=>{
        const tab=e.target.closest("[data-group]");
        if(!tab)return;
        this.state.studio.group=tab.dataset.group;
        this.dom.stoneSearch.value=this.state.studio.search="";
        this.renderStonePicker();
        this.dom.stonePicker.scrollTop=0;
      };
      this.dom.stoneSearch.addEventListener("input", () => {
        this.state.studio.search = this.dom.stoneSearch.value.trim();
        this.renderStonePicker();
      });

      this.dom.addBeadButton.addEventListener("click", () => this.addBead());
      this.dom.clearBraceletButton.addEventListener("click", () => {
        this.state.studio.beads = [];
        this.currentId=null;this.draftTitle="我的手链";this.state.studio.editorOpen=false;
        this.state.studio.selectedBeadIndex = null;
        this.saveStudio();
        this.renderStudio();
      });
      this.dom.copyBraceletButton.addEventListener("click", () => this.copyBracelet());

      this.dom.removeBeadButton.addEventListener("click", () => this.removeSelectedBead());
      this.dom.moveBeadLeft.addEventListener("click", () => this.moveSelectedBead(-1));
      this.dom.moveBeadRight.addEventListener("click", () => this.moveSelectedBead(1));
      this.dom.insertBeadLeft.addEventListener("click", () => this.insertSelectedBead(-1));
      this.dom.insertBeadRight.addEventListener("click", () => this.insertSelectedBead(1));
      this.dom.closeBeadEditor.addEventListener("click",()=>this.endEdit());
      this.dom.closeBeadPicker.addEventListener("click", () => {
        this.dom.beadPickerModal.hidden = true;
      });
      this.dom.beadPickerModal.addEventListener("click", (event) => {
        if (event.target === this.dom.beadPickerModal) {
          this.dom.beadPickerModal.hidden = true;
        }
      });
      this.dom.beadPickerTabs.addEventListener("click", (event) => {
        const button = event.target.closest("[data-picker-tab]");
        if (!button) return;
        Object.assign(this.state.studio.picker,{tab:button.dataset.pickerTab,search:"",color:"all"});
        this.renderBeadPicker();
      });
      this.dom.beadPickerSearch.addEventListener("input", () => {
        this.state.studio.picker.search = this.dom.beadPickerSearch.value.trim();
        this.renderBeadPicker();
      });
      this.dom.beadPickerColor.addEventListener("change", () => {
        this.state.studio.picker.color = this.dom.beadPickerColor.value;
        this.renderBeadPicker();
      });
      this.dom.editorSize.addEventListener("click", (event) => {
        const button = event.target.closest("[data-editor-size]");
        if (!button) return;
        this.changeSelectedBeadSize(Number(button.dataset.editorSize));
      });

      this.dom.addDetailButton.addEventListener("click", () => {
        this.setTool("pick");
        this.state.studio.selectedStoneId = this.state.detailId;
        this.state.studio.group=CORE_CRYSTAL_IDS.has(this.state.detailId)?"stone":"other";
        this.dom.stoneSearch.value=this.state.studio.search="";
        this.renderStonePicker();
        this.state.studio.selectedSize = 8;
        this.addBead();
        this.switchView("studio");
      });
      this.dom.shareDetailButton.addEventListener("click", () => this.openDetailShareCard());
      this.dom.favoriteDetailButton.addEventListener("click", () => {
        this.toggleFavorite(this.state.detailId);
      });
      this.dom.librarySearch.addEventListener("input", () => {
        this.state.library.search = this.dom.librarySearch.value.trim();
        this.renderCrystalIndex();
      });
      this.dom.libraryScope.addEventListener("click", (event) => {
        const button = event.target.closest("[data-scope]");
        if (!button) return;
        this.state.library.scope = button.dataset.scope;this.dom.crystalIndex.scrollTop=0;
        this.renderCrystalIndex();
      });
      [this.dom.libraryColorFilter, this.dom.libraryFeatureFilter, this.dom.librarySceneFilter, this.dom.libraryBudgetFilter].forEach(
        (select) => {
          select.addEventListener("change", () => {
            this.state.library.color = this.dom.libraryColorFilter.value;
            this.state.library.feature = this.dom.libraryFeatureFilter.value;
            this.state.library.scene = this.dom.librarySceneFilter.value;
            this.state.library.budget = this.dom.libraryBudgetFilter.value;
            this.renderCrystalIndex();
          });
        },
      );
      this.dom.shareResultButton.addEventListener("click", () => this.openShareCard());
      this.dom.closeShareButton.addEventListener("click", () => {
        this.dom.shareModal.hidden = true;
      });
      this.dom.shareModal.addEventListener("click", (event) => {
        if (event.target === this.dom.shareModal) this.dom.shareModal.hidden = true;
      });
      this.dom.copyPurchaseButton.addEventListener("click", () => this.copyPurchaseList(this.state.result?.recipe));
      this.dom.purchaseResultButton.addEventListener("click", () => this.openPurchaseModal());
      this.dom.detailPurchaseButton.addEventListener("click", () => {
        this.openPurchaseModal(this.buildDetailPurchaseRecipe());
      });
      this.dom.closePurchaseButton.addEventListener("click", () => {
        this.dom.purchaseModal.hidden = true;
      });
      this.dom.purchaseModal.addEventListener("click", (event) => {
        if (event.target === this.dom.purchaseModal) this.dom.purchaseModal.hidden = true;
      });
      this.dom.purchaseCopyButton.addEventListener("click", () => this.copyPurchaseList());
      this.dom.purchaseShareButton.addEventListener("click", () => {
        this.dom.purchaseModal.hidden = true;
        this.openShareCard();
      });
      this.dom.profileStartTest.addEventListener("click", () => this.switchView("test"));
      this.dom.profileOpenStudio.addEventListener("click", () => this.switchView("studio"));
      this.dom.clearRecentButton.addEventListener("click", () => {
        this.state.recent = [];
        this.saveStringList("crystal-recent-v1", this.state.recent);
        this.renderProfile();
      });
      this.dom.openPortraitButton.addEventListener("click", () => this.openPortrait());
      this.dom.closePortraitButton.addEventListener("click", () => {
        this.dom.portraitModal.hidden = true;
      });
      this.dom.portraitModal.addEventListener("click", (event) => {
        if (event.target === this.dom.portraitModal) {
          this.dom.portraitModal.hidden = true;
        }
      });
      this.dom.portraitPrevButton.addEventListener("click", () => this.changePortraitStep(-1));
      this.dom.portraitNextButton.addEventListener("click", () => this.changePortraitStep(1));
    }

    observeCanvases() {
      if (!window.ResizeObserver) return;
      const observer = new ResizeObserver(() => {
        this.renderStudioCanvas();
        this.renderResultCanvas();
        this.renderDetailCanvas();
      });
      observer.observe(this.dom.studioBracelet);
      observer.observe(this.dom.resultBracelet);
      observer.observe(this.dom.detailGemCanvas);
    }

    switchView(view,route=true) {
      if(route&&location.hash!=="#"+view){
        try{history.pushState(null,"","#"+view)}catch{}
      }
      if(view!=="studio"){this.state.studio.editorOpen=false;this.state.studio.selectedBeadIndex=null}
      if(this.state.view!==view){
        for(const id of ["share-modal","bead-picker-modal","portrait-modal","purchase-modal"])el(id).hidden=true;
        document.querySelectorAll("dialog[open]").forEach(n=>n.close());
      }
      document.body.dataset.page=view;
      this.state.view = view;
      this.dom.navButtons.forEach((button) => {
        const active = button.dataset.view === view;
        button.classList.toggle("is-active", active);
        if(active)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
      });
      this.dom.views.forEach((panel) => {
        const active = panel.dataset.viewPanel === view;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
      window.scrollTo({top:0,behavior:"instant"});
      if(view==="studio"){
        this.renderStonePicker();this.renderStudio();
      }
      if(view==="home"){this.drawMini();this.showFolio(this.folioIndex)}
      if(view==="profile"){this.renderProfile();this.renderWorks()}
      if(view==="library"){
        if(this.state.library.budget!=="all")this.renderCrystalIndex();
        this.renderDetailPrice(CRYSTAL_MAP.get(this.state.detailId));
        this.renderDetailCanvas();
      }
      if(view==="test"){
        const result=this.state.result,target=this.state.wristCm*10+this.ease;
        if(result&&target!==result.target&&!this.dom.resultContent.hidden){
          Object.assign(result,balancedRecipe(result.primary,result.support,result.balance,this.state.wristCm,this.ease,result.sequence),{target});
          result.energies=this.combineEnergies(result.beads);
          this.renderResult(false);
        }else this.renderResultCanvas();
      }
    }

    clearMatch(){
      if(!this.state.result)return;
      this.dom.emptyResult.hidden=false;
      this.dom.resultContent.hidden=true;
      this.dom.engineStatus.textContent="等待选择";
      this.state.result=null;
    }

    setSource(source) {
      if(this.state.source!==source)this.clearMatch();
      this.state.source = source;
      this.dom.sourceTabs.forEach((button) => {
        const active = button.dataset.source === source;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", String(active));
      });
      this.renderSourceChoices();
    }

    renderSourceChoices() {
      const config = SOURCE_CONFIG[this.state.source];
      this.dom.sourceTitle.textContent = config.title;
      this.dom.sourceCopy.textContent = config.copy;
      this.dom.choiceArea.classList.toggle("issues", this.state.source === "issue");
      this.dom.choiceArea.innerHTML = config.items
        .map((item) => {
          const selected = this.isSourceItemSelected(item.id);
          return `
            <button class="choice-button${selected ? " is-selected" : ""}" type="button" data-item-id="${item.id}">
              <span>${escapeHtml(item.name)}</span>
              <small>${escapeHtml(item.short)}</small>
            </button>
          `;
        })
        .join("");

      this.dom.choiceArea.querySelectorAll("[data-item-id]").forEach((button) => {
        button.addEventListener("click", () => this.selectSourceItem(button.dataset.itemId));
      });
      this.updateSelectionState();
    }

    isSourceItemSelected(itemId) {
      if (this.state.source === "issue") return this.state.selections.issue.includes(itemId);
      return this.state.selections[this.state.source] === itemId;
    }

    selectSourceItem(itemId) {
      const config = SOURCE_CONFIG[this.state.source];
      if (config.multiple) {
        const current = this.state.selections.issue;
        if (current.includes(itemId)) {
          this.state.selections.issue = current.filter((id) => id !== itemId);
        } else if (current.length >= config.limit) {
          this.showToast(`最多选择 ${config.limit} 项，先取消一个再继续`);
          return;
        } else {
          this.state.selections.issue = [...current, itemId];
        }
      } else {
        this.state.selections[this.state.source] = itemId;
      }
      this.clearMatch();
      this.renderSourceChoices();
    }

    selectedItems() {
      const config = SOURCE_CONFIG[this.state.source];
      if (config.multiple) {
        return config.items.filter((item) => this.state.selections.issue.includes(item.id));
      }
      return config.items.filter((item) => item.id === this.state.selections[this.state.source]);
    }

    updateSelectionState() {
      const selected = this.selectedItems();
      const labels = selected.map((item) => item.name);
      this.dom.selectionNote.querySelector("span:first-child").textContent = labels.length
        ? `已选择：${labels.join("、")}`
        : "未选择";
      this.dom.analyzeButton.disabled = selected.length === 0;
      this.dom.analyzeLabel.textContent = selected.length ? "看看我的配色" : "请先完成选择";
    }

    analyze() {
      if(!this.selectedItems().length)return;
      this.state.result=this.buildResult();
      this.renderResult();
      this.dom.analyzeLabel.textContent="重新搭配";
      this.dom.engineStatus.textContent="测配完成";
    }

    buildResult() {
      const selected = this.selectedItems();
      const scoreMap = new Map(CORE_CRYSTALS.map((crystal) => [crystal.id, 0.1 + (hashString(crystal.id) % 11) / 100]));
      const addScores = (ids, weights) => {
        ids.forEach((id, index) => {
          scoreMap.set(id, (scoreMap.get(id) || 0) + (weights[index] || weights.at(-1) || 1));
        });
      };

      if (this.state.source === "issue") {
        selected.forEach((issue) => addScores(issue.ids, [6, 4, 2.5]));
      } else {
        selected.forEach((item) => addScores(item.ids, [8, 5, 3]));
      }

      const ranked = CORE_CRYSTALS.map((crystal) => ({
        crystal,
        score: scoreMap.get(crystal.id) || 0,
      })).sort((first, second) => second.score - first.score || first.crystal.id.localeCompare(second.crystal.id));

      const [primary, support, balance] = ranked.slice(0, 3).map((item) => item.crystal);
      const sequence=hashString(selected.map(item=>item.id).join("-"))%5;
      const {recipe,beads}=balancedRecipe(primary,support,balance,this.state.wristCm,this.ease,sequence);
      const title=selected.length===1?selected[0].title:`${shortName(primary.name)} · ${shortName(support.name)}`;
      const story=selected.length===1?selected[0].story:`用${primary.name}的${study[primary.name][0].split(" · ")[0]}打底，让${support.name}穿插其间。小一号的${balance.name}把整圈分成几段。`;
      const energies = this.combineEnergies(beads);
      const quote = this.pickQuote(selected);
      const sourceLabel = {zodiac:"星座",element:"五行",mbti:"MBTI",issue:"心情"}[this.state.source];

      return {
        primary,
        support,
        balance,
        recipe,
        beads,
        energies,
        quote,
        sourceLabel,
        title,story,sequence,target:this.state.wristCm*10+this.ease,
        selectedLabels: selected.map((item) => item.name),
      };
    }

    pickQuote(selected) {
      let index = hashString(`${this.state.source}-${selected.map((item) => item.id).join("-")}`) % QUOTES.length;
      if (this.state.source === "issue" && selected[0]) {
        const issueIndex = ISSUES.findIndex((issue) => issue.id === selected[0].id);
        index = (issueIndex * 3 + selected.length) % QUOTES.length;
      }
      return QUOTES[index];
    }

    combineEnergies(beads) {
      if (!beads.length) {
        return Object.fromEntries(ENERGY_DIMENSIONS.map((dimension) => [dimension.key, 0]));
      }
      const weighted = Object.fromEntries(ENERGY_DIMENSIONS.map((dimension) => [dimension.key, 0]));
      let totalWeight = 0;
      beads.forEach((bead) => {
        const crystal = CRYSTAL_MAP.get(bead.stoneId);
        if (!crystal) return;
        const weight = Math.max(1, bead.size / 8);
        totalWeight += weight;
        ENERGY_DIMENSIONS.forEach((dimension) => {
          weighted[dimension.key] += crystal.energies[dimension.key] * weight;
        });
      });
      return Object.fromEntries(
        ENERGY_DIMENSIONS.map((dimension) => [dimension.key, Math.round(weighted[dimension.key] / (totalWeight||1))]),
      );
    }

    renderResult(scroll=true) {
      const result = this.state.result;
      if (!result) return;
      this.dom.emptyResult.hidden = true;
      this.dom.resultContent.hidden = false;
      this.dom.resultContent.classList.remove("is-revealing");
      void this.dom.resultContent.offsetWidth;
      this.dom.resultContent.classList.add("is-revealing");

      this.dom.resultMatchLabel.textContent = `${result.selectedLabels.join("、")}　/　${result.title}`;
      this.dom.primaryName.textContent = result.primary.name;
      this.dom.primaryEn.textContent = study[result.primary.name][0];
      this.dom.primaryMeaning.textContent = result.story;
      this.dom.primaryTags.innerHTML = result.primary.tags
        .map((tag) => `<span>${escapeHtml(tag)}</span>`)
        .join("");

      this.dom.recipeStrip.innerHTML = result.recipe
        .map(
          (item) => `
            <div class="recipe-chip">
              ${this.gemThumbMarkup(item.crystal)}
              <span>
                <strong>${escapeHtml(item.role)} · ${escapeHtml(item.crystal.name)}</strong>
                <small>${item.count} 颗 · ${item.size} mm</small>
              </span>
            </div>
          `,
        )
        .join("");

      this.renderEnergyChart(this.dom.resultEnergyChart, result.energies);
      const dominant = this.dominantDimension(result.energies);
      this.dom.energyDominantLabel.textContent = `${dominant.label}领先`;

      this.dom.ritualList.innerHTML = [
        {
          title: `主石 · ${result.primary.name}`,
          copy: result.primary.usage,
        },
        {
          title: `辅石 · ${result.support.name}`,
          copy: result.support.usage,
        },
        {
          title: `组合练习 · ${result.balance.name}`,
          copy: `佩戴或拿起这组水晶时，看看哪颗珠子最吸引你。顺着它的纹路慢慢看一圈，再写下今天想完成的一件小事。`,
        },
      ]
        .map(
          (item, index) => `
            <article class="ritual-item">
              <span class="ritual-number">${index + 1}</span>
              <strong>${escapeHtml(item.title)}</strong>
              <p>${escapeHtml(item.copy)}</p>
            </article>
          `,
        )
        .join("");

      this.dom.quoteText.textContent = result.quote.text;
      this.dom.quoteAuthor.textContent = `—— ${result.quote.author}`;
      requestAnimationFrame(() => this.renderResultCanvas());
      if (scroll && this.compact.matches) {
        scrollToItem(this.dom.resultPanel);
      }
      this.renderPurchasePlan(result.recipe);
      this.renderStoreMatches(result.recipe, this.dom.resultStoreMatch);
      this.renderProfile();
    }

    renderEnergyChart(container, energies) {
      const dominant = this.dominantDimension(energies);
      const labels = ENERGY_DIMENSIONS.map((dimension) => `${dimension.label}${energies[dimension.key] || 0}`).join("，");
      container.setAttribute("aria-label", `情绪力量柱状图：${labels}，最高为${dominant.label}`);
      container.innerHTML = ENERGY_DIMENSIONS.map(
        (dimension) => `
          <div class="energy-item">
            <div class="energy-bar-track">
              <div class="energy-bar" style="--value:${energies[dimension.key] || 0};--bar-color:${dimension.color}">
                <span class="energy-value">${energies[dimension.key] || 0}</span>
              </div>
            </div>
            <span class="energy-label">${dimension.label}</span>
          </div>
        `,
      ).join("");
    }

    dominantDimension(energies) {
      return ENERGY_DIMENSIONS.reduce((best, dimension) =>
        (energies[dimension.key] || 0) > (energies[best.key] || 0) ? dimension : best,
      );
    }

    useRecipeInStudio() {
      if (!this.state.result) return;
      this.state.studio.beads=cloneBeads(this.state.result.beads);
      this.currentId=null;this.draftTitle=this.state.result.title;this.setTool("pick");this.state.studio.editorOpen=false;
      this.state.studio.selectedBeadIndex = null;
      this.state.studio.selectedStoneId = this.state.result.primary.id;
      this.state.studio.group="stone";
      this.dom.stoneSearch.value=this.state.studio.search="";
      this.renderStonePicker();
      this.saveStudio();
      this.renderStudio();
      this.switchView("studio");
      this.showToast("推荐配方已放进串珠台");
    }

    gemThumbMarkup(crystal,variant=0) {
      const style = crystal.beadStyle || BEAD_STYLE_BY_ID[crystal.id] || "crystal";
      const realImage = tile(crystal,variant)?.src||crystal.realImage;
      const cell=tile(crystal,variant);
      const region=cell?'--zoom:'+400/cell.side+'%;--at:'+[(cell.cx-cell.side/2),(cell.cy-cell.side/2)].map(x=>(x*100/(4-cell.side))+'%').join(' ')+';':'';
      const spacerClass = style === "spacer" ? " spacer-thumb" : "";
      return `
        <span
          class="gem-thumb ${cell?"atlas":""} bead-style-${style}${realImage ? " has-live-image" : ""}${spacerClass}"
          style="${region}--gem-color:${crystal.color};--gem-dark:${crystal.dark};--gem-light:${crystal.light};${realImage ? `--live-image:url('${realImage}');` : ""}"
          data-style="${style}"
          aria-hidden="true"
        ></span>
      `;
    }

    renderStudio() {
      this.renderSizeSelector();
      this.renderSequence();
      this.renderStudioStats();
      this.refreshDesk();
      this.renderStudioCanvas();
      this.renderProfile();
    }

    renderStudioStats() {
      const beads = this.state.studio.beads;
      const energies = this.combineEnergies(beads);
      const dominant = this.dominantDimension(energies);
      const uniqueStones = new Set(
        beads.filter((bead) => !isSpacerBead(bead)).map((bead) => bead.stoneId),
      ).size;
      const averageSize = beads.length
        ? beads.reduce((total, bead) => total + bead.size, 0) / beads.length
        : 0;
      const priceEstimate = beads.reduce((total, bead) => {
        const entity = beadEntity(bead);
        return total + (entity ? singleBeadPrice(entity, bead.size) : 0);
      }, 0);
      const priceBounds = {
        min: Math.max(0, Math.round(priceEstimate * 0.86)),
        max: Math.round(priceEstimate * 1.16),
      };

      this.dom.beadCount.textContent = `${beads.length} 颗`;
      this.dom.studioCanvasEmpty.hidden = beads.length > 0;
      this.dom.braceletPrice.textContent = beads.length
        ? formatPriceRange(priceBounds)
        : "¥0";
      this.dom.braceletPriceNote.textContent = beads.length
        ? "按珠型与用量模拟，非商家报价"
        : "加入珠子后自动计算";
      this.dom.compositionStats.innerHTML = `
        <div class="stat-tile">
          <span>珠子总数</span>
          <strong>${beads.length} 颗</strong>
        </div>
        <div class="stat-tile">
          <span>平均珠径</span>
          <strong>${beads.length ? `${formatNumber(averageSize)} mm` : "—"}</strong>
        </div>
        <div class="stat-tile">
          <span>水晶种类</span>
          <strong>${uniqueStones} 种</strong>
        </div>
      `;

      if (!uniqueStones) {
        this.dom.studioEnergyLabel.textContent = beads.length?"先加一颗水晶":"等待添加";
        this.dom.studioEnergyChart.innerHTML = ENERGY_DIMENSIONS.map(
          (dimension) => `
            <div class="energy-item">
              <div class="energy-bar-track"><div class="energy-bar" style="--value:0;--bar-color:${dimension.color}"></div></div>
              <span class="energy-label">${dimension.label}</span>
            </div>
          `,
        ).join("");
        return;
      }

      this.dom.studioEnergyLabel.textContent = `${dominant.label}领先`;
      this.renderEnergyChart(this.dom.studioEnergyChart, energies);
    }

    renderBeadPicker() {
      const picker = this.state.studio.picker;
      this.dom.beadPickerTabs.querySelectorAll("[data-picker-tab]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.pickerTab === picker.tab);
      });
      this.dom.beadPickerToolbar.hidden = picker.tab === "spacer";

      if (this.dom.beadPickerColor.options.length <= 1) {
        this.dom.beadPickerColor.innerHTML = [
          '<option value="all">全部颜色</option>',
          ...COLOR_FILTERS.map((filter) => `<option value="${filter.id}">${filter.label}</option>`),
        ].join("");
      }
      this.dom.beadPickerSearch.value = picker.search;
      this.dom.beadPickerColor.value = picker.color;

      const query = picker.search.toLowerCase();
      let items = [];
      if (picker.tab === "spacer") {
        items = SPACERS.filter((spacer) =>
          `${spacer.name} ${spacer.tags.join(" ")}`.toLowerCase().includes(query),
        );
      } else {
        items = byGroup(picker.tab).filter((crystal) => {
          if (
            picker.color !== "all" &&
            colorBucket(crystal) !== picker.color
          ) {
            return false;
          }
          return matchesName(crystal,query);
        });
      }
      this.dom.beadPickerGrid.innerHTML = items.length
        ? items
            .map(
              (item) => `
                <button
                  class="bead-picker-item"
                  type="button"
                  data-picker-kind="${picker.tab==="spacer"?"spacer":"stone"}"
                  data-picker-id="${item.id}"
                >
                  ${this.gemThumbMarkup(item)}
                  <span>
                    <strong>${escapeHtml(item.name)}</strong>
                    <small>${escapeHtml(item.emotion || item.tags.join(" · "))} · ${priceTierForCrystal(item).label}</small>
                    <em class="stone-price">约 ${formatPrice(singleBeadPrice(item, item.size || 8))}/颗</em>
                  </span>
                </button>
              `,
            )
            .join("")
        : '<div class="profile-empty">没有找到符合条件的珠子。</div>';
      this.dom.beadPickerGrid.querySelectorAll("[data-picker-id]").forEach((button) => {
        button.addEventListener("click", () =>
          this.insertPickedBead(button.dataset.pickerKind, button.dataset.pickerId),
        );
      });
    }

    openBeadPicker(replace=false) {
      this.replacing=replace;
      const current=this.state.studio.beads[this.state.studio.selectedBeadIndex];
      if(!current){this.showToast("先点选一颗珠子");return}
      document.querySelector(".bead-picker-heading .panel-kicker").textContent=replace?"替换这颗":"插入一颗";
      document.querySelector(".bead-picker-heading h2").textContent=replace?`替换${beadEntity(current).name} · ${current.size} mm`:`插在${beadEntity(current).name}之后`;
      if (this.state.studio.selectedBeadIndex === null) {
        this.showToast("先点选一颗珠子");
        return;
      }
      this.state.studio.picker.tab = "stone";
      this.state.studio.picker.search = "";
      this.state.studio.picker.color = "all";
      this.renderBeadPicker();
      this.dom.beadPickerModal.hidden = false;

    }

    insertPickedBead(kind, id) {
      const index = this.state.studio.selectedBeadIndex;
      if (index === null) return;
      const item=kind==="spacer"?SPACER_MAP.get(id):CRYSTAL_MAP.get(id);
      const size=this.replacing?this.state.studio.beads[index].size:this.state.studio.selectedSize;
      const bead=newBead(item,size),position=this.replacing?index:index+1;
      this.state.studio.beads.splice(position,this.replacing?1:0,bead);
      this.state.studio.selectedBeadIndex=null;
      this.state.studio.editorOpen = false;
      this.saveStudio();
      this.dom.beadPickerModal.hidden = true;
      this.renderStudio();
      const entity = beadEntity(bead);
      this.showToast(`${this.replacing?"已换成":"已加入"}${entity?.name || "珠子"}`);
    }

    renderSequence() {
      const beads = this.state.studio.beads;
      const selectedIndex = this.state.studio.selectedBeadIndex;
      if (!beads.length) {
        this.dom.sequenceList.innerHTML = '<div class="sequence-empty">暂时没有珠子<br />先选一颗加入手链</div>';
      } else {
        this.dom.sequenceList.innerHTML = beads
          .map((bead, index) => {
            const crystal = beadEntity(bead);
            if (!crystal) return "";
            return `
              <div
                class="sequence-item${index === selectedIndex ? " is-selected" : ""}"
                data-sequence-index="${index}" tabindex="0" role="button" aria-label="第 ${index+1} 颗 ${escapeHtml(crystal.name)} ${bead.size} mm，点击编辑"
                draggable="true"
              >
                <span class="drag-handle" aria-hidden="true">${two(index+1)}</span>
                ${this.gemThumbMarkup(crystal,bead.variant||0)}
                <span class="sequence-copy">
                  <strong>${escapeHtml(crystal.name)}</strong>
                  <small>${escapeHtml(crystal.tags.join(" · "))}</small>
                </span>
                <span class="sequence-size">${bead.size} mm</span>
              </div>
            `;
          })
          .join("");

        this.dom.sequenceList.querySelectorAll("[data-sequence-index]").forEach((item) => {
          item.addEventListener("click", () => {
            this.state.studio.selectedBeadIndex = Number(item.dataset.sequenceIndex);
            this.state.studio.editorOpen = true;
            this.renderStudio();
          });
          item.onkeydown=e=>{if(["Enter"," "].includes(e.key)){e.preventDefault();item.click()}};
          item.addEventListener("dragstart", (event) => {
            this.dragIndex = Number(item.dataset.sequenceIndex);
            item.classList.add("is-dragging");
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", String(this.dragIndex));
          });
          item.addEventListener("dragend", () => {
            this.dragIndex = null;
            item.classList.remove("is-dragging");
          });
          item.addEventListener("dragover", (event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
          });
          item.addEventListener("drop", (event) => {
            event.preventDefault();
            const from = Number(event.dataTransfer.getData("text/plain"));
            const to = Number(item.dataset.sequenceIndex);
            this.reorderBead(from, to);
          });
        });
      }
      this.updateBeadEditor();
    }

    updateBeadEditor() {
      const index = this.state.studio.selectedBeadIndex;
      const bead = index === null ? null : this.state.studio.beads[index];
      const editorBead = this.state.studio.editorOpen ? bead : null;
      this.dom.beadEditor.hidden = !editorBead;

      if (!editorBead) return;
      const crystal = beadEntity(editorBead);
      this.dom.editorStoneName.textContent = crystal.name;
      const textures=el("texture-choices");
      textures.hidden=varietyCount(crystal)<2;
      if(!textures.hidden){
        const count=varietyCount(crystal);
        textures.innerHTML='<span>挑纹理</span>'+Array.from({length:count},(_,n)=>
          `<button type="button" data-texture="${n}" aria-pressed="${(editorBead.variant??0)%count===n}" aria-label="纹理 ${n+1}">${this.gemThumbMarkup(crystal,n)}</button>`
        ).join("");
      }
      this.dom.editorSize.querySelectorAll("[data-editor-size]").forEach((button) => {
        const selected=Number(button.dataset.editorSize)===editorBead.size;
        button.classList.toggle("is-active",selected);
        button.setAttribute("role","radio");button.setAttribute("aria-checked",selected);
      });
      this.dom.moveBeadLeft.disabled = index === 0;
      this.dom.moveBeadRight.disabled = index === this.state.studio.beads.length - 1;
    }

    reorderBead(from, to) {
      if (!Number.isInteger(from) || !Number.isInteger(to) || from === to) return;
      const beads = this.state.studio.beads;
      if(from<0||to<0||Math.max(from,to)>=beads.length)return;
      const [moved] = beads.splice(from, 1);
      beads.splice(to, 0, moved);
      this.state.studio.selectedBeadIndex = to;
      this.saveStudio();
      this.renderStudio();
    }

    insertSelectedBead(offset) {
      const index = this.state.studio.selectedBeadIndex;
      if (index === null) return;
      const beads = this.state.studio.beads;
      const source = beads[index];
      if (!source) return;
      const insertIndex = offset < 0 ? index : index + 1;
      beads.splice(insertIndex,0,{...source});
      this.state.studio.selectedBeadIndex = insertIndex;
      this.saveStudio();
      this.renderStudio();
      const crystal = beadEntity(source);
      this.showToast(`已向${offset < 0 ? "前" : "后"}复制一颗${crystal?.name || "珠子"}`);
    }

    removeSelectedBead() {
      const index = this.state.studio.selectedBeadIndex;
      if (index === null) return;
      this.state.studio.beads.splice(index, 1);
      this.state.studio.editorOpen=false;
      this.state.studio.selectedBeadIndex = this.state.studio.beads.length
        ? clamp(index, 0, this.state.studio.beads.length - 1)
        : null;
      this.saveStudio();
      this.renderStudio();
    }

    moveSelectedBead(direction) {
      const index = this.state.studio.selectedBeadIndex;
      if (index === null) return;
      const target = index + direction;
      if (target < 0 || target >= this.state.studio.beads.length) return;
      this.reorderBead(index, target);
    }

    changeSelectedBeadSize(size) {
      const index = this.state.studio.selectedBeadIndex;
      if (index === null) return;
      this.state.studio.beads[index].size = size;
      this.saveStudio();
      this.renderStudio();
    }

    renderStudioCanvas() {
      this.drawBracelet(
        this.dom.studioBracelet,
        this.state.studio.beads,
        this.state.studio.selectedBeadIndex,
      );
    }

    renderResultCanvas() {
      if (!this.state.result || this.dom.resultContent.hidden) return;
      this.drawBracelet(this.dom.resultBracelet, this.state.result.beads, null);
    }

    // A single renderer for the editor, saved thumbnails and full-resolution cards.
    imageFor(src){
      if(!src)return null;
      let img=this.crystalImages.get(src);
      if(!img){
        img=new Image();img.decoding="async";
        img.addEventListener("load",()=>this.queueImageRedraw(),{once:true});
        this.crystalImages.set(src,img);img.src=src;
      }
      return img;
    }

    async ensureImages(beads){
      const urls=new Set(beads.map(b=>{
        const stone=beadEntity(b);
        return tile(stone,b.variant||0)?.src||stone.realImage;
      }).filter(Boolean));
      await Promise.all([...urls].map(src=>{
        const image=this.imageFor(src);
        if(image.complete&&image.naturalWidth)return undefined;
        return image.decode?image.decode().catch(()=>{}):new Promise(resolve=>{image.onload=image.onerror=resolve});
      }));
    }

    queueImageRedraw(){
      if(this.imageRedrawQueued)return;
      this.imageRedrawQueued=true;
      requestAnimationFrame(()=>{
        this.imageRedrawQueued=false;
        if(this.state.view==="studio")this.renderStudioCanvas();
        if(this.state.view==="test")this.renderResultCanvas();
        if(this.state.view==="library")this.renderDetailCanvas();
        if(this.state.view==="profile")this.drawWorks();
        if(this.state.view==="home")this.drawMini();
        if(el("portrait-look"))this.paintPreview(el("portrait-look"),this.state.portrait.result.beads,"sand");
        if(el("fit-dialog").open)this.previewFit();
        if(el("thread-dialog").open)this.paintThread();
        if(el("pairing-dialog").open&&this.arrangement?.beads)this.paintPreview(el("pairing-canvas"),this.arrangement.beads,"sand");
        if(el("review-dialog").open)this.reviewPaint();
        if(el("pattern-dialog").open&&this.patternPreview)this.paintPreview(el("pattern-canvas"),this.patternPreview,this.ground);
        if(el("work-dialog").open)this.paintPreview(el("save-thumb"),this.state.studio.beads,this.ground);
        if(el("photo-dialog").open&&el("photo-canvas"))this.paintPreview(el("photo-canvas"),this.state.studio.beads,this.ground);
      });
    }

    realBeadImage(crystal){
      const img=this.imageFor(crystal?.realImage);
      return img?.naturalWidth?img:null;
    }

    surface(ctx,w,h,bg){
      const ink=grounds[bgIndex(bg)];
      const light=ctx.createLinearGradient(0,0,w*.76,h*1.12);
      light.addColorStop(0,ink.base);light.addColorStop(.24,ink.light);
      light.addColorStop(.64,ink.base);light.addColorStop(1,ink.dark);
      ctx.fillStyle=light;ctx.fillRect(0,0,w,h);
      // Diffuse raking light and a fine, deterministic paper grain.
      if(!this.grain){
        this.grain=document.createElement("canvas");this.grain.width=this.grain.height=160;
        const context=this.grain.getContext("2d"),pixels=context.createImageData(160,160);
        let seed=936123;
        for(let i=0;i<pixels.data.length;i+=4){
          seed=(Math.imul(1664525,seed)+1013904223)>>>0;
          pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed>>>24;
          pixels.data[i+3]=9;
        }
        context.putImageData(pixels,0,0);
      }
      ctx.fillStyle=ctx.createPattern(this.grain,"repeat");ctx.fillRect(0,0,w,h);
    }

    drawBracelet(canvas,beads,selectedIndex){
      const rect=canvas.getBoundingClientRect();
      if(rect.width<12||rect.height<12)return;
      const dpr=Math.min(Math.max(1.5,window.devicePixelRatio||1),3);
      const w=rect.width,h=rect.height;
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
        canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      }
      const ctx=canvas.getContext("2d");
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const studio=canvas===this.dom.studioBracelet;
      const bg=studio?this.ground:"sand";
      this.surface(ctx,w,h,bg);
      const hits=this.paintRing(ctx,w/2,h/2,Math.min(w,h)*.885,beads,bg,selectedIndex);
      this.braceletHits.set(canvas,hits);
      if(studio){
        canvas.parentElement.dataset.ground=bg;
        canvas.setAttribute("aria-label",beads.length?`${beads.length} 颗珠子，点按编辑。也可在珠序中编辑。`:"手链为空");
      }
    }

    paintPreview(canvas,beads,bg,transparent=false){
      const w=canvas.width,h=canvas.height,ctx=canvas.getContext("2d");
      ctx.clearRect(0,0,w,h);if(!transparent)this.surface(ctx,w,h,bg);
      this.paintRing(ctx,w/2,h/2,Math.min(w,h)*(transparent?.95:.88),beads,bg,null);
    }

    paintRing(ctx,x,y,d,beads,bg,selected){
      if(!beads.length){
        ctx.save();ctx.strokeStyle=bg==="ink"?"#ffffff70":"#77534b67";
        ctx.lineWidth=Math.max(1.3,d*.004);ctx.setLineDash([4,6]);
        ctx.beginPath();ctx.arc(x,y,d*.41,0,2*Math.PI);ctx.stroke();ctx.restore();
        return [];
      }
      const {radius,angles}=geometry(beads);
      const maxDiameter=Math.max(...beads.map(b=>b.size));
      const scale=d/Math.max(2*radius+maxDiameter,4.7*maxDiameter);
      const r=radius*scale;
      const hits=beads.map((b,i)=>{
        const angle=angles[i];
        return {index:i,x:x+Math.cos(angle)*r,y:y+Math.sin(angle)*r,radius:b.size*scale/2,angle};
      });
      ctx.save();
      if(beads.length>1){
        ctx.beginPath();
        if(beads.length===2){ctx.moveTo(hits[0].x,hits[0].y);ctx.lineTo(hits[1].x,hits[1].y)}
        else ctx.arc(x,y,r,0,2*Math.PI);
        ctx.lineWidth=Math.max(.65,scale*.38);ctx.strokeStyle=bg==="ink"?"#e3d0bb99":"#85684d80";ctx.stroke();
      }
      for(const hit of hits){
        const stone=beadEntity(beads[hit.index]);
        this.contact(ctx,hit.x,hit.y,hit.radius,stone,bg);
      }
      hits.forEach(hit=>{
        const b=beads[hit.index];
        this.drawBead(ctx,hit.x,hit.y,hit.radius,beadEntity(b),b.variant??hit.index,hit.index===selected,hit.angle,true,hit.index);
      });
      ctx.restore();
      return hits;
    }

    contact(ctx,x,y,r,crystal,bg){
      const isMetal=crystal.beadStyle==="spacer";
      ctx.save();ctx.translate(x+r*.21,y+r*.35);
      ctx.scale(isMetal?.81:1,.87);
      const shade=ctx.createRadialGradient(0,0,r*.28,0,0,r*1.27);
      shade.addColorStop(0,"#190d17ac");shade.addColorStop(.5,"#351e2450");shade.addColorStop(1,"#170a1300");
      ctx.fillStyle=shade;ctx.fillRect(-1.4*r,-1.4*r,2.8*r,2.8*r);
      if(!isMetal&&bg!=="ink"&&!/碧玉|青金石|绿松石|朱砂|虎眼|玛瑙/.test(crystal.name)){
        ctx.translate(.12*r,.48*r);ctx.rotate(-.52);ctx.scale(1,.43);
        const halo=ctx.createRadialGradient(0,0,0,0,0,r*.76);
        halo.addColorStop(0,crystal.light);halo.addColorStop(.58,crystal.color);halo.addColorStop(1,"transparent");
        ctx.globalCompositeOperation="screen";ctx.globalAlpha=.53;ctx.fillStyle=halo;
        ctx.fillRect(-r,-r,2*r,2*r);
      }
      ctx.restore();
    }

    drawBead(context,x,y,radius,crystal,index,selected,angle=0,hasShadow=false,sequence=0){
      context.save();
      if(!hasShadow)this.contact(context,x,y,radius,crystal,"sand");
      context.translate(x,y);
      if(crystal.beadStyle==="spacer"){
        context.save();
        context.rotate(angle+Math.PI/2);
        const image=this.realBeadImage(crystal);
        const w=radius*(crystal.type==="disc"?1.32:2.06);
        const h=w*(crystal.type==="disc"?1.85:clamp(image?image.naturalHeight/image.naturalWidth:1,.78,1.18));
        if(image)context.drawImage(image,-w/2,-h/2,w,h);
        else{context.fillStyle=crystal.color;context.fillRect(-w/2,-h/2,w,h)}
        context.restore();
      }else{
        const cell=tile(crystal,index);
        const image=this.imageFor(cell?.src||crystal.realImage);
        context.save();
        context.beginPath();context.arc(0,0,radius,0,Math.PI*2);context.clip();
        context.fillStyle=crystal.dark;context.fillRect(-radius,-radius,2*radius,2*radius);
        if(image?.naturalWidth){
          const d=radius*2;
          context.imageSmoothingEnabled=true;
          context.imageSmoothingQuality="high";
          if(cell){
            const w=image.naturalWidth/4,h=image.naturalHeight/4,z=cell.side;
            context.rotate(Math.sin(sequence*5.527)*.12);
            context.drawImage(image,(cell.cx-z/2)*w,(cell.cy-z/2)*h,w*z,h*z,-radius,-radius,d,d);
          }else context.drawImage(image,-radius*1.055,-radius*1.055,d*1.055,d*1.055);
        }else{
          context.fillStyle=crystal.color;context.fillRect(-radius,-radius,radius*2,radius*2);
          this.drawBeadTexture(context,0,0,radius,crystal,index);
        }
        const edge=context.createRadialGradient(0,0,radius*.67,0,0,radius);
        edge.addColorStop(0,"#27102200");edge.addColorStop(.82,"#27102219");edge.addColorStop(1,"#27102238");
        context.fillStyle=edge;context.fillRect(-radius,-radius,2*radius,2*radius);
        context.restore();
      }
      if(selected){
        context.beginPath();context.arc(0,0,radius+2,0,2*Math.PI);
        context.lineWidth=4;context.strokeStyle="#fff8ed";context.stroke();
        context.lineWidth=2;context.strokeStyle="#754053";context.stroke();
      }
      context.restore();
    }

    drawBeadTexture(context, x, y, radius, crystal, index) {
      const style = crystal.beadStyle || BEAD_STYLE_BY_ID[crystal.id] || "crystal";
      let seed = (hashString(crystal.id) + index * 977) >>> 0;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967295;
      };

      if (style === "clear") {
        context.strokeStyle = "rgba(255, 255, 255, 0.34)";
        context.lineWidth = Math.max(0.8, radius * 0.045);
        context.beginPath();
        context.moveTo(x - radius * 0.86, y + radius * 0.05);
        context.lineTo(x - radius * 0.22, y - radius * 0.06);
        context.lineTo(x + radius * 0.2, y - radius * 0.56);
        context.moveTo(x - radius * 0.24, y + radius * 0.1);
        context.lineTo(x + radius * 0.56, y + radius * 0.6);
        context.stroke();
        context.fillStyle = "rgba(255, 255, 255, 0.14)";
        for (let point = 0; point < 4; point += 1) {
          context.beginPath();
          context.arc(
            x + (random() - 0.5) * radius * 1.2,
            y + (random() - 0.5) * radius * 1.2,
            Math.max(0.7, radius * (0.018 + random() * 0.025)),
            0,
            Math.PI * 2,
          );
          context.fill();
        }
        return;
      }

      if (style === "cat-eye") {
        const angle = index % 2 ? -0.55 : 0.55;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        const sheen = context.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
        sheen.addColorStop(0, "rgba(255, 255, 255, 0)");
        sheen.addColorStop(0.36, "rgba(255, 255, 255, 0.06)");
        sheen.addColorStop(0.48, "rgba(255, 255, 255, 0.48)");
        sheen.addColorStop(0.52, "rgba(255, 255, 255, 0.18)");
        sheen.addColorStop(0.65, "rgba(255, 255, 255, 0.03)");
        sheen.addColorStop(1, "rgba(0, 0, 0, 0.08)");
        context.fillStyle = sheen;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        return;
      }

      if (style === "banded") {
        context.strokeStyle = crystal.id === "black-agate" ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.2)";
        context.lineWidth = Math.max(1, radius * 0.06);
        for (let line = -2; line <= 2; line += 1) {
          context.beginPath();
          context.moveTo(x - radius * 1.05, y + line * radius * 0.28 - radius * 0.08);
          context.bezierCurveTo(
            x - radius * 0.34,
            y + line * radius * 0.24 + radius * 0.1,
            x + radius * 0.25,
            y + line * radius * 0.32 - radius * 0.08,
            x + radius * 1.05,
            y + line * radius * 0.24,
          );
          context.stroke();
        }
        return;
      }

      if (style === "matrix") {
        for (let point = 0; point < 15; point += 1) {
          const angle = random() * Math.PI * 2;
          const distance = Math.sqrt(random()) * radius * 0.72;
          const dotRadius = Math.max(0.7, radius * (0.012 + random() * 0.026));
          context.fillStyle = point % 3 === 0 ? "rgba(255, 255, 255, 0.18)" : rgbaFromHex(crystal.dark, 0.2);
          context.beginPath();
          context.arc(
            x + Math.cos(angle) * distance,
            y + Math.sin(angle) * distance,
            dotRadius,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
        return;
      }

      if (style === "flakes") {
        for (let point = 0; point < 11; point += 1) {
          const px = x + (random() - 0.5) * radius * 1.15;
          const py = y + (random() - 0.5) * radius * 1.15;
          context.fillStyle = point % 4 === 0 ? "rgba(255, 255, 255, 0.35)" : rgbaFromHex(crystal.light, 0.22);
          context.beginPath();
          context.arc(px, py, Math.max(0.6, radius * (0.018 + random() * 0.032)), 0, Math.PI * 2);
          context.fill();
        }
        return;
      }

      if (style === "cloudy") {
        for (let patch = 0; patch < 3; patch += 1) {
          const px = x + (random() - 0.5) * radius * 0.72;
          const py = y + (random() - 0.5) * radius * 0.72;
          const cloud = context.createRadialGradient(px, py, 0, px, py, radius * (0.34 + random() * 0.18));
          cloud.addColorStop(0, "rgba(255, 255, 255, 0.26)");
          cloud.addColorStop(1, "rgba(255, 255, 255, 0)");
          context.fillStyle = cloud;
          context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        }
        return;
      }

      context.strokeStyle = "rgba(255, 255, 255, 0.2)";
      context.lineWidth = Math.max(0.8, radius * 0.026);
      context.beginPath();
      context.moveTo(x - radius * 0.8, y - radius * 0.2);
      context.lineTo(x - radius * 0.08, y + radius * 0.05);
      context.lineTo(x + radius * 0.22, y - radius * 0.56);
      context.moveTo(x - radius * 0.14, y + radius * 0.08);
      context.lineTo(x + radius * 0.48, y + radius * 0.58);
      context.stroke();
    }

    renderLibraryFilters() {
      const fill = (select, filters, allLabel) => {
        select.innerHTML = [
          `<option value="all">${allLabel}</option>`,
          ...filters.map((filter) => `<option value="${filter.id}">${filter.label}</option>`),
          filters===SCENE_FILTERS?'<option value="other">其他</option>':"",
        ].join("");
      };
      fill(this.dom.libraryColorFilter, COLOR_FILTERS, "全部颜色");
      fill(this.dom.libraryFeatureFilter, FEATURE_FILTERS, "全部特征");
      fill(this.dom.librarySceneFilter, SCENE_FILTERS, "全部场景");
      this.dom.libraryBudgetFilter.innerHTML = [
        '<option value="all">全部预算</option>',
        ...BUDGET_FILTERS.map((filter) => `<option value="${filter.id}">${filter.label}</option>`),
      ].join("");
      this.dom.libraryColorFilter.value = this.state.library.color;
      this.dom.libraryFeatureFilter.value = this.state.library.feature;
      this.dom.librarySceneFilter.value = this.state.library.scene;
      this.dom.libraryBudgetFilter.value = this.state.library.budget;
    }

    filteredCrystals() {
      const query = this.state.library.search.toLowerCase();
      return CRYSTALS.filter((crystal) => {
        if (this.state.library.scope !== "all" && (this.state.library.scope === "featured") !== CORE_CRYSTAL_IDS.has(crystal.id)) {
          return false;
        }
        if (query) {
          if (!matchesName(crystal,query)) return false;
        }
        if (this.state.library.color !== "all" && colorBucket(crystal) !== this.state.library.color) {
          return false;
        }
        if (this.state.library.feature !== "all" && featureBucket(crystal) !== this.state.library.feature) {
          return false;
        }
        if (this.state.library.scene !== "all" && sceneBucket(crystal) !== this.state.library.scene) {
          return false;
        }
        if (this.state.library.budget !== "all" && budgetBucket(crystal,this.solidCount()) !== this.state.library.budget) {
          return false;
        }
        return true;
      });
    }

    trackRecent(id) {
      this.state.recent = [id, ...this.state.recent.filter((item) => item !== id)].slice(0, 12);
      this.saveStringList("crystal-recent-v1", this.state.recent);
    }

    toggleFavorite(id) {
      const exists = this.state.favorites.includes(id);
      this.state.favorites = exists
        ? this.state.favorites.filter((item) => item !== id)
        : [id, ...this.state.favorites];
      this.saveStringList("crystal-favorites-v1", this.state.favorites);
      const crystal = CRYSTAL_MAP.get(id);
      this.renderFavoriteButton(crystal);
      this.renderProfile();
      this.renderCrystalIndex();
      this.showToast(exists ? `已取消收藏${crystal ? ` · ${crystal.name}` : ""}` : `已收藏${crystal ? ` · ${crystal.name}` : ""}`);
    }

    renderFavoriteButton(crystal) {
      if (!crystal) return;
      const active = this.state.favorites.includes(crystal.id);
      this.dom.favoriteDetailButton.classList.toggle("is-active", active);
      this.dom.favoriteDetailButton.textContent = active ? "已收藏" : "收藏这颗";
    }

    crystalCare(crystal) {
      const style = crystal.beadStyle || BEAD_STYLE_BY_ID[crystal.id] || "crystal";
      if (style === "matrix" || style === "flakes") {
        return "避免香水、清洁剂和长时间浸泡。用软布擦拭表面，缝隙可用软毛刷轻扫。";
      }
      if (style === "banded") {
        return "避免高温、暴晒和染色液体，和硬物分开收纳，以免碰撞留下划痕。";
      }
      if (style === "cloudy") {
        return "适合日常佩戴，避免强力磕碰。定期用清水快速冲洗并擦干，保持柔润光泽。";
      }
      if (style === "cat-eye") {
        return "避免长期暴晒，以免光泽变淡。收纳时单独放置，减少表面磨损。";
      }
      return "避免剧烈碰撞和长时间暴晒，佩戴后用柔软干布擦拭，单独收纳即可。";
    }

    crystalPairing(crystal) {
      const tags = crystal.tags.slice(0, 2).join("、");
      const matches = CORE_CRYSTALS
        .filter((item) => item.id !== crystal.id && item.tags.some((tag) => crystal.tags.includes(tag)))
        .slice(0, 2)
        .map((item) => item.name);
      return matches.length
        ? `可以搭配${matches.join("、")}，延续“${tags}”的感觉。`
        : `适合单独作为主石，也可以搭配白水晶提升整体的轻盈感。`;
    }

    crystalSizeNote(crystal) {
      const focus=study[crystal.name]?.[1]||"纹理";
      return `6–8 mm 适合轻巧的整串。想近看${focus}，可以只把正中一颗换成 10–12 mm。`;
    }

    renderDetailGallery(crystal) {
      const variants=varietyCount(crystal)>1;
      const refs=CORE_CRYSTAL_GALLERY[crystal.id]||[];
      const gallery=this.dom.detailGallery,section=this.dom.detailGallerySection;
      const examples=variants?Array.from({length:varietyCount(crystal)},(_,n)=>this.gemThumbMarkup(crystal,n)):
        refs.map(src=>`<img src="${escapeHtml(src)}" alt="${escapeHtml(crystal.name)}纹理参考" loading="lazy">`);
      section.hidden=!examples.length;
      section.querySelector('.panel-kicker').textContent=variants?'AI 圆珠效果示意':'原素材局部 · 纹理参考';
      section.querySelector('h3').textContent=variants?"同一品种的不同纹理":"放大观察颜色和纹路";
      gallery.style.setProperty("--examples",examples.length);
      gallery.innerHTML=examples.map((img,i)=>`<button type="button" aria-label="放大第${i+1}张">${img}</button>`).join('');
      const open=(start=0,photos=false)=>{
        let box=el('gem-zoom');
        if(!box){
          box=document.createElement('dialog');
          box.id="gem-zoom";box.setAttribute("aria-labelledby","zoom-title");
          document.body.append(box);
        }
        const count=photos?examples.length:varietyCount(crystal);
        let position=start;
        box.innerHTML=`<form method="dialog"><strong id="zoom-title">${escapeHtml(crystal.name)}</strong>
          <button class="round-btn" aria-label="关闭">${icon('x')}</button></form>
          <div id="zoom-stage"></div>
          <div class="rotate-row" ${count>1?"":"hidden"}>
            <button type="button" id="prev-gem" class="round-btn" aria-label="上一款">${icon('left')}</button>
            <span id="variant-count" aria-live="polite"></span>
            <button type="button" id="next-gem" class="round-btn" aria-label="下一款">${icon('right')}</button>
          </div>
          <p>${photos?"局部纹理参考":"AI 圆珠示意"} · 色泽、纹路与品相以实物为准。</p>
          ${photos?"":'<button type="button" class="primary-action" id="add-gem-variant">把这颗加入手链 · 8 mm</button>'}`;
        const turn=step=>{
          position=(position+step+count)%count;
          el("zoom-stage").innerHTML=photos?examples[position]:this.gemThumbMarkup(crystal,position);
          el("variant-count").textContent=`${photos?"纹理":"珠样"}　${two(position+1)} / ${two(count)}`;
        };
        el("prev-gem").onclick=()=>turn(-1);el("next-gem").onclick=()=>turn(1);
        swipe(el("zoom-stage"),turn);
        box.onkeydown=e=>{
          if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}
        };
        if(!photos)el("add-gem-variant").onclick=()=>{
          box.close();this.setStone(crystal);this.setTool("pick");
          this.state.studio.selectedSize=8;this.addBead(position);
          this.switchView("studio");this.showToast("已加入所选珠样");
        };
        turn(0);box.showModal();box.scrollTop=0;
      };
      gallery.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>open(i,!variants));
      const stage=this.dom.detailGemCanvas.parentElement;
      stage.tabIndex=0;stage.setAttribute('role','button');stage.setAttribute('aria-label','放大圆珠示意');
      stage.onclick=()=>open();
      stage.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open()}};
    }

    renderDetailExtras(crystal) {
      this.dom.detailCare.textContent = this.crystalCare(crystal);
      const partners=study[crystal.name]?.[3].split(" ");
      this.dom.detailPairing.textContent = partners?`先试${partners[0]}和${partners[1]}。可在「试串配色」里切换主石，比较不同的用色比例。`:this.crystalPairing(crystal);
      this.dom.detailSizeNote.textContent = this.crystalSizeNote(crystal);
    }

    profileItemMarkup(crystal, action) {
      return `
        <button class="profile-item" type="button" data-profile-id="${crystal.id}">
          ${this.gemThumbMarkup(crystal)}
          <span>
            <strong>${escapeHtml(crystal.name)}</strong>
            <small>${escapeHtml(crystal.emotion)}</small>
          </span>
          <span class="text-action">${action}</span>
        </button>
      `;
    }

    renderProfileList(container, ids, action, emptyText, favoriteAction) {
      const items = ids.map((id) => CRYSTAL_MAP.get(id)).filter(Boolean);
      container.innerHTML = items.length
        ? items
            .map((crystal) => this.profileItemMarkup(crystal, favoriteAction && this.state.favorites.includes(crystal.id) ? "已收藏" : action))
            .join("")
        : `<div class="profile-empty">${emptyText}</div>`;
      container.querySelectorAll("[data-profile-id]").forEach((button) => {
        button.addEventListener("click", () => {
          this.goToStone(button.dataset.profileId);
        });
      });
    }

    renderProfile() {
      el("badge-works").textContent=this.works.length;
      el("backup-all").disabled=!this.works.length&&!this.state.favorites.length;
      this.dom.profileFavoriteCount.textContent = String(this.state.favorites.length);
      this.dom.profileRecentCount.textContent = String(this.state.recent.length);
      this.dom.profileBeadCount.textContent = `${this.state.studio.beads.length} 颗`;
      this.dom.profileFavoriteNote.textContent = this.state.favorites.length
        ? "已收藏"
        : "还没有收藏";
      const portraitText = this.state.portrait.result
        ? `人格画像：${this.state.portrait.result.title}。`
        : "";
      this.dom.profileResultNote.textContent = [
        portraitText,
        this.state.result
          ? `上次结果：${this.state.result.primary.name} · ${this.state.result.support.name} · ${this.state.result.balance.name}`
          : portraitText
            ? ""
            : "还没有测配结果，先去完成一次水晶测配吧。",
      ].join("");
      this.renderProfileList(
        this.dom.favoriteCrystalList,
        this.state.favorites,
        "查看",
        "在详情页点一下收藏，喜欢的水晶就会出现在这里。",
        false,
      );
      this.renderProfileList(
        this.dom.recentCrystalList,
        this.state.recent,
        "再看",
        "你最近查看的水晶会记录在这里。",
        false,
      );
    }

    openPortrait() {
      this.state.portrait = {
        step: 0,
        favorites: [],
        zodiac: null,
        element: null,
        mbti: null,
        result: null,
      };
      this.renderPortraitStep();
      this.dom.portraitModal.hidden = false;
    }

    changePortraitStep(direction) {
      const portrait = this.state.portrait;
      if (direction > 0) {
        if (portrait.step === 0 && !portrait.favorites.length) {
          this.showToast("先选择至少一种喜欢的水晶");
          return;
        }
        if (portrait.step === 1 && !portrait.zodiac) {
          this.showToast("先选择你的星座");
          return;
        }
        if (portrait.step === 2 && !portrait.element) {
          this.showToast("先选择一种五行力量");
          return;
        }
        if (portrait.step === 3) {
          if (!portrait.mbti) {
            this.showToast("先选择你的人格类型");
            return;
          }
          this.generatePortrait();
          return;
        }
        if (portrait.step === 4) {
          this.applyPortraitRecipe();
          return;
        }
        portrait.step = Math.min(4, portrait.step + 1);
      } else {
        portrait.step = Math.max(0, portrait.step - 1);
      }
      this.renderPortraitStep();
    }

    portraitAverage(ids) {
      const crystals = ids.map((id) => CRYSTAL_MAP.get(id)).filter(Boolean);
      if (!crystals.length) {
        return Object.fromEntries(ENERGY_DIMENSIONS.map((dimension) => [dimension.key, 50]));
      }
      return Object.fromEntries(
        ENERGY_DIMENSIONS.map((dimension) => [
          dimension.key,
          crystals.reduce((total, crystal) => total + crystal.energies[dimension.key], 0) /
            crystals.length,
        ]),
      );
    }

    weightedPortraitEnergy(parts) {
      const totalWeight = sum(parts.map((part) => part.weight));
      return Object.fromEntries(
        ENERGY_DIMENSIONS.map((dimension) => [
          dimension.key,
          parts.reduce(
            (total, part) =>
              total + (part.energy[dimension.key] || 0) * (part.weight / totalWeight),
            0,
          ),
        ]),
      );
    }

    portraitScore(crystal, target) {
      return ENERGY_DIMENSIONS.reduce(
        (total, dimension) =>
          total + target[dimension.key] * crystal.energies[dimension.key],
        0,
      );
    }

    generatePortrait() {
      const portrait = this.state.portrait;
      const favoriteCrystals = portrait.favorites
        .map((id) => CRYSTAL_MAP.get(id))
        .filter(Boolean);
      const zodiac = ZODIAC.find((item) => item.id === portrait.zodiac);
      const element = ELEMENTS.find((item) => item.id === portrait.element);
      const mbti = MBTI.find((item) => item.id === portrait.mbti);
      if (!favoriteCrystals.length || !zodiac || !element || !mbti) return;

      const energies = this.weightedPortraitEnergy([
        { energy: this.portraitAverage(portrait.favorites), weight: 0.4 },
        { energy: this.portraitAverage(zodiac.ids), weight: 0.2 },
        { energy: this.portraitAverage(element.ids), weight: 0.2 },
        { energy: this.portraitAverage(mbti.ids), weight: 0.2 },
      ]);
      const ranked = [...ENERGY_DIMENSIONS].sort(
        (first, second) => energies[second.key] - energies[first.key],
      );
      const primaryDimension = ranked[0];

      const lowestDimension = ranked[ranked.length - 1];
      const profile = PORTRAIT_PROFILES[primaryDimension.key];

      const primary = [...favoriteCrystals].sort(
        (first, second) =>
          this.portraitScore(second, energies) - this.portraitScore(first, energies),
      )[0];
      const picked=favoriteCrystals.filter(c=>c.id!==primary.id);
      const remaining = CORE_CRYSTALS.filter((crystal) => crystal.id !== primary.id);
      const support = [...(picked.length?picked:remaining)].sort(
        (first, second) =>
          this.portraitScore(second, energies) - this.portraitScore(first, energies),
      )[0];
      const balancePool = (picked.length>1?picked:remaining).filter((crystal) => crystal.id !== support.id);
      const balance = [...balancePool].sort((first, second) => {
        const firstScore =
          first.energies[lowestDimension.key] +
          first.energies[ranked[ranked.length - 2].key] +
          this.portraitScore(first, energies) * 0.18;
        const secondScore =
          second.energies[lowestDimension.key] +
          second.energies[ranked[ranked.length - 2].key] +
          this.portraitScore(second, energies) * 0.18;
        return secondScore - firstScore;
      })[0];

      const {recipe,beads}=balancedRecipe(primary,support,balance,this.state.wristCm,this.ease);
      portrait.result = {
        beads,
        title: profile.title,
        description: `${profile.copy} 以你选中的${primary.name}为主色，配上${study[support.name][0].split(" · ")[0]}，用小一号的${balance.name}收尾。`,
        strength: profile.strength,
        caution: profile.caution,
        advice: profile.advice,
        energies,
        dimensions: ranked,
        primary,
        support,
        balance,
        recipe,
      };
      portrait.step = 4;
      this.renderPortraitStep();
    }

    renderPortraitOption(item, selected, type) {
      if (type === "crystal") {
        return `
          <button class="portrait-option${selected ? " is-selected" : ""}" type="button" data-portrait-value="${item.id}">
            ${this.gemThumbMarkup(item)}
            <span>
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.emotion)}</small>
            </span>
          </button>
        `;
      }
      return `
        <button class="portrait-option is-text${selected ? " is-selected" : ""}" type="button" data-portrait-value="${item.id}">
          <span>
            <strong>${escapeHtml(item.name)}</strong>
            <small>${escapeHtml(item.short || item.emotion || "")}</small>
          </span>
        </button>
      `;
    }

    renderPortraitStep() {
      const portrait = this.state.portrait;
      const stepCopy = [
        "最多选择 3 种，跟随第一感觉即可。",
        "选择你的太阳星座，或者最像你的星座。",
        "选择此刻更想靠近的五行力量。",
        "选择最接近你的 MBTI 人格类型。",
        "从你选的颜色找到一组搭配。画像仅供娱乐。",
      ];
      const stepTitle = [
        "先选你喜欢的水晶",
        "你的星座",
        "此刻的五行",
        "你的人格类型",
        portrait.result?.title || "你的水晶人格",
      ];
      if(this.lastPortraitStep!==portrait.step)this.dom.portraitBody.scrollTop=0;
      this.lastPortraitStep=portrait.step;
      this.dom.portraitStepTitle.textContent = stepTitle[portrait.step];
      this.dom.portraitStepCopy.textContent = stepCopy[portrait.step];
      this.dom.portraitProgressBar.style.width = `${((portrait.step + 1) / 5) * 100}%`;
      this.dom.portraitPrevButton.disabled = portrait.step === 0;
      this.dom.portraitNextButton.disabled=![portrait.favorites.length,portrait.zodiac,portrait.element,portrait.mbti,true][portrait.step];
      if(portrait.step===0)this.dom.portraitStepCopy.textContent=`已选 ${portrait.favorites.length} / 3　·　从喜欢的珠子里选一至三种。`;
      this.dom.portraitNextButton.textContent =
        portrait.step === 3 ? "生成画像" : portrait.step === 4 ? "用此配方串珠" : "下一步";

      if (portrait.step === 0) {
        this.dom.portraitBody.innerHTML = `<div class="portrait-grid">${CORE_CRYSTALS.map((crystal) =>
          this.renderPortraitOption(crystal, portrait.favorites.includes(crystal.id), "crystal"),
        ).join("")}</div>`;
      } else if (portrait.step === 1) {
        this.dom.portraitBody.innerHTML = `<div class="portrait-grid">${ZODIAC.map((item) =>
          this.renderPortraitOption(item, portrait.zodiac === item.id, "text"),
        ).join("")}</div>`;
      } else if (portrait.step === 2) {
        this.dom.portraitBody.innerHTML = `<div class="portrait-grid">${ELEMENTS.map((item) =>
          this.renderPortraitOption(item, portrait.element === item.id, "text"),
        ).join("")}</div>`;
      } else if (portrait.step === 3) {
        this.dom.portraitBody.innerHTML = `<div class="portrait-grid">${MBTI.map((item) =>
          this.renderPortraitOption(item, portrait.mbti === item.id, "text"),
        ).join("")}</div>`;
      } else if (portrait.result) {
        const result = portrait.result;
        this.dom.portraitBody.innerHTML = `
          <div class="portrait-result">
            <div class="portrait-band">
              <canvas id="portrait-look" width="680" height="520" role="img" aria-label="画像配色预览"></canvas>
              <div><p class="panel-kicker">你的配色　 /　${result.beads.length} 颗</p><h3>${result.recipe.map(r=>escapeHtml(shortName(r.crystal.name))).join(" · ")}</h3>
              <p>${escapeHtml(result.description)}</p></div>
            </div>
            <div class="portrait-result-grid">
              <article><span>你的优势</span><p>${escapeHtml(result.strength)}</p></article>
              <article><span>需要留意</span><p>${escapeHtml(result.caution)}</p></article>
              <article><span>行动建议</span><p>${escapeHtml(result.advice)}</p></article>
              <article><span>主要偏好</span><p>${escapeHtml(result.dimensions[0].label)} · ${escapeHtml(result.dimensions[1].label)}</p></article>
            </div>
            <div class="portrait-recommendations">
              ${result.recipe
                .map(
                  (item, index) => `
                    <div class="portrait-recommendation">
                      ${this.gemThumbMarkup(item.crystal)}
                      <span>
                        <strong>${escapeHtml(item.role)} · ${escapeHtml(item.crystal.name)}</strong>
                        <small>${item.size} mm × ${item.count} 颗　·　${study[item.crystal.name][1]}</small>
                      </span>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </div>
        `;
      }

      if(el("portrait-look"))this.paintPreview(el("portrait-look"),portrait.result.beads,"sand");
      this.dom.portraitBody.querySelectorAll("[data-portrait-value]").forEach((button) => {
        button.setAttribute("aria-pressed",button.classList.contains("is-selected"));
        button.addEventListener("click", () => {
          const value = button.dataset.portraitValue;
          if (portrait.step === 0) {
            if (portrait.favorites.includes(value)) {
              portrait.favorites = portrait.favorites.filter((id) => id !== value);
            } else if (portrait.favorites.length < 3) {
              portrait.favorites = [...portrait.favorites, value];
            } else {
              this.dom.portraitStepCopy.textContent="已选满 3 种。再点一次选中的珠子，可以取消。";
              return;
            }
          } else if (portrait.step === 1) {
            portrait.zodiac = value;
          } else if (portrait.step === 2) {
            portrait.element = value;
          } else if (portrait.step === 3) {
            portrait.mbti = value;
          }
          this.renderPortraitStep();
          const chosen=[...this.dom.portraitBody.querySelectorAll("[data-portrait-value]")].find(n=>n.dataset.portraitValue===value);
          chosen?.focus({preventScroll:true});
        });
      });
    }

    applyPortraitRecipe() {
      const result = this.state.portrait.result;
      if (!result) return;
      this.state.studio.beads=cloneBeads(result.beads);
      this.currentId=null;this.draftTitle="晶石画像 · "+result.primary.name;this.setTool("pick");
      this.state.studio.selectedStoneId = result.primary.id;
      this.state.studio.group="stone";
      this.dom.stoneSearch.value=this.state.studio.search="";
      this.renderStonePicker();
      this.state.studio.selectedBeadIndex = null;
      this.state.studio.editorOpen = false;
      this.saveStudio();
      this.dom.portraitModal.hidden = true;
      this.switchView("studio");
      this.showToast("人格画像配方已放进串珠台");
    }

    renderImageCredits() {
      if (!this.dom.imageCreditsList) return;
      this.dom.imageCreditsList.innerHTML = CRYSTALS.map((crystal) => {
        const credit = IMAGE_DATA[crystal.id];
        if (!credit) return "";
        return `
          <a class="image-credit-item" href="${escapeHtml(credit.source)}" target="_blank" rel="noreferrer">
            <strong>${escapeHtml(crystal.name)} · ${escapeHtml(credit.creator)}</strong>
            <span>${escapeHtml(credit.title)}</span>
            <span>${escapeHtml(credit.license)} · Wikimedia Commons</span>
          </a>
        `;
      }).join("");
    }

    selectCrystalDetail(id,track=true) {
      const crystal = CRYSTAL_MAP.get(id) || CRYSTALS[0];
      this.state.detailId = crystal.id;
      if (track&&this.state.view === "library") this.trackRecent(crystal.id);
      if (this.dom.crystalIndex.children.length) {
        this.dom.crystalIndex.querySelectorAll("[data-detail-id]").forEach((button) => {
          button.classList.toggle("is-selected",button.dataset.detailId===crystal.id);
          button.setAttribute("aria-pressed",button.dataset.detailId===crystal.id);
        });
      }
      this.paintCompare();this.renderStudy(crystal);
      this.dom.detailName.textContent = crystal.name;
      const sample=study[crystal.name];
      this.dom.detailEn.textContent=/[A-Za-z]/.test(crystal.en)?crystal.en:sample?.[0]||crystal.en;
      this.dom.detailMeaning.textContent=sample?`${sample[1]}　/　${varietyCount(crystal)>1?varietyCount(crystal)+" 款珠样":"点图看细节"}`:crystal.meaning;
      const notesEl=document.getElementById("material-notes");
      notesEl.textContent=notes[crystal.id]||"";
      notesEl.hidden=Boolean(study[crystal.name])||!notesEl.textContent;
      this.dom.detailTags.innerHTML = crystal.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
      this.dom.detailEmotion.textContent = crystal.emotion;
      this.dom.detailElement.textContent = crystal.element;
      this.dom.detailRitual.textContent = crystal.usage;
      this.renderDetailGallery(crystal);
      this.renderDetailExtras(crystal);
      this.renderDetailPrice(crystal);
      this.renderFavoriteButton(crystal);
      this.renderEnergyChart(this.dom.detailEnergyChart, crystal.energies);
      requestAnimationFrame(() => this.renderDetailCanvas());
    }

    renderDetailCanvas() {
      if (document.getElementById("view-library").hidden) return;
      const crystal = CRYSTAL_MAP.get(this.state.detailId);
      this.drawSingleGem(this.dom.detailGemCanvas, crystal);
    }

    drawSingleGem(canvas, crystal) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = rect.width;
      const height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const context = canvas.getContext("2d");
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      const radius = Math.min(width * 0.37, height * 0.4);
      this.drawBead(context, width * 0.5, height * 0.5, radius, crystal, 0, false);
    }

    renderPurchasePlan(recipe = this.state.result?.recipe) {
      if (!recipe?.length) {
        this.dom.purchasePlan.innerHTML = "";
        return;
      }
      const range = recipePriceRange(recipe);
      this.dom.purchasePlan.innerHTML = `
        <div class="purchase-plan-heading">
          <div>
            <p class="panel-kicker">配方用料</p>
            <h3>模拟预算</h3>
          </div>
          <span class="purchase-price">${formatPriceRange(range)}</span>
        </div>
        <div class="purchase-plan-grid">
          ${recipe
            .map(
              (item) => `
                <div class="purchase-item">
                  ${this.gemThumbMarkup(item.crystal)}
                  <span>
                    <strong>${escapeHtml(item.role)} · ${escapeHtml(item.crystal.name)}</strong>
                    <small>${priceTierForCrystal(item.crystal).label} · ${item.size} mm × ${item.count} 颗 · 约 ${formatPrice(
                      singleBeadPrice(item.crystal, item.size) * item.count,
                    )}</small>
                  </span>
                </div>
              `,
            )
            .join("")}
        </div>
        <p class="purchase-note">参考价按常见天然水晶珠估算，实际以商家库存、等级、珠径和天然特征为准。</p>
      `;
    }

    energySimilarity(sourceCrystal, targetCrystal) {
      if (!sourceCrystal || !targetCrystal) return 0;
      const total = ENERGY_DIMENSIONS.reduce((sum, dimension) => {
        const source = Number(sourceCrystal.energies?.[dimension.key] || 0);
        const target = Number(targetCrystal.energies?.[dimension.key] || 0);
        return sum + Math.abs(source - target);
      }, 0);
      return 1 - total / (ENERGY_DIMENSIONS.length * 100);
    }

    colorSimilarity(sourceColor, targetColor) {
      const normalize = (value) => String(value || "").replace("#", "");
      const toRgb = (value) => {
        const hex = normalize(value).padEnd(6, "0").slice(0, 6);
        return [
          parseInt(hex.slice(0, 2), 16) || 0,
          parseInt(hex.slice(2, 4), 16) || 0,
          parseInt(hex.slice(4, 6), 16) || 0,
        ];
      };
      const toHsl = (value) => {
        const [red, green, blue] = toRgb(value).map((channel) => channel / 255);
        const max = Math.max(red, green, blue);
        const min = Math.min(red, green, blue);
        const lightness = (max + min) / 2;
        if (max === min) return { hue: 0, saturation: 0, lightness };
        const delta = max - min;
        const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
        let hue = 0;
        if (max === red) hue = ((green - blue) / delta + (green < blue ? 6 : 0)) * 60;
        else if (max === green) hue = ((blue - red) / delta + 2) * 60;
        else hue = ((red - green) / delta + 4) * 60;
        return { hue, saturation, lightness };
      };

      const source = toHsl(sourceColor);
      const target = toHsl(targetColor);
      if (source.saturation < 0.12 || target.saturation < 0.12) {
        const lightnessGap = Math.abs(source.lightness - target.lightness);
        return Math.max(0.35, 0.72 - lightnessGap);
      }
      const rawDifference = Math.abs(source.hue - target.hue);
      const hueDifference = Math.min(rawDifference, 360 - rawDifference);
      return 1 - hueDifference / 180;
    }

    bestProductMatchForStore(store, recommendedCrystal, exactOnly = false, force = false) {
      let best = null;
      STORE_DATA.products
        .filter((product) => product.storeId === store.id)
        .forEach((product) => {
          product.crystalIds.forEach((crystalId) => {
            const candidate = CRYSTAL_MAP.get(crystalId);
            if (!candidate) return;
            const exact = crystalId === recommendedCrystal.id;
            if (exactOnly && !exact) return;
            const energySimilarity = exact
              ? 1
              : this.energySimilarity(candidate, recommendedCrystal);
            const colorSimilarity = exact
              ? 1
              : this.colorSimilarity(candidate.light || candidate.color, recommendedCrystal.light || recommendedCrystal.color);
            const similarity = exact
              ? 1
              : energySimilarity * 0.72 + colorSimilarity * 0.28;
            if (!exact && !force && similarity < 0.86) return;
            if (!best || similarity > best.similarity) {
              best = {
                store,
                product,
                candidate,
                similarity,
                exact,
                fallback: !exact && force,
              };
            }
          });
        });
      return best;
    }

    storeMatchesForRecipe(recipe) {
      return recipe.map((item) => ({
        item,
        matches: (() => {
          const exactMatches = SHOP_LINKS.map((store) =>
            this.bestProductMatchForStore(store, item.crystal, true),
          ).filter(Boolean);
          if (exactMatches.length) return exactMatches;
          const similarMatches = SHOP_LINKS.map((store) =>
            this.bestProductMatchForStore(store, item.crystal),
          ).filter(Boolean);
          if (similarMatches.length) return similarMatches;
          return SHOP_LINKS.map((store) =>
            this.bestProductMatchForStore(store, item.crystal, false, true),
          ).filter(Boolean);
        })(),
      }));
    }

    renderStoreMatches(recipe, container) {
      if (!container) return;
      const groups = this.storeMatchesForRecipe(recipe || []);
      if (!groups.length || !groups.some((group) => group.matches.length)) {
        container.innerHTML = `
          <div class="store-match-empty">
            暂无自动匹配款，可直接把清单发给客服寻找相似情绪力量的水晶。
          </div>
        `;
        return;
      }

      container.innerHTML = `
        <div class="store-match-heading">
          <div>
            <p class="panel-kicker">店铺现货匹配</p>
            <h3>推荐水晶对应的店铺款式</h3>
          </div>
          <span class="section-note">按情绪力量相近度</span>
        </div>
        <div class="store-match-groups">
          ${groups
            .map((group) => {
              if (!group.matches.length) return "";
              return `
                <div class="store-match-group">
                  <div class="store-match-role">
                    ${escapeHtml(group.item.role)} · ${escapeHtml(group.item.crystal.name)}
                  </div>
                  <div class="store-match-options">
                    ${group.matches
                      .map(
                        (match) => `
                          <a class="store-match-option" href="${escapeHtml(match.product.url || match.store.url)}" target="_blank" rel="noopener noreferrer">
                            <span class="store-match-store">${escapeHtml(match.store.name)}</span>
                            <strong>${escapeHtml(match.product.name)}</strong>
                            <small>${
                              match.exact
                                ? "同类水晶款，进店确认库存"
                                : match.fallback
                                  ? `当前能量最接近款，与${escapeHtml(group.item.crystal.name)}方向相近`
                                  : `与${escapeHtml(group.item.crystal.name)}情绪力量相近`
                            }</small>
                          </a>
                        `,
                      )
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    renderShopLinks() {
      const markup = SHOP_LINKS.map(
        (shop, index) => `
          <article class="shop-link-card">
            <span class="shop-link-mark">${String(index + 1).padStart(2, "0")}</span>
            <span class="shop-link-copy">
              <strong>${escapeHtml(shop.name)}</strong>
              <small>${escapeHtml(shop.note || "拼多多水晶店铺 · 成品与定制搭配")}</small>
            </span>
            <span class="shop-link-actions">
              <a class="secondary-action small" href="${escapeHtml(shop.url)}" target="_blank" rel="noopener noreferrer">进入店铺</a>
              <button class="text-action" type="button" data-copy-shop="${escapeHtml(shop.url)}">复制链接</button>
            </span>
          </article>
        `,
      ).join("");

      [this.dom.profileShopLinks, this.dom.purchaseShopLinks].forEach((container) => {
        if (container) container.innerHTML = markup;
      });
      document.querySelectorAll("[data-copy-shop]").forEach((button) => {
        button.addEventListener("click", () => {
          this.copyText(button.dataset.copyShop, "店铺链接已复制");
        });
      });
    }

    purchaseSummaryMarkup(recipe) {
      return recipe
        .map(
          (item) => `
            <div class="purchase-summary-line">
              <span>${escapeHtml(item.role)}</span>
              <strong>${escapeHtml(item.crystal.name)} · ${item.size} mm × ${item.count} 颗</strong>
            </div>
          `,
        )
        .join("");
    }

    buildDetailPurchaseRecipe() {
      const crystal = CRYSTAL_MAP.get(this.state.detailId) || CRYSTALS[0];
      return [{role:"日常手链",crystal,count:this.solidCount(),size:8}];
    }

    openPurchaseModal(recipe = null) {
      const activeRecipe = recipe || this.state.result?.recipe;
      if (!activeRecipe?.length) {
        this.showToast("先完成一次测配，再生成购买清单");
        return;
      }
      this.state.purchaseRecipe = activeRecipe;
      const range = recipePriceRange(activeRecipe);
      const totalCount = activeRecipe.reduce((total, item) => total + item.count, 0);
      this.dom.purchaseSummary.innerHTML = `
        ${this.purchaseSummaryMarkup(activeRecipe)}
        <div class="purchase-summary-line">
          <span>总颗数</span>
          <strong>${totalCount} 颗</strong>
        </div>
        <div class="purchase-summary-line">
          <span>模拟预算</span>
          <strong>${formatPriceRange(range)}</strong>
        </div>
      `;
      this.renderStoreMatches(activeRecipe, this.dom.purchaseStoreMatches);
      this.dom.purchaseModal.hidden = false;
    }

    copyPurchaseList(recipe=this.state.purchaseRecipe||this.state.result?.recipe){
      if (!recipe?.length) {
        this.showToast("还没有可复制的购买清单");
        return;
      }
      const range = recipePriceRange(recipe);
      const text = [
        "晶序推荐搭配清单",
        ...recipe.map(
          (item) =>
            `${item.role}：${item.crystal.name} ${item.size} mm × ${item.count} 颗`,
        ),
        `模拟预算 ${formatPriceRange(range)}，实际以报价为准`,
        "",
        "晶序水晶店铺：",
        ...SHOP_LINKS.flatMap((shop) => [`${shop.name}：`, shop.url]),
        "备注：请帮我确认天然特征、珠径、库存和实际价格。",
      ].join("\n");
      this.copyText(text, "购买清单已复制");
    }

    naturalNote(crystal) {
      const style = crystal.beadStyle || BEAD_STYLE_BY_ID[crystal.id] || "crystal";
      if (style === "clear") {
        return "天然水晶可能有棉絮、冰裂、云雾和轻微色差，购买前请确认是否有贯穿裂纹或表面缺口。";
      }
      if (style === "matrix" || style === "flakes") {
        return "天然矿点、色带和纹理分布会因珠子不同而变化，实物可能与图片存在差异。";
      }
      if (style === "cat-eye") {
        return "猫眼和光带会随光线角度变化，天然珠子每一颗的光感都不会完全一样。";
      }
      return "天然水晶可能存在色差、纹理和细小矿坑，属于自然特征，请以商家实物说明为准。";
    }

    solidCount(){
      return Math.round(Math.PI/Math.asin(8/(8+(this.state.wristCm*10+this.ease)/Math.PI)));
    }

    renderDetailPrice(crystal) {
      const range=priceRange(crystal,8,this.solidCount());
      this.dom.detailPriceRange.textContent = `${formatPriceRange(range)} · ${priceTierForCrystal(crystal).label}`;
      this.dom.detailNaturalNote.textContent = this.naturalNote(crystal);
      this.dom.detailPurchaseButton.textContent = `找客服确认${crystal.name}库存`;
    }

    copyResult() {
      const result = this.state.result;
      if (!result) return;
      const text=[
        `晶序 · ${result.title}　/　${result.beads.length} 颗`,
        result.story,
        ...result.recipe.map(({role,crystal,size,count})=>`${role}　${crystal.name} ${size} mm × ${count} 颗`),
        "配色示意，尺寸和颜色以实物为准。"
      ].join("\n");
      this.copyText(text, "结果摘要已复制");
    }

    async openShareCard(){
      const result=this.state.result;
      if(!result)return;
      await this.ensureImages(result.beads);
      if(this.state.view!=="test"||result!==this.state.result)return;
      this.illustrationCard({result},`晶序配色-${result.title}.png`,result.title);
    }

    async openDetailShareCard(){
      const stone=CRYSTAL_MAP.get(this.state.detailId);
      if(!stone)return;
      const notes=study[stone.name];
      const partners=notes[3].split(" ").map(getCore);
      await this.ensureImages([stone,...partners].map(c=>newBead(c)));
      if(this.state.view!=="library"||this.state.detailId!==stone.id)return;
      this.illustrationCard({stone,notes,partners},`晶序图鉴-${stone.name}.png`,stone.name);
    }

    illustrationCard({result,stone,notes,partners},file,title){
      const canvas=document.createElement("canvas");
      canvas.width=1600;canvas.height=2000;
      const ctx=canvas.getContext("2d");
      const ink="#4b2e3e",accent="#855c49",soft="#725f60";
      const serif='"Songti SC","STSong",SimSun,serif',sans='"PingFang SC","Microsoft YaHei",sans-serif';
      const print=(s,x,y,font,color=ink,align="center",width=1370)=>{
        ctx.font=font;ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(s,x,y,width);
      };
      const rule=y=>{ctx.fillStyle="#81595155";ctx.fillRect(112,y,1376,2)};
      this.surface(ctx,1600,2000,"sand");
      print("晶 序",112,133,"600 62px "+serif,ink,"left");
      print("J I N G   X U",296,130,"32px Georgia",ink,"left");
      print(stone?"G E M S   /   圆珠图鉴":"C O L O R   /   配色手记",1488,130,"30px "+sans,accent,"right");
      rule(187);
      if(stone){
        const number=String(CRYSTALS.findIndex(c=>c.id===stone.id)+1).padStart(3,"0");
        print("N° "+number,118,273,"italic 46px Georgia",accent,"left");
        this.drawBead(ctx,800,644,354,stone,0,false);
      }else{
        this.paintRing(ctx,800,652,816,result.beads,"sand",null);
      }
      print(title,800,1198,"500 102px "+serif,ink);
      print(stone?notes[0]+"　 /　"+notes[1]:result.sourceLabel+"配色　 /　全串 "+result.beads.length+" 颗",800,1292,"38px "+sans,accent);
      ctx.font="42px "+sans;
      const lines=this.wrapCanvasText(ctx,stone?notes[2]:result.story,1260);
      lines.forEach((line,i)=>print(line,800,1418+65*i-32*(lines.length-1),ctx.font,soft));
      rule(1563);
      if(stone){
        print("搭配建议",114,1719,"44px "+serif,ink,"left");
        partners.forEach((partner,i)=>{
          const dx=1070/partners.length;
          const x=444+i*dx;
          this.drawBead(ctx,x,1703,57,partner,0,false);
          print(shortName(partner.name),x+85,1716,"38px "+sans,ink,"left",dx-155);
        });
      }else{
        result.recipe.forEach((item,i)=>{
          const x=204+i*464;
          this.drawBead(ctx,x,1707,78,item.crystal,0,false);
          print(shortName(item.crystal.name),x+116,1689,"600 44px "+serif,ink,"left",246);
          print(`${item.size} mm  ×  ${item.count} 颗`,x+116,1751,"34px "+sans,soft,"left",246);
        });
      }
      rule(1842);
      print("JING XU    /    CRYSTAL STUDIO",112,1920,"30px Georgia",accent,"left");
      print("AI 圆珠搭配示意　以实物为准",1488,1920,"28px "+sans,soft,"right");
      try{this.showCard(canvas.toDataURL("image/png"),file,title)}
      catch{this.showToast("浏览器限制了图片导出，请从晶序网站打开")}
    }

    wrapCanvasText(context, text, maxWidth) {
      const lines = [];
      let line = "";
      for (const character of String(text)) {
        const test = line + character;
        if (context.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = character;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    copyBracelet() {
      const beads = this.state.studio.beads;
      if (!beads.length) {
        this.showToast("先加入至少一颗珠子");
        return;
      }
      const lines=totals(beads).map(({item,size,count})=>`${item.name} ${size} mm × ${count} 颗`);
      this.copyText(`晶序 · ${this.draftTitle}　/　${beads.length} 颗\n${lines.join("\n")}`,"用料清单已复制");
    }

    async copyText(text, successMessage) {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        let copied=false;
        try{copied=document.execCommand("copy")}catch{}
        textarea.remove();
        if(!copied){window.prompt("浏览器无法自动复制，请手动选择下方内容",text);return}
      }
      this.showToast(successMessage);
    }

    showToast(message) {
      this.dom.toast.textContent = message;
      this.dom.toast.classList.add("is-visible");
      window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.dom.toast.classList.remove("is-visible");
      }, 2200);
    }
  }

  const ACCESS_DIGEST = "ee98d945";

  function accessDigest(value) {
    let hash = 2166136261;
    const source = `jingxu-access-v1:${value}:ice`;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
  }

  function unlockAccessGate() {
    document.body.classList.remove("access-locked");
    const gate = document.getElementById("access-gate");
    if (gate) gate.hidden = true;
    new CrystalApp();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function initAccessGate() {
    const gate = document.getElementById("access-gate");
    const form = document.getElementById("access-gate-form");
    const input = document.getElementById("access-password");
    const error = document.getElementById("access-gate-error");
    if (!gate || !form || !input || !error) return;

    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 4);
      error.textContent = "";
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (!/^\d{4}$/.test(value)) {
        error.textContent = "请输入完整的四位数字密码";
        return;
      }
      if (accessDigest(value) !== ACCESS_DIGEST) {
        error.textContent = "密码不正确，请检查后再试";
        gate.classList.remove("is-shaking");
        void gate.offsetWidth;
        gate.classList.add("is-shaking");
        input.select();
        return;
      }

      error.textContent = "";
      input.value = "";
      unlockAccessGate();
    });

    if(!matchMedia("(pointer: coarse)").matches)window.setTimeout(()=>input.focus(),80);
  }

  decorate();prepareCover();initAccessGate();
  if(!document.body.classList.contains("access-locked"))new CrystalApp();
})();
