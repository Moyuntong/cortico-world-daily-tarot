/**
 * 完整 78 张韦特塔罗（Rider-Waite）牌库定义。
 * 仅保留精简牌名与核心关键词，节省 Token，具体解读留给桌宠自行发挥。
 */

export type ArcanaType = 'major' | 'minor';
export type SuitType = 'wands' | 'cups' | 'swords' | 'pentacles';

export interface TarotCard {
  id: string;
  number: number;
  arcana: ArcanaType;
  suit?: SuitType;
  nameZh: string;
  nameEn: string;
  uprightKeywords: readonly string[];
  reversedKeywords: readonly string[];
}

export const MAJOR_ARCANA: readonly TarotCard[] = [
  { id: 'major-00', number: 0, arcana: 'major', nameZh: '愚者', nameEn: 'The Fool', uprightKeywords: ['新开始', '自由', '冒险'], reversedKeywords: ['鲁莽', '犹豫', '盲目'] },
  { id: 'major-01', number: 1, arcana: 'major', nameZh: '魔术师', nameEn: 'The Magician', uprightKeywords: ['创造力', '行动力', '资源'], reversedKeywords: ['操控', '能力未展', '欺骗'] },
  { id: 'major-02', number: 2, arcana: 'major', nameZh: '女祭司', nameEn: 'The High Priestess', uprightKeywords: ['直觉', '沉思', '秘密'], reversedKeywords: ['忽视直觉', '表面', '压抑'] },
  { id: 'major-03', number: 3, arcana: 'major', nameZh: '皇后', nameEn: 'The Empress', uprightKeywords: ['丰饶', '滋养', '美感'], reversedKeywords: ['停滞', '过度依赖', '空虚'] },
  { id: 'major-04', number: 4, arcana: 'major', nameZh: '皇帝', nameEn: 'The Emperor', uprightKeywords: ['秩序', '权威', '稳定'], reversedKeywords: ['专断', '失控', '僵化'] },
  { id: 'major-05', number: 5, arcana: 'major', nameZh: '教皇', nameEn: 'The Hierophant', uprightKeywords: ['传统', '指引', '契约'], reversedKeywords: ['打破常规', '盲从', '教条'] },
  { id: 'major-06', number: 6, arcana: 'major', nameZh: '恋人', nameEn: 'The Lovers', uprightKeywords: ['选择', '契合', '爱'], reversedKeywords: ['分歧', '逃避选择', '失衡'] },
  { id: 'major-07', number: 7, arcana: 'major', nameZh: '战车', nameEn: 'The Chariot', uprightKeywords: ['推进', '意志', '胜利'], reversedKeywords: ['失控', '阻滞', '方向混乱'] },
  { id: 'major-08', number: 8, arcana: 'major', nameZh: '力量', nameEn: 'Strength', uprightKeywords: ['温柔坚定', '勇气', '自控'], reversedKeywords: ['自我怀疑', '冲动', '疲惫'] },
  { id: 'major-09', number: 9, arcana: 'major', nameZh: '隐者', nameEn: 'The Hermit', uprightKeywords: ['内省', '独处', '寻光'], reversedKeywords: ['孤立', '逃避', '固执'] },
  { id: 'major-10', number: 10, arcana: 'major', nameZh: '命运之轮', nameEn: 'Wheel of Fortune', uprightKeywords: ['转机', '周期', '顺势'], reversedKeywords: ['反复', '抗拒变化', '低谷'] },
  { id: 'major-11', number: 11, arcana: 'major', nameZh: '正义', nameEn: 'Justice', uprightKeywords: ['公平', '因果', '理性'], reversedKeywords: ['偏颇', '逃避责任', '失衡'] },
  { id: 'major-12', number: 12, arcana: 'major', nameZh: '倒吊人', nameEn: 'The Hanged Man', uprightKeywords: ['换位思考', '暂停', '舍得'], reversedKeywords: ['无谓牺牲', '拖延', '执念'] },
  { id: 'major-13', number: 13, arcana: 'major', nameZh: '死神', nameEn: 'Death', uprightKeywords: ['结束与新生', '蜕变', '断舍离'], reversedKeywords: ['抗拒改变', '停滞', '难以割舍'] },
  { id: 'major-14', number: 14, arcana: 'major', nameZh: '节制', nameEn: 'Temperance', uprightKeywords: ['调和', '耐心', '平衡'], reversedKeywords: ['极端', '急躁', '失调'] },
  { id: 'major-15', number: 15, arcana: 'major', nameZh: '恶魔', nameEn: 'The Devil', uprightKeywords: ['欲望', '束缚', '执着'], reversedKeywords: ['挣脱', '觉醒', '放纵'] },
  { id: 'major-16', number: 16, arcana: 'major', nameZh: '高塔', nameEn: 'The Tower', uprightKeywords: ['突变', '打破幻象', '重建'], reversedKeywords: ['延迟爆发', '勉强维持', '恐惧变化'] },
  { id: 'major-17', number: 17, arcana: 'major', nameZh: '星星', nameEn: 'The Star', uprightKeywords: ['希望', '疗愈', '灵感'], reversedKeywords: ['迷茫', '失落', '信心不足'] },
  { id: 'major-18', number: 18, arcana: 'major', nameZh: '月亮', nameEn: 'The Moon', uprightKeywords: ['潜意识', '梦境', '迷雾'], reversedKeywords: ['真相浮现', '焦虑消散', '误解'] },
  { id: 'major-19', number: 19, arcana: 'major', nameZh: '太阳', nameEn: 'The Sun', uprightKeywords: ['明朗', '喜悦', '成功'], reversedKeywords: ['短暂阴霾', '过度乐观', '延迟'] },
  { id: 'major-20', number: 20, arcana: 'major', nameZh: '审判', nameEn: 'Judgement', uprightKeywords: ['觉醒', '召唤', '复盘'], reversedKeywords: ['自我苛责', '犹豫不决', '错过信号'] },
  { id: 'major-21', number: 21, arcana: 'major', nameZh: '世界', nameEn: 'The World', uprightKeywords: ['圆满', '达成', '整合'], reversedKeywords: ['未竟之事', '差临门一脚', '停步'] },
];

