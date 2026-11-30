import type { SpreadId } from './spread-catalog.ts';

interface Recommendation { spread: SpreadId; reason: string }

const rules: readonly [RegExp, Recommendation][] = [
  [/二选一|选.{1,14}还是|还是.{1,18}(?:更好|合适)|两个.{0,5}(?:之间|方案|选项|机会)|两种(?:方案|选择|路径)|A.{0,12}(?:还是|或|和).{0,8}B/iu, { spread: 'choice', reason: '可以把两个选项放在一起比较。' }],
  [/年度|未来一年|接下来一年|明年|今年(?:规划|计划|目标|展望)|年终/u, { spread: 'year_ahead', reason: '可以分主题回顾过去，并梳理年度方向。' }],
  [/身体.{0,18}(?:心理|情绪|内在)|身心灵|身心状态/u, { spread: 'mind_body_spirit', reason: '适合分别观察身体、情绪和内在需求。' }],
  [/关系|相处|恋爱|伴侣|暧昧|分手|复合|争吵|冷战|友情|沟通/u, { spread: 'relationship', reason: '适合梳理互动模式和自己能调整的地方。' }],
  [/工作|职场|求职|跳槽|事业|学业|学习|考试|面试|项目/u, { spread: 'career', reason: '适合看看现有基础、阻碍和可以借力的资源。' }],
  [/来龙去脉|过去.{0,12}现在|之前.{0,12}现在|怎么走到|怎么演变/u, { spread: 'timeline', reason: '适合把过往、现状和条件走向连起来看。' }],
  [/复杂|多方面|整体局势|盘根错节|全面梳理/u, { spread: 'celtic_cross', reason: '适合拆开复杂处境里的目标、挑战和环境。' }],
  [/从哪.{0,3}着手|卡住|瓶颈|如何借力|资源|助力|障碍/u, { spread: 'resources_action', reason: '适合先辨认卡点和手边能用的资源。' }],
  [/多个因素|影响因素|多角度|有什么没看到/u, { spread: 'horseshoe', reason: '适合从多个位置看同一个具体问题。' }],
  [/今天|每日|此刻的感受|抽一张/u, { spread: 'daily', reason: '适合用一张牌留意当下的感受。' }],
];

export function recommendSpread(question: string): Recommendation | undefined {
  const topic = question.trim();
  if (!topic) return undefined;
  return rules.find(([pattern]) => pattern.test(topic))?.[1]
    ?? { spread: 'situation_action', reason: '可以先梳理现状，再想想自己能尝试什么。' };
}
