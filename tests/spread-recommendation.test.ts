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
