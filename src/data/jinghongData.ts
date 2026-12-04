export type RealmCategory = '仙界' | '魔界' | '妖界' | '跨界 / 隐世';

export type FactionGroup =
  | '祁氏本家'
  | '祁氏五峰'
  | '仙盟 · 浮岚谷'
  | '子溪谷 · 魔脉'
  | '九耀台 · 玄甲司'
  | '无相阁'
  | '慕容家'
  | '特殊 · 散记';

export interface CharacterRelation {
  targetId?: string;
  targetName: string;
  label: string;
  note?: string;
}

export interface CharacterProfile {
  id: string;
  code: string;
  name: string;
  realm: RealmCategory;
  faction: FactionGroup;
  age?: string;
  residence?: string;
  role: string;
  items?: string[];
  traits: string[];
  loreNotes: string[];
  quote?: string;
  relations: CharacterRelation[];
  keywords: string[];
  isCore?: boolean;
}

export interface WorldRealmInfo {
  id: 'xian' | 'mo' | 'yao';
  name: string;
  subtitle: string;
  powerCenter: string;
  cultivationWay: string;
  ethos: string;
  accentHex: string;
  featuredFactions: string[];
  featuredCharacterIds: string[];
}

export interface CultivationStage {
  order: string;
  name: string;
  summary: string;
}

export interface QiPeakInfo {
  id: string;
  name: string;
  duty: string;
  knownMembers: { id: string; name: string; title: string }[];
}

export interface OrganizationInfo {
  id: string;
  name: string;
  realm: RealmCategory;
  nature: string;
  description: string;
  members: { id: string; name: string; title: string }[];
}

export const WORLD_OVERVIEW = {
  title: '惊鸿',
  grandPremise: '世界分仙界、妖界、魔界，三足鼎立。',
  realms: [
    {
      id: 'xian',
      name: '仙界',
      subtitle: '合议礼法 · 修道成仙',
      powerCenter: '仙盟，由宗门世家合议',
      cultivationWay: '吸纳灵气，修道成仙',
      ethos: '重礼法、名分、家规',
      accentHex: '#1E3A8A',
      featuredFactions: ['仙盟', '祁氏五峰', '浮岚谷', '九耀台', '玄甲司'],
      featuredCharacterIds: ['qi-tinglan', 'qi-yuan', 'cen-yanxi', 'cang-ming', 'shen-hexun'],
    },
    {
      id: 'mo',
      name: '魔界',
      subtitle: '执念为根 · 实力契约',
      powerCenter: '魔君',
      cultivationWay: '魔气与心念为根，重执念',
      ethos: '实力与契约，层级分明',
      accentHex: '#9A3412',
      featuredFactions: ['魔族旧脉', '子溪谷（渊源关联）'],
      featuredCharacterIds: ['su-zixi', 'wu-heng'],
    },
    {
      id: 'yao',
      name: '妖界',
      subtitle: '血脉化形 · 强者为尊',
      powerCenter: '妖王',
      cultivationWay: '血脉天赋，兼有修炼化形',
      ethos: '强者为尊，按族群聚居',
      accentHex: '#14532D',
      featuredFactions: ['妖族领地', '黑豹半妖一脉', '神妖混血'],
      featuredCharacterIds: ['su-shiyu', 'qin-yizhou', 'mu-rongqing'],
    },
  ] satisfies WorldRealmInfo[],
};

export const CULTIVATION_LADDER: CultivationStage[] = [
  { order: '01', name: '引气', summary: '初引天地灵气入体，开启仙途根基' },
  { order: '02', name: '筑基', summary: '灵力凝练筑就道基，稳固修行脉络' },
  { order: '03', name: '结丹', summary: '灵气归聚凝结金丹，脱胎换骨' },
  { order: '04', name: '凝婴', summary: '破丹凝成元婴，神魂初显威能' },
  { order: '05', name: '化神', summary: '元婴化神，可借天地灵韵御法' },
  { order: '06', name: '问道', summary: '叩问大道本源，确立自身道心' },
  { order: '07', name: '归墟', summary: '万法归墟沉淀，境界臻至高绝' },
  { order: '08', name: '归元', summary: '返璞归元，仙族修为体系之巅峰' },
];

