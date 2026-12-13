export type SpreadId = 'daily' | 'timeline' | 'choice' | 'mind_body_spirit' | 'relationship' | 'career' | 'situation_action' | 'resources_action' | 'horseshoe' | 'celtic_cross' | 'year_ahead' | 'lens' | 'mirror' | 'boundary' | 'week_review' | 'creative';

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
  situation_action: spread('situation_action', '现状·行动·走向', 'Situation, Action, Outcome', '用三张牌整理现状与下一步。', [
    ['现状', 'Situation'], ['可尝试的行动', 'Action'], ['条件走向', 'Potential Outcome'],
  ]),
  resources_action: spread('resources_action', '助力·挑战·行动', 'Resources, Challenges, Action', '遇到卡点时梳理手边资源与行动。', [
    ['已有助力', 'Resources'], ['当前挑战', 'Challenge'], ['可尝试的行动', 'Action'],
  ]),
  lens: spread('lens', '事实与联想', 'Fact and Inference', '区分眼前线索、自己的推测与核实方法。', [
    ['看见了什么', 'Observation'], ['联想到什么', 'Inference'], ['怎样核实', 'Verification'],
  ]),
  mirror: spread('mirror', '镜中两面', 'Two Perspectives', '同一件事，试试两种都说得通的解释。', [
    ['第一反应', 'First response'], ['另一种可能', 'Alternative'],
  ]),
  boundary: spread('boundary', '我的边界', 'Personal Boundaries', '理清自己的责任、可协商处与不必代劳的部分。', [
    ['我的需要', 'Need'], ['我的责任', 'Mine'], ['交还给对方', 'Theirs'], ['一句沟通', 'Conversation'],
  ]),
  week_review: spread('week_review', '一周回望', 'Weekly Retrospective', '回看一周，用能核实的变化安排下一次尝试。', [
    ['本周片段', 'Moment'], ['消耗', 'Cost'], ['补给', 'Support'], ['留下', 'Keep'], ['下次观察', 'Next check'],
  ]),
  creative: spread('creative', '创意工坊', 'Creative Workshop', '为一个想法找素材、试作品，再收集反馈。', [
    ['火花', 'Spark'], ['现成材料', 'Materials'], ['限制条件', 'Constraint'], ['不同做法', 'Variation'], ['小样', 'Prototype'], ['反馈', 'Feedback'],
  ]),
  horseshoe: spread('horseshoe', '马蹄牌阵', 'Horseshoe', '多角度整理一个具体问题。', [
    ['过去', 'Past'], ['现状', 'Present'], ['待核实因素', 'Unseen Factors'], ['当前阻碍', 'Obstacles'],
    ['外部影响', 'External Influences'], ['可尝试的行动', 'Action'], ['条件走向', 'Potential Outcome'],
  ]),
  celtic_cross: spread('celtic_cross', '凯尔特十字', 'Celtic Cross', '深入拆解一个复杂处境。', [
    ['核心处境', 'Situation'], ['横亘的挑战', 'Crossing'], ['意识目标', 'Goal'], ['深层基础', 'Foundation'],
    ['近期过去', 'Recent Past'], ['近期走向', 'Near Future'], ['自身立场', 'Self'], ['环境影响', 'Environment'],
    ['希望与担忧', 'Hopes and Fears'], ['条件结果', 'Potential Outcome'],
  ]),
  year_ahead: spread('year_ahead', '年度回顾与展望', 'Year Ahead', '用十二张牌回顾经验，整理年度主题。', [
    ['上年回顾', 'Review'], ['带走的经验', 'Lessons'], ['今年愿景', 'Aspirations'], ['已有助力', 'Resources'],
    ['可能障碍', 'Obstacles'], ['关系与感受', 'Relationships'], ['工作与资源', 'Work and Resources'],
    ['生活照料', 'Wellbeing'], ['价值与满足', 'Fulfilment'], ['年度焦点', 'Focus'], ['练习主题', 'Practice'],
    ['整体方向', 'Direction'],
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
  situation_action: ['此刻能观察到的状况。', '你可以考虑的小步尝试。', '如果采取该行动，可以观察哪些变化。'],
  resources_action: ['手边已有的能力或资源。', '此刻需要面对的限制。', '如何运用已有助力应对挑战。'],
  lens: ['只描述可复述的画面或已经发生的事。', '把可能的解释写成猜想，并提出另一种解释。', '选一件能支持或推翻猜想的小事。'],
  mirror: ['哪种解释最先浮现，哪些细节支持它？', '寻找被漏看的线索，提出一个不同的解释。'],
  boundary: ['我实际需要什么？', '我能承诺、也愿意负责的是哪一部分？', '哪些决定要留给对方？只依据对方说过或做过的事。', '把观察、感受和具体请求连成一句话。'],
  week_review: ['哪件具体的小事值得复盘？', '哪部分用力最多？', '什么帮我恢复了一些余力？', '想保留哪一小段做法？', '一周后，什么变化能说明做法有用？'],
  creative: ['这个点子最吸引我的地方是什么？', '已经掌握的技能、素材和时间有哪些？', '先给自己设一个有用的限制。', '如果换一种媒介或视角会怎样？', '什么是现在就能做出的小样？', '交给谁看，问什么能得到具体反馈？'],
  horseshoe: ['形成现状的经验。', '你此刻所在的处境。', '可以补充或核实的信息。', '推进时遇到的阻力。', '已知的环境影响和支持。', '由你选择的小步尝试。', '条件延续时值得观察的变化。'],
  celtic_cross: ['问题的主轴。', '与主轴交叉的阻力或张力。', '你明确想达成的目标。', '支撑或塑造现状的基础。', '刚过去且仍有影响的经验。', '下一阶段可观察的变化。', '你如何面对当前处境。', '现实环境中可核实的影响。', '你自己的期待和顾虑。', '现有条件延续时可能出现的方向。'],
  year_ahead: ['回看过去一年的主轴。', '值得带到今年的经验。', '你希望逐步靠近的方向。', '已有的支持与能力。', '可能限制进展的条件。', '想留意的互动与感受。', '工作、学习或资源分配的议题。', '日常作息与自我照料。', '带给你意义与满足的事。', '值得分配注意力的要点。', '今年想反复练习的能力。', '综合各牌后可定期回看的方向。'],
};


// Columns are half-card units so top and bottom slots can be centered between cards.
export const SPREAD_LAYOUTS: Readonly<Record<SpreadId, readonly (readonly [number, number])[]>> = {
  daily: [[0, 0]],
  timeline: [[0, 0], [2, 0], [4, 0]],
  choice: [[1, 0], [0, 1], [2, 1], [1, 2]],
  mind_body_spirit: [[0, 1], [2, 1], [1, 0]],
  relationship: [[0, 0], [2, 0], [1, 1], [1, 2]],
  career: [[0, 0], [2, 0], [0, 1], [2, 1]],
  situation_action: [[0, 0], [2, 0], [4, 0]],
  resources_action: [[0, 0], [2, 0], [4, 0]],
  lens: [[0, 0], [2, 0], [4, 0]],
  mirror: [[0, 0], [2, 0]],
  boundary: [[1, 0], [0, 1], [2, 1], [1, 2]],
  week_review: [[2, 0], [0, 1], [4, 1], [1, 2], [3, 2]],
  creative: [[0, 0], [2, 0], [4, 0], [4, 1], [2, 1], [0, 1]],
  horseshoe: [[0, 2], [0, 1], [2, 0], [4, 0], [6, 0], [8, 1], [8, 2]],
  celtic_cross: [[3, 2], [5, 2], [4, 1], [4, 3], [1, 2], [7, 2], [10, 3], [10, 2], [10, 1], [10, 0]],
  year_ahead: Array.from({ length: 12 }, (_, i) => [(i % 4) * 2, Math.floor(i / 4)] as const),
};
