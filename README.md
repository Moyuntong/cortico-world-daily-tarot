# cortico-world-daily-tarot

每日塔罗是 Cortico 的本地 World 扩展，内置 78 张韦特塔罗的中英文牌名、画面意象及正逆位牌义。

## 使用

启用 `daily-tarot` World 后，可让桌宠抽牌，或在 WebUI 的 Daily Tarot 页打开「塔罗牌桌」。选择牌阵、洗牌，按提示点击网格中的牌背。翻完后，牌桌保存结果并请求桌宠在主聊天解牌。「抽牌日历与历史」显示每月的每日一抽，点日期可回看当天所有已完成的牌阵。

| 工具 | 用途 |
| --- | --- |
| `tarot_today` | 获取当前塔罗日期锁定的单张牌 |
| `tarot_draw` | 抽取 `daily`（每日一抽）、`timeline`（过去／现在／未来）、`choice`（二选一）、`mind_body_spirit`（身心灵）、`relationship`（关系洞察）或 `career`（事业／学业）。可附 `question` |
| `tarot_card_info` | 按牌 ID 或中英文牌名查看韦特意象与释义 |
| `tarot_history` | 按 `date`（YYYY-MM-DD）查询，或查看最近 `limit` 条。无日期时默认 10 条，显式条数可设 1–100 |

## 配置

在 WebUI 中修改以下 `worlds.daily-tarot` 配置即可热生效。牌桌在洗牌时采用当时的牌库和逆位设置，每日已锁定的牌继续保留。

| 配置 | 默认值 | 用途 |
| --- | --- | --- |
| `deckScope` | `full` | 完整 78 张，或以 `major-only` 使用 22 张大阿卡纳 |
| `reversedRate` | `0.5` | 0–1 的逆位概率 |
| `allowReversed` | `true` | 兼容旧版。设为 `false` 时全部为正位 |
| `dailyResetHour` | `0` | World 时区的换日小时（0–23）。例如设为 4 时，凌晨 4 点前沿用上一日期 |
| `readingStyle` | `gentle` | 温柔疗愈（`gentle`）、客观直白（`objective`）、简短金句（`concise`） |

每日一抽与已完成的牌阵写入本机 `dataDir/daily-tarot-state.json`。旧版锁定牌在加载时并入对应日期的历史。工具抽牌时附带的问题也会保存在本地记录中。

## 开发与验证

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

然后在 Cortico 仓库根目录运行 `pnpm describe:extension <扩展目录>` 和 `pnpm check:extension <扩展目录>`。打包时会重新生成 WebUI bundle。