export const QI_CLAN_PEAKS: QiPeakInfo[] = [
  {
    id: 'guiyuan',
    name: '归元峰',
    duty: '负责戒律，惩处。',
    knownMembers: [
      { id: 'cen-yanxi', name: '岑砚溪', title: '归元峰峰主' },
      { id: 'cen-ji', name: '岑寂', title: '峰主之弟' },
      { id: 'qin-yizhou', name: '覃逸舟', title: '峰主之徒' },
    ],
  },
  {
    id: 'lingshu',
    name: '灵枢峰',
    duty: '负责炼丹，疗伤，灵药的供给。',
    knownMembers: [
      { id: 'shen-hexun', name: '沈鹤寻', title: '灵枢峰峰主' },
      { id: 'qi-yuan', name: '祁渊', title: '沈鹤寻弟子' },
      { id: 'qing-yun', name: '清允', title: '沈鹤寻弟子' },
    ],
  },
  {
    id: 'zhanyun',
    name: '斩云峰',
    duty: '负责巡守，对外征伐。',
    knownMembers: [],
  },
  {
    id: 'tianji',
    name: '天机峰',
    duty: '负责维护护宗大阵，星象推演，传讯。',
    knownMembers: [],
  },
  {
    id: 'qingjian',
    name: '青简峰',
    duty: '负责整理看管功法典籍，担教习之责。',
    knownMembers: [],
  },
];

