# Changelog

## 0.5.3

- 结果页直接显示画面、象征和正逆位释义。本次方向靠前，其他方向供对照。多牌阵点选牌位即时换读，保留原局与 Coo 的解牌。
- 单牌点图即可放大，可转动、缩放和对照两个版本。共看时仍先各自选择，揭晓或跳过后再显示释义。
- 八套主题下，今日牌、结果牌、图鉴、学习和历史中的可操作牌图都有常驻提示。按钮和展开项增加可见边界、箭头或文字提示。

## 0.5.2

- 顶部工具栏依次为「切换牌阵」「学塔罗」「图鉴」「历史」「外观」「设置」，不再默认高亮课程。点中央的牌阵名或下拉箭头也可选择。桌面宽度下 16 种布局排成四列，窄窗口保留文字和分类。
- 「返回牌桌」固定在解牌页左上角。Esc 先退当前弹窗，再从结果回牌桌。查看今日牌后返回会保留原牌和准备中的牌局。中途切换牌阵前会提醒未完成的牌局不会保存。
- 牌桌适配 Coo 内容区域高度，修复顶部工具栏在窗口内被滚出视野、按钮边缘悬停抖动及文字折行。
- 78 张全牌或 22 张大牌在底部一次摊开。指针或手指沿牌边移动时预选，轻点或上抽才翻牌。移除左右翻组与滚轮选牌，保留键盘首尾、左右定位和回车选牌。
- 揉洗只在接触牌时轻响。连续动作合为一次，收牌与翻牌同步调轻。悬停选牌静音，沿用原音效开关。

## 0.5.1

- 高分屏持续揉洗时，若连续出现慢帧，只缩小运动牌背的临时画布，收拢或展开后恢复。选牌位置、牌图和纪念卡分辨率不受影响。
- 32 道课内练习各有独立的观察问题与第一条提示。点「听提示」可本机朗读，换图后会看到适合当前图的延伸练习。
- 从课程札记点「重读一次」会回到记录时的那幅画。重读不计分，点「回到当前进度」接续答题。
- 修复展开选项时重复显示观察引导的问题。现在显示该题的具体问题。
- 改进「我是不是想多了」「我不太敢拒绝」「没有灵感」等常见说法的牌阵推荐。

## 0.5.0

- 牌桌新增「学塔罗」，也可在本机聊天输入「学塔罗」或「塔罗课」。4 章 16 课配 32 道双图练习，含分步提示与示范。
- 78 张牌逐张练习，提供放大、两版牌面对照、同牌换位、试读逆位及两牌连读。复习按实际作答安排。札记支持七日回看、保留原话、复制和删除。
- 增加本机中文朗读、按次预览并邀请 Coo 追问。回答默认不随题目发送，文字必须当次主动附上。学习进度和正式抽牌独立保存。
- 增加事实与联想、镜中两面、我的边界、一周回望、创意工坊。16 种牌阵按用途分组，均可练习、回看及制作纪念卡。
- 增加极光雪原、青瓷晓雾和蝶翼星尘牌背。前端资源独立使用 dist/v5。

## 0.4.0

- 重绘牌桌，提供 6 种桌布、5 种点缀色及随主题配色、5 种牌背和 2 套离线牌面。
- 按住拖动揉洗，按位置收拢，滑动切牌。支持一键洗牌、左右翻组、向上抽牌、逐张翻面和键盘选牌。动效可减弱，音效默认关闭。
- 每日一抽可与 Coo 各选一处画面细节，双方选好后揭晓。每日邀约默认关闭，开启后随交流轻声提示。
- 新增 78 张牌图鉴、最近七天回看、本机一日随记和自由练习。练习不存档，不请求解牌。
- 11 种牌阵都能在结果页或历史中生成 1080 × 1440 纪念卡。问题和解牌原文不会自动放入图片。
- 解牌后可从箱庭或牌桌回看抽牌日历与历史，直接展开当次记录。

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
