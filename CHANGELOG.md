# Changelog

## 0.3.21

- Windows x64 新增置顶透明 WebView2 塔罗箱庭。缺少浮窗助手或 WebView2 Runtime 时，依次尝试 Edge 应用模式和默认浏览器。

## 0.3.20

- 首次发布到 npm，补齐仓库地址、中英文市场介绍与兼容性标注。
- macOS 提供原生箱庭。Windows 可使用默认浏览器或 Coo 内的牌桌，仍待 Windows 实机反馈。

## 0.3.19

- 优化口语问题的牌阵推荐，主题不明时不强推默认牌阵。

## 0.3.18

- 将选填问题移到牌阵上方，按问题推荐牌阵，并加入客户端使用手册。

## 0.3.17

- 洗牌前可选填或修改想聊的问题，随抽牌记录保存。

## 0.3.16

- 中文化配置选项和项目显示名，精简环境提示词。

## 0.3.15

- Rebuild the draw calendar and archive with card images and stored spoken readings.
- Query tarot history by calendar days or spread alongside date and record count.

## 0.3.14

- Offer separate saved background, card-back, and card-art options, including the 1909 archival deck.

## 0.3.13

- Enlarge the native table, improve card selection targets, and fit large spread previews with stable labels.

## 0.3.12

- Scroll to the card selection area after shuffling and restyle the shuffle button.

## 0.3.11

- Add five sourced spreads and show labeled layouts during selection.
- Animate each card into place and automatically scroll to the finished spread or reading.

## 0.3.10

- Standardize spoken readings and require observable framing for third-party positions.

## 0.3.9

- Attach card imagery, position guidance, and orientation-specific references to readings.

## 0.3.8

- Keep the overlay close button visible while scrolling the reading.

## 0.3.7

- Place a short purpose notice inside the lower-right corner of the tarot table.

## 0.3.6

- Clarify the self-reflection purpose and decision-making limits in the card table, documentation, and reading instructions.

## 0.3.5

- Open the daily table from short standalone chat phrases such as 今日塔罗 and 塔罗占卜.

## 0.3.4

- Keep the table open after revealing and show the desktop pet’s actual spoken reading below the arranged cards.

## 0.3.3

- Handle explicit local typed commands to open a named tarot table, independent of model tool selection.

## 0.3.2

- Classify opening the tarot table as a local action and clarify when chat should invoke it.

## 0.3.1

- Ship a universal macOS helper to open the native overlay without compiling during the first draw.

## 0.3.0

- Add an independent macOS tarot overlay, local browser fallback, and shared WebUI card table.
- Bundle the 78 public-domain 1910 Pamela-A card scans and add two themes, fan dealing, and reduced-motion 3D reveals.
- Add structured card references, spread guidance, and the interactive table tools.


## 0.2.0

- Add hot configuration for deck scope, reversal probability, daily reset hour, and reading style.
- Add choice, mind/body/spirit, relationship, and career/study spreads.
- Save local daily and spread history, migrate the previous daily lock, and expose read-only history lookup.
- Add a WebUI card table and history calendar, with a chat event after the final reveal.

## 0.1.0

- Initial release: 78-card Rider-Waite tarot deck, `tarot_today` (daily locked draw), and `tarot_draw` (`daily` and `timeline` Past/Present/Future spreads).