export const WORLD_ORGANIZATIONS: OrganizationInfo[] = [
  {
    id: 'xianmeng',
    name: '仙盟',
    realm: '仙界',
    nature: '最高合议权力机构',
    description: '由宗门世家合议共治的仙界权力中心，定立礼法、名分与秩序。',
    members: [{ id: 'qi-tinglan', name: '祁听澜', title: '仙盟任职 · 同辈NO.1' }],
  },
  {
    id: 'fulan-valley',
    name: '浮岚谷',
    realm: '仙界',
    nature: '仙门胜境',
    description: '苍鸣仙尊所主之谷，亦是祁听澜拜师修道之承传所系。',
    members: [
      { id: 'cang-ming', name: '苍鸣', title: '仙尊 · 浮岚谷谷主' },
      { id: 'qi-tinglan', name: '祁听澜', title: '苍鸣弟子' },
    ],
  },
  {
    id: 'jiuyaotai',
    name: '九耀台',
    realm: '仙界',
    nature: '情报与刑律机构',
    description: '司掌情报刺探与刑罚惩治之要地，与仙界诸多世家旧事有所牵连。',
    members: [{ id: 'mo-hanchuan', name: '莫寒川', title: '管事 · 掌刑之人' }],
  },
  {
    id: 'xuanjiasi',
    name: '玄甲司',
    realm: '仙界',
    nature: '执法/职司机构',
    description: '仙界之中专司职守的机构。',
    members: [{ id: 'wenren-du', name: '闻人渡', title: '玄甲司任职' }],
  },
  {
    id: 'zixi-valley',
    name: '子溪谷',
    realm: '跨界 / 隐世',
    nature: '隐居山谷',
    description: '苏子溪所居幽谷。祁听澜曾受伤于此谷被救，二人由此结缘。',
    members: [
      { id: 'su-zixi', name: '苏子溪', title: '谷中所居' },
      { id: 'su-shiyu', name: '苏时予', title: '养子（救于谷外）' },
    ],
  },
  {
    id: 'wuxiang-pavilion',
    name: '无相阁',
    realm: '跨界 / 隐世',
    nature: '杀手组织',
    description: '令世人忌惮的杀手组织，阁主桑若水选择避世而居，唯有对祁听澜颇为欣赏。',
    members: [{ id: 'sang-ruoshui', name: '桑若水', title: '无相阁阁主' }],
  },
  {
    id: 'murong-clan',
    name: '慕容家',
    realm: '跨界 / 隐世',
    nature: '古族势力',
    description: '底蕴深厚却行事隐秘凌厉之世族，兼有炼制邪器与对外征伐之辈。',
    members: [
      { id: 'mu-rongqing', name: '慕容清', title: '最年长者 · 炼邪术法器' },
      { id: 'mu-rongxianyue', name: '慕容弦月', title: '负责征伐之人' },
    ],
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'qi-tinglan',
    code: 'JH-01',
    name: '祁听澜',
    realm: '仙界',
    faction: '祁氏本家',
    age: '约700',
    residence: '听雪阁',
    role: '同辈NO.1 · 仙盟任职',
    items: ['玉清笛', '佩剑逐月', '坐骑青涯'],
    traits: ['同辈第一', '自幼受岑砚溪影响极大', '不轻易许诺却极其重情', '外冷内重诺'],
    quote: '“我会一直在不会离开。”',
    loreNotes: [
      '祁凛川与谌清歌之子，祁渊之弟。',
      '自幼跟着归元峰峰主岑砚溪，性格方面受岑砚溪影响极大；亦被宋钧看着长大，受郁珩宠爱。',
      '受伤于子溪谷中被苏子溪所救，养伤期间一段观察后对子溪产生强烈好奇；不会轻易许诺的他，对视为特殊存在的子溪许下承诺，并赠其坐骑“莫邪”。',
      '与苏子溪共同救下黑豹半妖苏时予并收为养子。',
    ],
    relations: [
      { targetId: 'qi-linchuan', targetName: '祁凛川', label: '父' },
      { targetId: 'chen-qingge', targetName: '谌清歌', label: '母' },
      { targetId: 'qi-yuan', targetName: '祁渊', label: '兄长' },
      { targetId: 'cang-ming', targetName: '苍鸣', label: '师尊 / 师父' },
      { targetId: 'su-zixi', targetName: '苏子溪', label: '伴侣 / 爱人' },
      { targetId: 'su-shiyu', targetName: '苏时予', label: '养子' },
      { targetId: 'fu-yue', targetName: '伏岳', label: '亲卫' },
      { targetId: 'sang-ruoshui', targetName: '桑若水', label: '忘年交' },
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '幼时抚育影响' },
      { targetId: 'cen-ji', targetName: '岑寂', label: '迷弟' },
      { targetId: 'qin-yizhou', targetName: '覃逸舟', label: '被收服的迷弟' },
      { targetId: 'song-jun', targetName: '宋钧', label: '长辈看顾' },
      { targetId: 'yu-heng', targetName: '郁珩', label: '同辈宠溺' },
    ],
    keywords: ['听雪阁', '玉清笛', '逐月', '青涯', '仙盟', 'NO.1', '莫邪'],
    isCore: true,
  },
  {
    id: 'qi-yuan',
    code: 'JH-02',
    name: '祁渊',
    realm: '仙界',
    faction: '祁氏本家',
    age: '约1500',
    residence: '揽月阁',
    role: '祁氏长子 · 灵枢峰弟子',
    traits: ['兄长担当', '师从修为最弱之峰主却天赋卓绝'],
    loreNotes: [
      '祁凛川与谌清歌之长子，祁听澜之兄，居于揽月阁。',
      '拜入灵枢峰峰主沈鹤寻门下，令自卑且有疑心病的师尊因拥有弟子祁渊而颇感自傲。',
      '与归元峰峰主岑砚溪、宋钧、郁珩皆为同辈好友。',
    ],
    relations: [
      { targetId: 'qi-linchuan', targetName: '祁凛川', label: '父' },
      { targetId: 'chen-qingge', targetName: '谌清歌', label: '母' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '弟弟' },
      { targetId: 'xuan-bai', targetName: '玄柏', label: '亲卫' },
      { targetId: 'shen-hexun', targetName: '沈鹤寻', label: '师尊' },
      { targetId: 'qing-yun', targetName: '清允', label: '同门师弟妹' },
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '朋友' },
      { targetId: 'song-jun', targetName: '宋钧', label: '朋友' },
      { targetId: 'yu-heng', targetName: '郁珩', label: '同辈“哥”' },
    ],
    keywords: ['揽月阁', '灵枢峰', '1500'],
    isCore: true,
  },
  {
    id: 'su-zixi',
    code: 'JH-03',
    name: '苏子溪',
    realm: '魔界',
    faction: '子溪谷 · 魔脉',
    residence: '子溪谷',
    role: '子溪谷所居 · 祁听澜伴侣',
    items: ['坐骑莫邪（祁听澜赠送）'],
    traits: ['善良纯粹', '真诚', '幼年经历磨难仍怀赤子之心'],
    loreNotes: [
      '与祁听澜于子溪谷相遇：听澜受伤于子溪谷中被救，养伤期间一段观察后对其产生强烈好奇，最终相伴。',
      '生父为魔族，曾虐待幼年子溪，最后死于子溪剑下；生母因保护子溪而死。',
      '兄长巫衡是同子溪相互吸引的善良孩子，尽管有风险也会帮助幼年时被虐待的子溪。',
      '与祁听澜一起救下黑豹半妖苏时予并收为养子。',
    ],
    relations: [
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '伴侣 / 爱人' },
      { targetId: 'wu-heng', targetName: '巫衡', label: '哥哥' },
      { targetId: 'su-shiyu', targetName: '苏时予', label: '养子' },
      { targetName: '子溪生父（魔族）', label: '生父', note: '虐待幼年子溪，最后死于子溪剑下' },
      { targetName: '子溪生母', label: '生母', note: '因保护子溪而死' },
    ],
    keywords: ['子溪谷', '莫邪', '魔族', '善良纯粹'],
    isCore: true,
  },
  {
    id: 'cen-yanxi',
    code: 'JH-04',
    name: '岑砚溪',
    realm: '仙界',
    faction: '祁氏五峰',
    residence: '照月斋（书房） · 归元峰',
    role: '归元峰峰主（掌戒律、惩处）',
    traits: ['严厉中带强硬与专制', '有责任有担当', '“低温”哥'],
    loreNotes: [
      '祁氏归元峰峰主，主掌戒律与惩处，书房名“照月斋”。',
      '祁听澜自幼跟着他长大，性格方面受其影响极大。',
      '护短且极具担当：徒弟覃逸舟被亲生父母抛弃目前不自知，岑砚溪亦不想让他知道；因覃逸舟于此位面不可长时间视物，岑砚溪施法为其分担丧失视物的时间。',
    ],
    relations: [
      { targetId: 'qi-yuan', targetName: '祁渊', label: '朋友' },
      { targetId: 'cen-ji', targetName: '岑寂', label: '弟弟' },
      { targetId: 'qin-yizhou', targetName: '覃逸舟', label: '徒弟' },
      { targetId: 'mo-hanchuan', targetName: '莫寒川', label: '朋友' },
      { targetId: 'yu-heng', targetName: '郁珩', label: '同辈' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '自幼照拂' },
    ],
    keywords: ['照月斋', '归元峰', '低温哥', '戒律', '惩处', '分担视物'],
    isCore: true,
  },
  {
    id: 'qi-linchuan',
    code: 'JH-05',
    name: '祁凛川',
    realm: '仙界',
    faction: '祁氏本家',
    role: '祁氏长辈 · 祁渊与祁听澜之父',
    traits: ['祁氏宗主辈'],
    loreNotes: ['与谌清歌结为夫妻，育有二子祁渊、祁听澜。'],
    relations: [
      { targetId: 'chen-qingge', targetName: '谌清歌', label: '夫妻' },
      { targetId: 'qi-yuan', targetName: '祁渊', label: '长子' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '次子' },
    ],
    keywords: ['祁氏', '夫妻', '父辈'],
  },
  {
    id: 'chen-qingge',
    code: 'JH-06',
    name: '谌清歌',
    realm: '仙界',
    faction: '祁氏本家',
    role: '祁氏长辈 · 祁渊与祁听澜之母',
    traits: ['祁氏宗主夫人辈'],
    loreNotes: ['与祁凛川结为夫妻，育有二子祁渊、祁听澜。'],
    relations: [
      { targetId: 'qi-linchuan', targetName: '祁凛川', label: '夫妻' },
      { targetId: 'qi-yuan', targetName: '祁渊', label: '长子' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '次子' },
    ],
    keywords: ['祁氏', '夫妻', '母辈'],
  },
  {
    id: 'cang-ming',
    code: 'JH-07',
    name: '苍鸣',
    realm: '仙界',
    faction: '仙盟 · 浮岚谷',
    residence: '浮岚谷',
    role: '仙尊 · 浮岚谷谷主',
    traits: ['德高望重', '仙尊气象'],
    loreNotes: [
      '浮岚谷谷主，名号“苍鸣仙尊”。',
      '祁听澜之师尊，同宋钧关系很好。',
    ],
    relations: [
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '徒弟' },
      { targetId: 'song-jun', targetName: '宋钧', label: '挚友' },
    ],
    keywords: ['仙尊', '浮岚谷', '师父', '师尊'],
  },
  {
    id: 'shen-hexun',
    code: 'JH-08',
    name: '沈鹤寻',
    realm: '仙界',
    faction: '祁氏五峰',
    residence: '灵枢峰',
    role: '灵枢峰峰主（掌炼丹、疗伤、灵药供给）',
    traits: ['自卑又自傲', '有疑心病', '天赋不佳修为最弱'],
    loreNotes: [
      '灵枢峰峰主，本身天赋不佳、修为为五峰最弱且有疑心病，但因弟子为祁渊而感到自傲。',
      '门下弟子有祁渊与清允。',
    ],
    relations: [
      { targetId: 'qi-yuan', targetName: '祁渊', label: '徒弟' },
      { targetId: 'qing-yun', targetName: '清允', label: '徒弟' },
    ],
    keywords: ['灵枢峰', '炼丹', '疑心病', '自卑又自傲'],
  },
  {
    id: 'qing-yun',
    code: 'JH-09',
    name: '清允',
    realm: '仙界',
    faction: '祁氏五峰',
    residence: '灵枢峰',
    role: '沈鹤寻徒弟',
    traits: ['又乖又温柔的孩子'],
    loreNotes: ['灵枢峰峰主沈鹤寻之徒，性情乖巧温柔。'],
    relations: [
      { targetId: 'shen-hexun', targetName: '沈鹤寻', label: '师尊' },
      { targetId: 'qi-yuan', targetName: '祁渊', label: '同门师兄' },
    ],
    keywords: ['灵枢峰', '温柔', '乖'],
  },
  {
    id: 'xuan-bai',
    code: 'JH-10',
    name: '玄柏',
    realm: '仙界',
    faction: '祁氏本家',
    residence: '揽月阁',
    role: '祁渊亲卫',
    traits: ['贴身护卫', '忠谨'],
    loreNotes: ['担任揽月阁祁渊之亲卫。'],
    relations: [{ targetId: 'qi-yuan', targetName: '祁渊', label: '主君' }],
    keywords: ['亲卫', '揽月阁'],
  },
  {
    id: 'fu-yue',
    code: 'JH-11',
    name: '伏岳',
    realm: '仙界',
    faction: '祁氏本家',
    residence: '听雪阁',
    role: '祁听澜亲卫',
    traits: ['贴身护卫', '忠谨'],
    loreNotes: ['担任听雪阁祁听澜之亲卫。'],
    relations: [{ targetId: 'qi-tinglan', targetName: '祁听澜', label: '主君' }],
    keywords: ['亲卫', '听雪阁'],
  },
  {
    id: 'cen-ji',
    code: 'JH-12',
    name: '岑寂',
    realm: '仙界',
    faction: '祁氏五峰',
    age: '约570',
    residence: '归元峰',
    role: '岑砚溪之弟',
    traits: ['又乖又犟的小孩子', '祁听澜的小迷弟'],
    loreNotes: [
      '归元峰峰主岑砚溪的弟弟，年约570。',
      '性格又乖又犟，非常崇拜祁听澜；常需医师郁沚寒“上药”；深受同辈“哥”郁珩宠爱。',
    ],
    relations: [
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '兄长' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '偶像（小迷弟）' },
      { targetId: 'yu-zhihan', targetName: '郁沚寒', label: '专属医师' },
      { targetId: 'yu-heng', targetName: '郁珩', label: '被宠爱（隔辈亲）' },
    ],
    keywords: ['570', '迷弟', '又乖又犟', '上药'],
  },
  {
    id: 'yu-zhihan',
    code: 'JH-13',
    name: '郁沚寒',
    realm: '仙界',
    faction: '祁氏五峰',
    role: '医师 · 岑寂“上药专职人员”',
    traits: ['医者', '专职照料岑寂'],
    loreNotes: ['岑寂专属医师，文档戏称为岑寂需要的“上药专职人员”。'],
    relations: [{ targetId: 'cen-ji', targetName: '岑寂', label: '照料对象' }],
    keywords: ['医师', '上药', '专职'],
  },
  {
    id: 'qin-yizhou',
    code: 'JH-14',
    name: '覃逸舟',
    realm: '妖界',
    faction: '祁氏五峰',
    residence: '归元峰',
    role: '岑砚溪徒弟 · 神族妖族混血',
    traits: ['会撒娇会讨饶的活脱小孩子', '被听澜“收服”的小迷弟x2'],
    loreNotes: [
      '归元峰峰主岑砚溪之徒，实为神族与妖族混血。',
      '被亲生父母抛弃目前不自知，师尊岑砚溪也不想让他知道。',
      '因血脉于此位面不可长时间视物，岑砚溪施法为其分担丧失视物时间。',
      '九耀台管事莫寒川乃其母亲旧友。',
    ],
    relations: [
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '师尊' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '偶像（迷弟x2）' },
      { targetId: 'mo-hanchuan', targetName: '莫寒川', label: '母亲旧友' },
    ],
    keywords: ['神族妖族混血', '混血', '迷弟', '撒娇', '视物'],
  },
  {
    id: 'mo-hanchuan',
    code: 'JH-15',
    name: '莫寒川',
    realm: '仙界',
    faction: '九耀台 · 玄甲司',
    residence: '九耀台',
    role: '情报机构九耀台管事 · 掌刑之人',
    traits: ['情报中枢', '冷峻掌刑'],
    loreNotes: [
      '执掌情报机构九耀台，并任掌刑之人。',
      '归元峰峰主岑砚溪的朋友，亦是覃逸舟母亲的旧友。',
    ],
    relations: [
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '朋友' },
      { targetId: 'qin-yizhou', targetName: '覃逸舟', label: '母亲旧友' },
    ],
    keywords: ['九耀台', '情报', '掌刑', '管事'],
  },
  {
    id: 'song-jun',
    code: 'JH-16',
    name: '宋钧',
    realm: '仙界',
    faction: '仙盟 · 浮岚谷',
    role: '祁渊挚友 · 苍鸣旧交',
    traits: ['重情交游', '看护小辈成长'],
    loreNotes: [
      '祁渊的朋友，同时与浮岚谷谷主苍鸣仙尊关系很好。',
      '看着祁听澜长大（长辈看顾x2）。',
    ],
    relations: [
      { targetId: 'qi-yuan', targetName: '祁渊', label: '朋友' },
      { targetId: 'cang-ming', targetName: '苍鸣', label: '关系极好' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '看着长大' },
    ],
    keywords: ['朋友', '看着长大'],
  },
  {
    id: 'wu-heng',
    code: 'JH-17',
    name: '巫衡',
    realm: '魔界',
    faction: '子溪谷 · 魔脉',
    role: '苏子溪之兄',
    traits: ['善良坚韧', '不顾风险护弟', '自出生带蚀月寒毒'],
    loreNotes: [
      '苏子溪的哥哥，同子溪相互吸引的善良孩子。',
      '幼年时即便面临风险，也会坚持帮助被父亲虐待的子溪。',
      '体内自出生时便带有“蚀月寒毒”。',
    ],
    relations: [{ targetId: 'su-zixi', targetName: '苏子溪', label: '弟弟' }],
    keywords: ['蚀月寒毒', '哥哥', '善良'],
  },
  {
    id: 'su-shiyu',
    code: 'JH-18',
    name: '苏时予',
    realm: '妖界',
    faction: '子溪谷 · 魔脉',
    age: '约10',
    residence: '子溪谷 / 妖族领地',
    role: '黑豹半妖 · 祁听澜与苏子溪养子',
    traits: ['黑豹半妖', '幼年受救', '回妖族后自愿断尾许愿'],
    loreNotes: [
      '年龄约10岁，为祁听澜和苏子溪一起救下的黑豹半妖，后成为二人养子。',
      '半妖非纯正妖族，成年后会发狂兽化；回到妖族领地后，自愿断尾许愿。',
    ],
    relations: [
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '养父' },
      { targetId: 'su-zixi', targetName: '苏子溪', label: '养父' },
    ],
    keywords: ['黑豹', '半妖', '断尾', '许愿', '兽化', '养子', '10'],
  },
  {
    id: 'sang-ruoshui',
    code: 'JH-19',
    name: '桑若水',
    realm: '跨界 / 隐世',
    faction: '无相阁',
    residence: '无相阁',
    role: '杀手组织无相阁阁主 · 祁听澜忘年交',
    traits: ['避世大佬', '不愿与人交际', '唯独欣赏祁听澜'],
    loreNotes: [
      '杀手组织无相阁阁主，是祁听澜的忘年交，亦是极少数欣赏听澜之人。',
      '因从小接受严苛训练，且朋友大多因“公”殉职而不愿同他人交际，选择避世并以此治愈童年创伤的大佬。',
    ],
    relations: [{ targetId: 'qi-tinglan', targetName: '祁听澜', label: '忘年交 / 欣赏' }],
    keywords: ['无相阁', '杀手', '阁主', '忘年交', '避世'],
  },
  {
    id: 'yu-heng',
    code: 'JH-20',
    name: '郁珩',
    realm: '仙界',
    faction: '特殊 · 散记',
    role: '同辈“哥” · 惩恶扬善侠客',
    traits: ['惩恶扬善的侠气风格', '隔辈亲般宠小辈'],
    loreNotes: [
      '祁渊和岑砚溪的同辈“哥”，性格带有惩恶扬善的侠气风格。',
      '非常宠爱晚辈祁听澜和岑寂（类似“隔辈亲”）。',
    ],
    relations: [
      { targetId: 'qi-yuan', targetName: '祁渊', label: '同辈' },
      { targetId: 'cen-yanxi', targetName: '岑砚溪', label: '同辈' },
      { targetId: 'qi-tinglan', targetName: '祁听澜', label: '宠爱小辈' },
      { targetId: 'cen-ji', targetName: '岑寂', label: '宠爱小辈' },
    ],
    keywords: ['侠气', '惩恶扬善', '隔辈亲', '哥'],
  },
  {
    id: 'mu-rongqing',
    code: 'JH-21',
    name: '慕容清',
    realm: '妖界',
    faction: '慕容家',
    residence: '慕容家',
    role: '本世界观内最年长者 · 邪术炼器者',
    traits: ['爱美的老妖精', '练邪术', '全书最年长'],
    loreNotes: [
      '本世界观内最年长者，自称或性喜“爱美的老妖精”。',
      '修炼邪术，以魔族、妖族、仙族三族之骨血炼制法器。',
    ],
    relations: [{ targetId: 'mu-rongxianyue', targetName: '慕容弦月', label: '同族' }],
    keywords: ['慕容', '最年长', '老妖精', '邪术', '骨血炼器'],
  },
  {
    id: 'mu-rongxianyue',
    code: 'JH-22',
    name: '慕容弦月',
    realm: '跨界 / 隐世',
    faction: '慕容家',
    residence: '慕容家',
    role: '慕容家负责征伐之人',
    traits: ['主战', '征伐统领'],
    loreNotes: ['在慕容家族中专司对外征伐之要务。'],
    relations: [{ targetId: 'mu-rongqing', targetName: '慕容清', label: '同族' }],
    keywords: ['慕容', '征伐'],
  },
  {
    id: 'wenren-du',
    code: 'JH-23',
    name: '闻人渡',
    realm: '仙界',
    faction: '九耀台 · 玄甲司',
    residence: '玄甲司',
    role: '玄甲司任职',
    traits: ['玄甲司同僚'],
    loreNotes: ['于仙界玄甲司任职。'],
    relations: [],
    keywords: ['玄甲司'],
  },
  {
    id: 'yu-shui',
    code: 'JH-24',
    name: '郁水',
    realm: '跨界 / 隐世',
    faction: '特殊 · 散记',
    role: '作者的分身',
    traits: ['创作者化身', '另列人物'],
    loreNotes: ['人物名录末尾“另”部所列，代表作者于世界观中的分身。'],
    relations: [],
    keywords: ['作者', '分身'],
  },
];

