# cortico-world-daily-tarot

每日塔罗（Daily Tarot）是一个纯本地运行的 Cortico World 扩展，基于完整 78 张韦特塔罗（22 张大阿卡纳 + 56 张小阿卡纳）。

## 功能特性

- **完整 78 张韦特塔罗牌库**：内置大小阿卡纳及正逆位精简关键词，节省 Token，解读语言留给桌宠自行发挥。
- **每日一抽（`tarot_today`）**：当天首次抽取后自动锁定并持久化到 `dataDir/daily-tarot-state.json`，同一天内再次查询返回同一张牌。
- **时间流牌阵（`tarot_draw` with `spread: "timeline"`）**：从 78 张牌中不放回抽取 3 张，分别对应「过去 / 现在 / 未来」。
- **可配置逆位**：支持在 WebUI 中热切换 `worlds.daily-tarot.allowReversed`。

## 开发与验证

```bash
pnpm install
pnpm typecheck
pnpm test
```
