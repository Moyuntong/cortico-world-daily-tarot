import type { SpreadId } from './spread-catalog.ts';

interface Recommendation { spread: SpreadId; reason: string }

const rules: readonly [RegExp, Recommendation][] = [
  [/二选一|选.{1,14}还是|还是.{1,18}(?:更好|合适)|两个.{0,5}(?:之间|方案|选项|机会)|两种(?:方案|选择|路径)|A.{0,12}(?:还是|或|和).{0,8}B|(?:留在|留下|搬|去|接受|继续|放弃|辞职|换|做|买).{0,28}还是(?:要不要|要|接受|去|留|换|辞|搬|做|买|继续|放弃)/iu, { spread: 'choice', reason: '可以把两个选项放在一起比较。' }],
  [/年度|未来一年|接下来一年|明年|今年(?:规划|计划|目标|展望)|年终/u, { spread: 'year_ahead', reason: '可以分主题回顾过去，并梳理年度方向。' }],
  [/身体.{0,18}(?:心理|情绪|内在)|身心灵|身心状态|(?:很累|疲惫|没力气).{0,18}(?:烦躁|焦虑|情绪|低落)/u, { spread: 'mind_body_spirit', reason: '适合分别观察身体、情绪和内在需求。' }],
  [/来龙去脉|过去.{0,12}现在|之前.{0,12}现在|怎么走到|怎么演变|为什么.{0,10}走到这一步/u, { spread: 'timeline', reason: '适合把过往、现状和条件走向连起来看。' }],
  [/复杂|多方面|整体局势|盘根错节|全面梳理/u, { spread: 'celtic_cross', reason: '适合拆开复杂处境里的目标、挑战和环境。' }],
  [/多个因素|影响因素|多角度|有什么没看到/u, { spread: 'horseshoe', reason: '适合从多个位置看同一个具体问题。' }],
  [/从哪.{0,3}着手|卡住|瓶颈|如何借力|调动资源|手边.{0,6}资源|助力|障碍/u, { spread: 'resources_action', reason: '适合先辨认卡点和手边能用的资源。' }],
  [/关系|相处|恋爱|伴侣|暧昧|分手|复合|争吵|吵架|冷战|友情|朋友(?:最近|之间|总)|聊不下去|不联系|对方.{0,12}(?:怎么想|什么想法|怎么说)|沟通/u, { spread: 'relationship', reason: '适合梳理可观察的互动和自己能调整的地方。' }],
  [/工作|职场|求职|跳槽|事业|学业|学习|考试|面试|项目|职业|offer/iu, { spread: 'career', reason: '适合看看现有基础、阻碍和可以借力的资源。' }],
  [/今天.{0,15}(?:关注|注意|留意|感受)|(?:今日|每日)塔罗|每日一抽|此刻的感受|抽一张/u, { spread: 'daily', reason: '适合用一张牌留意当下的感受。' }],
  [/下一步|怎么办|怎么做|整理一下|接下来.{0,9}(?:做什么|行动)|能尝试什么/u, { spread: 'situation_action', reason: '可以先梳理现状，再想想自己能尝试什么。' }],
];

export function recommendSpread(question: string): Recommendation | undefined {
  return rules.find(([pattern]) => pattern.test(question.trim()))?.[1];
}