export interface GraphNode {
  id: string;
  name: string;
  sublabel: string;
  x: number;
  y: number;
  realm: RealmCategory;
  cluster: 'core' | 'yuan' | 'tinglan' | 'zixi' | 'outer';
}

export interface GraphEdge {
  from: string;
  to: string;
  label: string;
  category: 'kinship' | 'master' | 'friend' | 'guard' | 'love';
}

// Carefully laid out non-overlapping coordinate map on a 1120x660 viewBox
export const GRAPH_NODES: GraphNode[] = [
  // Top Parents
  { id: 'qi-linchuan', name: '祁凛川', sublabel: '父辈', x: 430, y: 65, realm: '仙界', cluster: 'core' },
  { id: 'chen-qingge', name: '谌清歌', sublabel: '母辈', x: 640, y: 65, realm: '仙界', cluster: 'core' },

  // Left Wing: Qi Yuan & Five Peaks
  { id: 'qi-yuan', name: '祁渊', sublabel: '揽月阁 · 兄', x: 350, y: 195, realm: '仙界', cluster: 'yuan' },
  { id: 'xuan-bai', name: '玄柏', sublabel: '亲卫', x: 165, y: 115, realm: '仙界', cluster: 'yuan' },
  { id: 'shen-hexun', name: '沈鹤寻', sublabel: '灵枢峰峰主', x: 150, y: 225, realm: '仙界', cluster: 'yuan' },
  { id: 'qing-yun', name: '清允', sublabel: '灵枢峰弟子', x: 75, y: 335, realm: '仙界', cluster: 'yuan' },

  // Center-Left: Cen Yanxi & Guiyuan Peak + Allies
  { id: 'cen-yanxi', name: '岑砚溪', sublabel: '归元峰峰主', x: 345, y: 355, realm: '仙界', cluster: 'yuan' },
  { id: 'cen-ji', name: '岑寂', sublabel: '弟 · 迷弟', x: 255, y: 495, realm: '仙界', cluster: 'yuan' },
  { id: 'yu-zhihan', name: '郁沚寒', sublabel: '专属医师', x: 100, y: 515, realm: '仙界', cluster: 'yuan' },
  { id: 'qin-yizhou', name: '覃逸舟', sublabel: '徒 · 混血', x: 385, y: 505, realm: '妖界', cluster: 'yuan' },
  { id: 'mo-hanchuan', name: '莫寒川', sublabel: '九耀台管事', x: 195, y: 390, realm: '仙界', cluster: 'yuan' },
  { id: 'yu-heng', name: '郁珩', sublabel: '同辈“哥”', x: 475, y: 420, realm: '仙界', cluster: 'yuan' },
  { id: 'song-jun', name: '宋钧', sublabel: '挚友长辈', x: 525, y: 150, realm: '仙界', cluster: 'yuan' },

  // Right Wing: Qi Tinglan & Inner Circle
  { id: 'qi-tinglan', name: '祁听澜', sublabel: '听雪阁 · 同辈NO.1', x: 710, y: 235, realm: '仙界', cluster: 'tinglan' },
  { id: 'fu-yue', name: '伏岳', sublabel: '亲卫', x: 890, y: 145, realm: '仙界', cluster: 'tinglan' },
  { id: 'cang-ming', name: '苍鸣', sublabel: '浮岚谷谷主', x: 750, y: 105, realm: '仙界', cluster: 'tinglan' },
  { id: 'sang-ruoshui', name: '桑若水', sublabel: '无相阁阁主', x: 925, y: 255, realm: '跨界 / 隐世', cluster: 'tinglan' },

  // Bottom Right: Su Zixi & Family
  { id: 'su-zixi', name: '苏子溪', sublabel: '子溪谷 · 伴侣', x: 735, y: 430, realm: '魔界', cluster: 'zixi' },
  { id: 'wu-heng', name: '巫衡', sublabel: '兄长 · 蚀月寒毒', x: 920, y: 435, realm: '魔界', cluster: 'zixi' },
  { id: 'su-shiyu', name: '苏时予', sublabel: '养子 · 黑豹半妖', x: 605, y: 540, realm: '妖界', cluster: 'zixi' },

  // Far Right / Outer World
  { id: 'mu-rongqing', name: '慕容清', sublabel: '最年长者', x: 1015, y: 530, realm: '妖界', cluster: 'outer' },
  { id: 'mu-rongxianyue', name: '慕容弦月', sublabel: '慕容征伐', x: 875, y: 575, realm: '跨界 / 隐世', cluster: 'outer' },
  { id: 'wenren-du', name: '闻人渡', sublabel: '玄甲司', x: 90, y: 615, realm: '仙界', cluster: 'outer' },
  { id: 'yu-shui', name: '郁水', sublabel: '作者分身', x: 240, y: 615, realm: '跨界 / 隐世', cluster: 'outer' },
];

