import { expect, it } from 'vitest';
import { recommendSpread } from '../src/spread-recommendation.ts';

it('recommends by the intent of the question and leaves unfilled questions alone', () => {
  expect(recommendSpread('  ')).toBeUndefined();
  expect(recommendSpread('我在两个项目之间犹豫')).toMatchObject({ spread: 'choice' });
  expect(recommendSpread('怎么和伴侣相处')).toMatchObject({ spread: 'relationship' });
  expect(recommendSpread('想看看明年的整体规划')).toMatchObject({ spread: 'year_ahead' });
  expect(recommendSpread('该怎么准备面试')).toMatchObject({ spread: 'career' });
  expect(recommendSpread('我想整理一下这件事')).toMatchObject({ spread: 'situation_action' });
});

it.each([
  ['我该留在现在的公司，还是接受新 offer？', 'choice'],
  ['我和朋友最近总聊不下去', 'relationship'],
  ['我们最近都不联系了，我有些在意', 'relationship'],
  ['我想知道对方到底怎么想', 'relationship'],
  ['我好像总是很累，也很烦躁', 'mind_body_spirit'],
  ['这个项目卡住了，我不知道怎么调动资源', 'resources_action'],
  ['我想看看为什么事情走到这一步', 'timeline'],
  ['这事牵涉很多方面，我想全面梳理', 'celtic_cross'],
  ['我想从多角度看看有哪些因素没看到', 'horseshoe'],
  ['我想知道今天应该把注意力放在哪里', 'daily'],
  ['今天和伴侣吵架了，我想想怎么沟通', 'relationship'],
  ['我最近感觉不太对，但也说不上来', undefined],
  ['留在原地还是去另一个城市？', 'choice'],
  ['我还是觉得不太踏实', undefined],
  ['我是不是想多了？', 'lens'],
  ['朋友没回消息，是我想多了吗？', 'lens'],
  ['他还没回消息，是不是我想多了？', 'lens'],
  ['怎么把事实和联想分开', 'lens'],
  ['我是不是想多看两张牌', undefined],
  ['是不是我想多做几道练习', undefined],
  ['我不太敢拒绝别人', 'boundary'],
  ['没有灵感怎么办', 'creative'],
])('recommends a spread for %s only when there is a recognizable intent', (question, spread) => {
  expect(recommendSpread(question)?.spread).toBe(spread);
});