export const MINOR_ARCANA: readonly TarotCard[] = [
  // 权杖 Wands（火元素：行动、热情、创造）
  { id: 'wands-01', number: 1, arcana: 'minor', suit: 'wands', nameZh: '权杖王牌', nameEn: 'Ace of Wands', uprightKeywords: ['灵感萌芽', '冲劲', '新计划'], reversedKeywords: ['缺乏动力', '延迟', '想法空转'] },
  { id: 'wands-02', number: 2, arcana: 'minor', suit: 'wands', nameZh: '权杖二', nameEn: 'Two of Wands', uprightKeywords: ['规划', '远眺', '抉择'], reversedKeywords: ['畏缩不前', '计划不明', '犹豫'] },
  { id: 'wands-03', number: 3, arcana: 'minor', suit: 'wands', nameZh: '权杖三', nameEn: 'Three of Wands', uprightKeywords: ['拓展', '远见', '等待回报'], reversedKeywords: ['受阻', '视野受限', '延误'] },
  { id: 'wands-04', number: 4, arcana: 'minor', suit: 'wands', nameZh: '权杖四', nameEn: 'Four of Wands', uprightKeywords: ['欢庆', '阶段成果', '归属感'], reversedKeywords: ['短暂安稳', '小摩擦', '未尽兴'] },
  { id: 'wands-05', number: 5, arcana: 'minor', suit: 'wands', nameZh: '权杖五', nameEn: 'Five of Wands', uprightKeywords: ['竞争', '碰撞', '切磋'], reversedKeywords: ['回避冲突', '内耗', '达成妥协'] },
  { id: 'wands-06', number: 6, arcana: 'minor', suit: 'wands', nameZh: '权杖六', nameEn: 'Six of Wands', uprightKeywords: ['凯旋', '认可', '自信'], reversedKeywords: ['傲慢', '落差', '私下努力'] },
  { id: 'wands-07', number: 7, arcana: 'minor', suit: 'wands', nameZh: '权杖七', nameEn: 'Seven of Wands', uprightKeywords: ['坚守立场', '迎难而上', '防卫'], reversedKeywords: ['退让', '力不从心', '过度防备'] },
  { id: 'wands-08', number: 8, arcana: 'minor', suit: 'wands', nameZh: '权杖八', nameEn: 'Eight of Wands', uprightKeywords: ['快速推进', '消息', '顺畅'], reversedKeywords: ['急躁', '延误', '信号混乱'] },
  { id: 'wands-09', number: 9, arcana: 'minor', suit: 'wands', nameZh: '权杖九', nameEn: 'Nine of Wands', uprightKeywords: ['韧性', '警惕', '最后坚持'], reversedKeywords: ['精疲力竭', '固执', '防线松动'] },
  { id: 'wands-10', number: 10, arcana: 'minor', suit: 'wands', nameZh: '权杖十', nameEn: 'Ten of Wands', uprightKeywords: ['重负', '责任', '咬牙承担'], reversedKeywords: ['卸下负担', '过载', '学会委派'] },
  { id: 'wands-11', number: 11, arcana: 'minor', suit: 'wands', nameZh: '权杖侍从', nameEn: 'Page of Wands', uprightKeywords: ['好奇', '探索', '好消息'], reversedKeywords: ['三分钟热度', '莽撞', '消息延迟'] },
  { id: 'wands-12', number: 12, arcana: 'minor', suit: 'wands', nameZh: '权杖骑士', nameEn: 'Knight of Wands', uprightKeywords: ['热情奔赴', '果敢', '冒险'], reversedKeywords: ['冲动', '半途而废', '急躁'] },
  { id: 'wands-13', number: 13, arcana: 'minor', suit: 'wands', nameZh: '权杖王后', nameEn: 'Queen of Wands', uprightKeywords: ['魅力', '独立', '热忱'], reversedKeywords: ['嫉妒', '情绪化', '自我怀疑'] },
  { id: 'wands-14', number: 14, arcana: 'minor', suit: 'wands', nameZh: '权杖国王', nameEn: 'King of Wands', uprightKeywords: ['远见领导', '魄力', '掌控'], reversedKeywords: ['独断', '急功近利', '固执'] },

  // 圣杯 Cups（水元素：情感、关系、直觉）
  { id: 'cups-01', number: 1, arcana: 'minor', suit: 'cups', nameZh: '圣杯王牌', nameEn: 'Ace of Cups', uprightKeywords: ['新情感', '心灵滋养', '敞开'], reversedKeywords: ['情绪压抑', '封闭', '落空'] },
  { id: 'cups-02', number: 2, arcana: 'minor', suit: 'cups', nameZh: '圣杯二', nameEn: 'Two of Cups', uprightKeywords: ['双向奔赴', '合作', '默契'], reversedKeywords: ['误解', '不对等', '疏离'] },
  { id: 'cups-03', number: 3, arcana: 'minor', suit: 'cups', nameZh: '圣杯三', nameEn: 'Three of Cups', uprightKeywords: ['相聚', '友谊', '分享喜悦'], reversedKeywords: ['过度社交', '流言', '疏远'] },
  { id: 'cups-04', number: 4, arcana: 'minor', suit: 'cups', nameZh: '圣杯四', nameEn: 'Four of Cups', uprightKeywords: ['倦怠', '观望', '忽略机会'], reversedKeywords: ['重新振作', '接受新意', '抽离'] },
  { id: 'cups-05', number: 5, arcana: 'minor', suit: 'cups', nameZh: '圣杯五', nameEn: 'Five of Cups', uprightKeywords: ['失落', '追悔', '忽略尚存'], reversedKeywords: ['释怀', '往前看', '疗愈'] },
  { id: 'cups-06', number: 6, arcana: 'minor', suit: 'cups', nameZh: '圣杯六', nameEn: 'Six of Cups', uprightKeywords: ['怀旧', '纯真', '善意重逢'], reversedKeywords: ['沉溺过去', '不愿长大', '告别旧事'] },
  { id: 'cups-07', number: 7, arcana: 'minor', suit: 'cups', nameZh: '圣杯七', nameEn: 'Seven of Cups', uprightKeywords: ['幻想', '选择过多', '憧憬'], reversedKeywords: ['清醒落地', '聚焦', '幻灭'] },
  { id: 'cups-08', number: 8, arcana: 'minor', suit: 'cups', nameZh: '圣杯八', nameEn: 'Eight of Cups', uprightKeywords: ['告别现状', '追寻意义', '转身'], reversedKeywords: ['留恋不舍', '逃避离开', '徘徊'] },
  { id: 'cups-09', number: 9, arcana: 'minor', suit: 'cups', nameZh: '圣杯九', nameEn: 'Nine of Cups', uprightKeywords: ['心愿达成', '满足', '享受'], reversedKeywords: ['表面满足', '贪心', '空虚'] },
  { id: 'cups-10', number: 10, arcana: 'minor', suit: 'cups', nameZh: '圣杯十', nameEn: 'Ten of Cups', uprightKeywords: ['幸福和谐', '团圆', '长久安稳'], reversedKeywords: ['表面和睦', '期待落差', '家庭琐事'] },
  { id: 'cups-11', number: 11, arcana: 'minor', suit: 'cups', nameZh: '圣杯侍从', nameEn: 'Page of Cups', uprightKeywords: ['温柔讯息', '灵感', '真诚'], reversedKeywords: ['玻璃心', '逃避现实', '幼稚'] },
  { id: 'cups-12', number: 12, arcana: 'minor', suit: 'cups', nameZh: '圣杯骑士', nameEn: 'Knight of Cups', uprightKeywords: ['浪漫邀约', '理想主义', '温柔'], reversedKeywords: ['不切实际', '情绪摇摆', '逃避'] },
  { id: 'cups-13', number: 13, arcana: 'minor', suit: 'cups', nameZh: '圣杯王后', nameEn: 'Queen of Cups', uprightKeywords: ['共情', '温柔包容', '直觉敏锐'], reversedKeywords: ['情绪泛滥', '过度付出', '敏感'] },
  { id: 'cups-14', number: 14, arcana: 'minor', suit: 'cups', nameZh: '圣杯国王', nameEn: 'King of Cups', uprightKeywords: ['情绪成熟', '稳重关怀', '智慧'], reversedKeywords: ['情绪压抑', '冷漠', '逃避责任'] },

  // 宝剑 Swords（风元素：思维、沟通、决断）
  { id: 'swords-01', number: 1, arcana: 'minor', suit: 'swords', nameZh: '宝剑王牌', nameEn: 'Ace of Swords', uprightKeywords: ['清晰洞见', '果断', '真相'], reversedKeywords: ['思路混乱', '言辞伤人', '犹豫'] },
  { id: 'swords-02', number: 2, arcana: 'minor', suit: 'swords', nameZh: '宝剑二', nameEn: 'Two of Swords', uprightKeywords: ['僵持', '回避抉择', '平衡'], reversedKeywords: ['打破僵局', '信息过载', '被迫决定'] },
  { id: 'swords-03', number: 3, arcana: 'minor', suit: 'swords', nameZh: '宝剑三', nameEn: 'Three of Swords', uprightKeywords: ['心碎', '刺痛', '直面真相'], reversedKeywords: ['走出伤痛', '压抑痛苦', '释怀'] },
  { id: 'swords-04', number: 4, arcana: 'minor', suit: 'swords', nameZh: '宝剑四', nameEn: 'Four of Swords', uprightKeywords: ['休整', '静养', '沉淀'], reversedKeywords: ['强撑不休', '焦虑难眠', '准备复出'] },
  { id: 'swords-05', number: 5, arcana: 'minor', suit: 'swords', nameZh: '宝剑五', nameEn: 'Five of Swords', uprightKeywords: ['争执', '赢了道理输了关系', '摩擦'], reversedKeywords: ['止损和解', '放下争胜', '余波'] },
  { id: 'swords-06', number: 6, arcana: 'minor', suit: 'swords', nameZh: '宝剑六', nameEn: 'Six of Swords', uprightKeywords: ['过渡', '离开风波', '平静前行'], reversedKeywords: ['滞留', '带着包袱前行', '不舍'] },
  { id: 'swords-07', number: 7, arcana: 'minor', suit: 'swords', nameZh: '宝剑七', nameEn: 'Seven of Swords', uprightKeywords: ['策略', '独自行动', '隐瞒'], reversedKeywords: ['坦白', '计划败露', '自我欺骗'] },
  { id: 'swords-08', number: 8, arcana: 'minor', suit: 'swords', nameZh: '宝剑八', nameEn: 'Eight of Swords', uprightKeywords: ['自我设限', '困境感', '无力'], reversedKeywords: ['松绑', '看清出路', '重获主动'] },
  { id: 'swords-09', number: 9, arcana: 'minor', suit: 'swords', nameZh: '宝剑九', nameEn: 'Nine of Swords', uprightKeywords: ['焦虑', '过度担忧', '失眠'], reversedKeywords: ['噩梦醒来', '寻求倾诉', '虚惊'] },
  { id: 'swords-10', number: 10, arcana: 'minor', suit: 'swords', nameZh: '宝剑十', nameEn: 'Ten of Swords', uprightKeywords: ['触底', '彻底结束', '黎明前'], reversedKeywords: ['缓慢恢复', '不甘结束', '止跌'] },
  { id: 'swords-11', number: 11, arcana: 'minor', suit: 'swords', nameZh: '宝剑侍从', nameEn: 'Page of Swords', uprightKeywords: ['机警', '求知', '直言'], reversedKeywords: ['八卦', '刻薄', '思绪散乱'] },
  { id: 'swords-12', number: 12, arcana: 'minor', suit: 'swords', nameZh: '宝剑骑士', nameEn: 'Knight of Swords', uprightKeywords: ['雷厉风行', '直率', '冲锋'], reversedKeywords: ['鲁莽急躁', '争辩', '缺乏耐心'] },
  { id: 'swords-13', number: 13, arcana: 'minor', suit: 'swords', nameZh: '宝剑王后', nameEn: 'Queen of Swords', uprightKeywords: ['清醒独立', '边界感', '理性'], reversedKeywords: ['冷漠苛刻', '防备心重', '偏见'] },
  { id: 'swords-14', number: 14, arcana: 'minor', suit: 'swords', nameZh: '宝剑国王', nameEn: 'King of Swords', uprightKeywords: ['客观公正', '逻辑', '权威判断'], reversedKeywords: ['冷酷', '钻牛角尖', '滥用理性'] },

  // 星币 Pentacles（土元素：物质、工作、现实积累）
  { id: 'pentacles-01', number: 1, arcana: 'minor', suit: 'pentacles', nameZh: '星币王牌', nameEn: 'Ace of Pentacles', uprightKeywords: ['实际机会', '财富', '稳固起点'], reversedKeywords: ['错失良机', '财务延迟', '基础不牢'] },
  { id: 'pentacles-02', number: 2, arcana: 'minor', suit: 'pentacles', nameZh: '星币二', nameEn: 'Two of Pentacles', uprightKeywords: ['平衡多任务', '灵活调度', '适应'], reversedKeywords: ['顾此失彼', '超负荷', '收支失衡'] },
  { id: 'pentacles-03', number: 3, arcana: 'minor', suit: 'pentacles', nameZh: '星币三', nameEn: 'Three of Pentacles', uprightKeywords: ['协作', '打磨技艺', '认可'], reversedKeywords: ['配合不畅', '敷衍', '缺乏规划'] },
  { id: 'pentacles-04', number: 4, arcana: 'minor', suit: 'pentacles', nameZh: '星币四', nameEn: 'Four of Pentacles', uprightKeywords: ['守成', '储蓄', '安全感'], reversedKeywords: ['吝啬', '过度抓紧', '松手流动'] },
  { id: 'pentacles-05', number: 5, arcana: 'minor', suit: 'pentacles', nameZh: '星币五', nameEn: 'Five of Pentacles', uprightKeywords: ['匮乏感', '艰难时刻', '求助'], reversedKeywords: ['走出低谷', '重拾希望', '转机'] },
  { id: 'pentacles-06', number: 6, arcana: 'minor', suit: 'pentacles', nameZh: '星币六', nameEn: 'Six of Pentacles', uprightKeywords: ['互助', '施与受', '公平回报'], reversedKeywords: ['不对等', '附带条件', '过度讨好'] },
  { id: 'pentacles-07', number: 7, arcana: 'minor', suit: 'pentacles', nameZh: '星币七', nameEn: 'Seven of Pentacles', uprightKeywords: ['耕耘等待', '评估进展', '耐心'], reversedKeywords: ['急于求成', '回报不如预期', '方向反思'] },
  { id: 'pentacles-08', number: 8, arcana: 'minor', suit: 'pentacles', nameZh: '星币八', nameEn: 'Eight of Pentacles', uprightKeywords: ['专注精进', '匠心', '踏实'], reversedKeywords: ['枯燥', '粗心', '陷入琐碎'] },
  { id: 'pentacles-09', number: 9, arcana: 'minor', suit: 'pentacles', nameZh: '星币九', nameEn: 'Nine of Pentacles', uprightKeywords: ['丰足独立', '优雅收获', '自律'], reversedKeywords: ['过度消费', '依赖他人', '孤独'] },
  { id: 'pentacles-10', number: 10, arcana: 'minor', suit: 'pentacles', nameZh: '星币十', nameEn: 'Ten of Pentacles', uprightKeywords: ['长期稳固', '家族传承', '富足'], reversedKeywords: ['财务隐患', '观念冲突', '短暂稳定'] },
  { id: 'pentacles-11', number: 11, arcana: 'minor', suit: 'pentacles', nameZh: '星币侍从', nameEn: 'Page of Pentacles', uprightKeywords: ['踏实学习', '新机会', '务实'], reversedKeywords: ['拖延', '分心', '不切实际'] },
  { id: 'pentacles-12', number: 12, arcana: 'minor', suit: 'pentacles', nameZh: '星币骑士', nameEn: 'Knight of Pentacles', uprightKeywords: ['稳步推进', '可靠', '坚持'], reversedKeywords: ['墨守成规', '停滞', '无趣'] },
  { id: 'pentacles-13', number: 13, arcana: 'minor', suit: 'pentacles', nameZh: '星币王后', nameEn: 'Queen of Pentacles', uprightKeywords: ['务实照顾', '丰盛', '接地气'], reversedKeywords: ['操劳过度', '忽略自己', '物质焦虑'] },
  { id: 'pentacles-14', number: 14, arcana: 'minor', suit: 'pentacles', nameZh: '星币国王', nameEn: 'King of Pentacles', uprightKeywords: ['稳健掌控', '富足', '值得信赖'], reversedKeywords: ['固执守财', '功利', '过度保守'] },
];

export const TAROT_DECK: readonly TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

/** 按牌 ID、中文名或英文名查找韦特塔罗牌（优先精确匹配，其次子串匹配）。 */
export function findTarotCard(query: string): TarotCard | undefined {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return undefined;

  const exact = TAROT_DECK.find(
    (c) =>
      c.id.toLowerCase() === normalized ||
      c.nameZh.toLowerCase() === normalized ||
      c.nameEn.toLowerCase() === normalized,
  );
  if (exact) return exact;

  return TAROT_DECK.find(
    (c) =>
      c.nameZh.toLowerCase().includes(normalized) ||
      c.nameEn.toLowerCase().includes(normalized),
  );
}
