export type SpreadId = 'daily' | 'timeline' | 'choice' | 'mind_body_spirit' | 'relationship' | 'career';

export interface SpreadPosition {
  index: number;
  labelZh: string;
  labelEn: string;
}

export interface SpreadSpec {
  id: SpreadId;
  nameZh: string;
  nameEn: string;
  description: string;
  use: string;
  positions: readonly SpreadPosition[];
}

function spread(id: SpreadId, nameZh: string, nameEn: string, use: string, positions: [string, string][]): SpreadSpec {
  return {
    id, nameZh, nameEn, use,
    description: positions.map(([zh]) => zh).join(' / '),
    positions: positions.map(([labelZh, labelEn], index) => ({ index, labelZh, labelEn })),
  };
}

export const SPREADS: Readonly<Record<SpreadId, SpreadSpec>> = {
  daily: {
    id: 'daily',
    nameZh: '每日一抽',
    nameEn: 'Daily Draw',
    description: '单张今日指引，当天锁定第一张结果。',
    use: '每天用一张牌检视当下的关注点。',
    positions: [{ index: 0, labelZh: '今日指引', labelEn: 'Daily Guidance' }],
  },
  timeline: {
    id: 'timeline',
    nameZh: '时间流牌阵',
    nameEn: 'Timeline Spread',
    description: '三张牌阵，依次对应过去、现在与未来。',
    use: '整理一件事的成因、现状与可能走向。',
    positions: [
      { index: 0, labelZh: '过去', labelEn: 'Past' },
      { index: 1, labelZh: '现在', labelEn: 'Present' },
      { index: 2, labelZh: '未来', labelEn: 'Future' },
    ],
  },
  choice: spread('choice', '二选一', 'Choice', '比较两个选项的取舍与可能走向。', [
    ['现状', 'Current Situation'], ['选项 A 走向', 'Option A'], ['选项 B 走向', 'Option B'], ['核心建议', 'Advice'],
  ]),
  mind_body_spirit: spread('mind_body_spirit', '身心灵圣三角', 'Mind, Body and Spirit', '检视身体状态、心理感受与内在价值。', [
    ['身', 'Body'], ['心', 'Mind'], ['灵', 'Spirit'],
  ]),
  relationship: spread('relationship', '关系洞察', 'Relationship', '梳理互动中的双方视角与可调整之处。', [
    ['你的视角', 'Your Perspective'], ['对方视角', 'Their Perspective'], ['关系现状', 'Relationship'], ['发展建议', 'Advice'],
  ]),
  career: spread('career', '事业／学业发展', 'Career or Study', '梳理工作或学习中的挑战、资源与下一步。', [
    ['当前基础', 'Foundation'], ['阻碍／挑战', 'Challenge'], ['助力资源', 'Resources'], ['近期走向', 'Near-term Direction'],
  ]),
};

export const SPREAD_IDS = Object.keys(SPREADS) as SpreadId[];
export const SPREAD_DESCRIPTION = SPREAD_IDS.map((id) => `${id}: ${SPREADS[id].description}`).join('; ');

export function isSpreadId(value: unknown): value is SpreadId {
  return typeof value === 'string' && Object.hasOwn(SPREADS, value);
}

export function describePosition(spread: SpreadId, index: number): string {
  return POSITION_GUIDANCE[spread][index];
}

const POSITION_GUIDANCE: Record<SpreadId, string[]> = {
  daily: ['今天值得留意的主题与一项可尝试的行动。'],
  timeline: ['塑造现状的经历或惯性。', '此刻可观察到的处境与因素。', '现有条件延续时的一种可能趋势。'],
  choice: ['当前约束、目标与选择的起点。', '选择 A 后可能出现的机会与代价。', '选择 B 后可能出现的机会与代价。', '比较选项时值得优先考虑的准则。'],
  mind_body_spirit: ['身体感受与日常照料。', '情绪、想法或注意力的状态。', '价值、意义与内在动力。'],
  relationship: ['你在互动中的体验和期待。', '从提问者角度观察对方公开表达过的话与双方实际互动。', '双方形成的沟通模式。', '你能尝试的沟通或边界调整。'],
  career: ['已有的能力、经验与积累。', '当前需要处理的困难或限制。', '可主动争取的人、工具与机会。', '在现有条件下可着手的近期方向。'],
};