export const GRAPH_EDGES: GraphEdge[] = [
  { from: 'qi-linchuan', to: 'chen-qingge', label: '夫妻', category: 'kinship' },
  { from: 'qi-linchuan', to: 'qi-yuan', label: '父子', category: 'kinship' },
  { from: 'chen-qingge', to: 'qi-tinglan', label: '母子', category: 'kinship' },
  { from: 'qi-yuan', to: 'qi-tinglan', label: '兄弟', category: 'kinship' },

  { from: 'qi-yuan', to: 'xuan-bai', label: '亲卫', category: 'guard' },
  { from: 'shen-hexun', to: 'qi-yuan', label: '师徒', category: 'master' },
  { from: 'shen-hexun', to: 'qing-yun', label: '师徒', category: 'master' },
  { from: 'qi-yuan', to: 'cen-yanxi', label: '朋友', category: 'friend' },
  { from: 'qi-yuan', to: 'song-jun', label: '朋友', category: 'friend' },

  { from: 'cen-yanxi', to: 'cen-ji', label: '兄弟', category: 'kinship' },
  { from: 'cen-yanxi', to: 'qin-yizhou', label: '师徒', category: 'master' },
  { from: 'cen-yanxi', to: 'mo-hanchuan', label: '朋友', category: 'friend' },
  { from: 'cen-yanxi', to: 'qi-tinglan', label: '幼时抚育', category: 'master' },
  { from: 'cen-ji', to: 'yu-zhihan', label: '专属医师', category: 'guard' },
  { from: 'cen-ji', to: 'qi-tinglan', label: '小迷弟', category: 'friend' },
  { from: 'qin-yizhou', to: 'qi-tinglan', label: '迷弟x2', category: 'friend' },
  { from: 'mo-hanchuan', to: 'qin-yizhou', label: '母亲旧友', category: 'friend' },

  { from: 'yu-heng', to: 'cen-yanxi', label: '同辈', category: 'friend' },
  { from: 'yu-heng', to: 'qi-tinglan', label: '宠溺', category: 'kinship' },
  { from: 'yu-heng', to: 'cen-ji', label: '宠溺', category: 'kinship' },

  { from: 'cang-ming', to: 'qi-tinglan', label: '师父', category: 'master' },
  { from: 'cang-ming', to: 'song-jun', label: '交好', category: 'friend' },
  { from: 'qi-tinglan', to: 'fu-yue', label: '亲卫', category: 'guard' },
  { from: 'qi-tinglan', to: 'sang-ruoshui', label: '忘年交', category: 'friend' },

  { from: 'qi-tinglan', to: 'su-zixi', label: '爱人 / 伴侣', category: 'love' },
  { from: 'qi-tinglan', to: 'su-shiyu', label: '养子', category: 'kinship' },
  { from: 'su-zixi', to: 'su-shiyu', label: '养子', category: 'kinship' },
  { from: 'wu-heng', to: 'su-zixi', label: '兄弟', category: 'kinship' },

  { from: 'mu-rongqing', to: 'mu-rongxianyue', label: '慕容同族', category: 'kinship' },
];
