# 塔罗占卜-Daily Tarot

> 塔罗仅用于自我观察与反思，不构成指导意见。请勿依据抽牌结果做重大决定；请以事实、实际情况和必要的专业意见为依据。

每日塔罗是 Cortico 的本地 World 扩展，内置 78 张韦特塔罗的中英文牌名、画面意象及正逆位牌义。

## 使用

启用 `daily-tarot` World 后，可让桌宠抽牌，或在 WebUI 的「塔罗占卜-Daily Tarot」页面打开「塔罗牌桌」。也可以在聊天里指定牌阵并让桌宠打开独立的塔罗箱庭。可先填想聊的问题，查看推荐牌阵，也可以自行选择，再洗牌，按带标签的牌位提示点击扇形里的牌背。牌会逐张动画入位，翻完自动滚到成阵或解牌。翻完后，牌桌保存结果并请求桌宠在主聊天解牌。「抽牌日历与历史」标出每天的抽牌次数和每日一抽，点日期可以回看牌面、牌位和保存下来的解牌原文。

| 工具 | 用途 |
| --- | --- |
| `tarot_today` | 获取当前塔罗日期锁定的单张牌 |
| `tarot_draw` | 抽取 `daily`（每日一抽）、`timeline`（过去／现在／未来）、`choice`（二选一）、`mind_body_spirit`（身心灵）、`relationship`（关系洞察）、`career`（事业／学业）、`situation_action`（现状·行动·走向）、`resources_action`（助力·挑战·行动）、`horseshoe`（马蹄）、`celtic_cross`（凯尔特十字）或 `year_ahead`（年度回顾与展望）。可附 `question` |
| `tarot_card_info` | 按牌 ID 或中英文牌名查看韦特意象与释义 |
| `tarot_list_spreads` | 列出牌阵、适用场景、张数和每个牌位的用途 |
| `tarot_open_table` | 打开独立箱庭，可附 `question`。浮窗不可用时尝试系统浏览器 |
| `tarot_history` | 按 `date` 查询，或用 `days: 5` 回查含今天的五个塔罗日期。也可用 `limit` 查最近条数、用 `spread` 过滤牌阵。回执包含已存档的桌宠解牌原文 |

## 配置

在 WebUI 中修改以下 `worlds.daily-tarot` 配置即可热生效。牌桌在洗牌时采用当时的牌库和逆位设置，每日已锁定的牌继续保留。

| 配置 | 默认值 | 用途 |
| --- | --- | --- |
| `theme` | `star-velvet` | 暗夜星绒，或以 `parchment` 切换为复古羊皮纸 |
| `deckScope` | `full` | 完整 78 张，或以 `major-only` 使用 22 张大阿卡纳 |
| `reversedRate` | `0.25` | 0–1 的逆位概率 |
| `allowReversed` | `true` | 兼容旧版。设为 `false` 时全部为正位 |
| `dailyResetHour` | `0` | World 时区的换日小时（0–23）。例如设为 4 时，凌晨 4 点前沿用上一日期 |
| `readingStyle` | `gentle` | 温柔疗愈（`gentle`）、客观直白（`objective`）、简短金句（`concise`） |

每日一抽与已完成的牌阵写入本机 `dataDir/daily-tarot-state.json`。旧版锁定牌在加载时并入对应日期的历史。工具抽牌时附带的问题也会保存在本地记录中。

## 牌桌外观

在箱庭或 WebUI 牌桌的「外观」里，可以分别选择背景、牌背和牌面。背景有暗夜星绒、复古羊皮纸与墨绿森林，牌背有星纹斜线、绿叶藤纹与古金菱格。两套完整牌图随包离线使用，切换牌面也会更新已经翻开的牌。三个选项会保存为当前 World 的默认外观。

## 箱庭与资料

箱庭服务在打开牌桌时绑定 `127.0.0.1` 随机端口。安装包含适用于 macOS 12 及以上、支持 Apple Silicon 和 Intel 的透明 AppKit/WKWebView 小助手。开发副本缺少程序时，可用 Swift 命令行工具从源码构建（`sh scripts/build-native.sh`）。浮窗贴在桌面上方，翻完后，牌按牌位排开，下方同步桌宠在这次解牌中实际说出的文字。箱庭会保留供回看。可用牌桌「关闭」按钮或 Esc 退出。无法打开浮窗时，工具会返回有效期为 30 分钟的本机链接并尝试打开浏览器。WebUI 牌桌同样可用。 Windows x64 发布包装入原生助手后，优先使用 WebView2 透明浮窗。缺少助手或 WebView2 运行时会依次尝试 Edge 应用模式和默认浏览器。

牌图由 Pamela Colman Smith 绘制，使用Wikimedia Commons 标注为 1910 年 Pamela-A 版的公版扫描，安装包内包含全部 78 张 JPEG。中文优先使用系统已有的 Noto Serif SC 或霞鹜文楷，英文字体优先使用 Cinzel，缺少字体时使用系统后备字体。运行时无需下载。

- [1910 Pamela-A 牌图来源](assets/cards/SOURCES.md)
- [1909 Roses & Lilies 牌图来源](assets/cards/roses-lilies/SOURCES.md)
- [韦特—史密斯塔罗参考](docs/tarot-reference.md)

## 开发与验证

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

然后在 Cortico 仓库根目录运行 `pnpm describe:extension <扩展目录>` 和 `pnpm check:extension <扩展目录>`。打包时会重新生成 WebUI bundle。


## 更新频次

每两周汇总一次有实质改动的功能更新。影响抽牌、记录或兼容性的故障按需发补丁，无实质变化时顺延公告。

### Windows 箱庭打包

`Build Windows tarot overlay` 工作流可手动运行，也会随版本标签构建。下载 `tarot-overlay-win32` 产物并解压到仓库根目录，将产物内的 `overlay/tarot-overlay-win32.exe` 及随附的 `WebView2Loader.dll`（若有）放入现有 `overlay/`，再检查 `npm pack --dry-run` 的文件清单。助手自带 .NET 运行时，Windows 仍须有 Microsoft Edge WebView2 Runtime。
