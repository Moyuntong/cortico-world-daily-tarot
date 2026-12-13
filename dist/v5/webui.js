// src/appearance.ts
var APPEARANCE_OPTIONS = {
  theme: {
    "star-velvet": "\u6697\u591C\u661F\u7ED2",
    parchment: "\u590D\u53E4\u7F8A\u76AE\u7EB8",
    "forest-ink": "\u58A8\u7EFF\u68EE\u6797",
    "indigo-tide": "\u975B\u84DD\u6F6E\u6C50",
    "ruby-night": "\u9152\u7EA2\u5267\u9662",
    "blush": "\u6A31\u82B1\u548C\u7EB8",
    "aurora": "\u6781\u5149\u96EA\u539F",
    "celadon": "\u9752\u74F7\u6653\u96FE"
  },
  cardBack: {
    "star-stripe": "\u661F\u7EB9\u659C\u7EBF",
    "botanical": "\u7EFF\u53F6\u85E4\u7EB9",
    "gold-lattice": "\u53E4\u91D1\u83F1\u683C",
    "moon-orbit": "\u6708\u76F8\u661F\u8F68",
    "sun-dawn": "\u65E5\u5195\u5149\u8292",
    "silk-moth": "\u8776\u7FFC\u661F\u5C18"
  },
  cardFace: {
    "pamela-a": "1910 \u5E74\u97E6\u7279\u5F69\u5370\u7248",
    "roses-lilies": "1909 \u5E74\u73AB\u7470\u4E0E\u767E\u5408\u7248"
  }
};
var DEFAULT_APPEARANCE = {
  theme: "star-velvet",
  cardBack: "star-stripe",
  cardFace: "pamela-a"
};

// src/spread-catalog.ts
function spread(id, nameZh, nameEn, use, positions) {
  return {
    id,
    nameZh,
    nameEn,
    use,
    description: positions.map(([zh]) => zh).join(" / "),
    positions: positions.map(([labelZh, labelEn], index) => ({ index, labelZh, labelEn }))
  };
}
var SPREADS = {
  daily: {
    id: "daily",
    nameZh: "\u6BCF\u65E5\u4E00\u62BD",
    nameEn: "Daily Draw",
    description: "\u5355\u5F20\u4ECA\u65E5\u6307\u5F15\uFF0C\u5F53\u5929\u9501\u5B9A\u7B2C\u4E00\u5F20\u7ED3\u679C\u3002",
    use: "\u6BCF\u5929\u7528\u4E00\u5F20\u724C\u68C0\u89C6\u5F53\u4E0B\u7684\u5173\u6CE8\u70B9\u3002",
    positions: [{ index: 0, labelZh: "\u4ECA\u65E5\u6307\u5F15", labelEn: "Daily Guidance" }]
  },
  timeline: {
    id: "timeline",
    nameZh: "\u65F6\u95F4\u6D41\u724C\u9635",
    nameEn: "Timeline Spread",
    description: "\u4E09\u5F20\u724C\u9635\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u8FC7\u53BB\u3001\u73B0\u5728\u4E0E\u672A\u6765\u3002",
    use: "\u6574\u7406\u4E00\u4EF6\u4E8B\u7684\u6210\u56E0\u3001\u73B0\u72B6\u4E0E\u53EF\u80FD\u8D70\u5411\u3002",
    positions: [
      { index: 0, labelZh: "\u8FC7\u53BB", labelEn: "Past" },
      { index: 1, labelZh: "\u73B0\u5728", labelEn: "Present" },
      { index: 2, labelZh: "\u672A\u6765", labelEn: "Future" }
    ]
  },
  choice: spread("choice", "\u4E8C\u9009\u4E00", "Choice", "\u6BD4\u8F83\u4E24\u4E2A\u9009\u9879\u7684\u53D6\u820D\u4E0E\u53EF\u80FD\u8D70\u5411\u3002", [
    ["\u73B0\u72B6", "Current Situation"],
    ["\u9009\u9879 A \u8D70\u5411", "Option A"],
    ["\u9009\u9879 B \u8D70\u5411", "Option B"],
    ["\u6838\u5FC3\u5EFA\u8BAE", "Advice"]
  ]),
  mind_body_spirit: spread("mind_body_spirit", "\u8EAB\u5FC3\u7075\u5723\u4E09\u89D2", "Mind, Body and Spirit", "\u68C0\u89C6\u8EAB\u4F53\u72B6\u6001\u3001\u5FC3\u7406\u611F\u53D7\u4E0E\u5185\u5728\u4EF7\u503C\u3002", [
    ["\u8EAB", "Body"],
    ["\u5FC3", "Mind"],
    ["\u7075", "Spirit"]
  ]),
  relationship: spread("relationship", "\u5173\u7CFB\u6D1E\u5BDF", "Relationship", "\u68B3\u7406\u4E92\u52A8\u4E2D\u7684\u53CC\u65B9\u89C6\u89D2\u4E0E\u53EF\u8C03\u6574\u4E4B\u5904\u3002", [
    ["\u4F60\u7684\u89C6\u89D2", "Your Perspective"],
    ["\u5BF9\u65B9\u89C6\u89D2", "Their Perspective"],
    ["\u5173\u7CFB\u73B0\u72B6", "Relationship"],
    ["\u53D1\u5C55\u5EFA\u8BAE", "Advice"]
  ]),
  career: spread("career", "\u4E8B\u4E1A\uFF0F\u5B66\u4E1A\u53D1\u5C55", "Career or Study", "\u68B3\u7406\u5DE5\u4F5C\u6216\u5B66\u4E60\u4E2D\u7684\u6311\u6218\u3001\u8D44\u6E90\u4E0E\u4E0B\u4E00\u6B65\u3002", [
    ["\u5F53\u524D\u57FA\u7840", "Foundation"],
    ["\u963B\u788D\uFF0F\u6311\u6218", "Challenge"],
    ["\u52A9\u529B\u8D44\u6E90", "Resources"],
    ["\u8FD1\u671F\u8D70\u5411", "Near-term Direction"]
  ]),
  situation_action: spread("situation_action", "\u73B0\u72B6\xB7\u884C\u52A8\xB7\u8D70\u5411", "Situation, Action, Outcome", "\u7528\u4E09\u5F20\u724C\u6574\u7406\u73B0\u72B6\u4E0E\u4E0B\u4E00\u6B65\u3002", [
    ["\u73B0\u72B6", "Situation"],
    ["\u53EF\u5C1D\u8BD5\u7684\u884C\u52A8", "Action"],
    ["\u6761\u4EF6\u8D70\u5411", "Potential Outcome"]
  ]),
  resources_action: spread("resources_action", "\u52A9\u529B\xB7\u6311\u6218\xB7\u884C\u52A8", "Resources, Challenges, Action", "\u9047\u5230\u5361\u70B9\u65F6\u68B3\u7406\u624B\u8FB9\u8D44\u6E90\u4E0E\u884C\u52A8\u3002", [
    ["\u5DF2\u6709\u52A9\u529B", "Resources"],
    ["\u5F53\u524D\u6311\u6218", "Challenge"],
    ["\u53EF\u5C1D\u8BD5\u7684\u884C\u52A8", "Action"]
  ]),
  lens: spread("lens", "\u4E8B\u5B9E\u4E0E\u8054\u60F3", "Fact and Inference", "\u533A\u5206\u773C\u524D\u7EBF\u7D22\u3001\u81EA\u5DF1\u7684\u63A8\u6D4B\u4E0E\u6838\u5B9E\u65B9\u6CD5\u3002", [
    ["\u770B\u89C1\u4E86\u4EC0\u4E48", "Observation"],
    ["\u8054\u60F3\u5230\u4EC0\u4E48", "Inference"],
    ["\u600E\u6837\u6838\u5B9E", "Verification"]
  ]),
  mirror: spread("mirror", "\u955C\u4E2D\u4E24\u9762", "Two Perspectives", "\u540C\u4E00\u4EF6\u4E8B\uFF0C\u8BD5\u8BD5\u4E24\u79CD\u90FD\u8BF4\u5F97\u901A\u7684\u89E3\u91CA\u3002", [
    ["\u7B2C\u4E00\u53CD\u5E94", "First response"],
    ["\u53E6\u4E00\u79CD\u53EF\u80FD", "Alternative"]
  ]),
  boundary: spread("boundary", "\u6211\u7684\u8FB9\u754C", "Personal Boundaries", "\u7406\u6E05\u81EA\u5DF1\u7684\u8D23\u4EFB\u3001\u53EF\u534F\u5546\u5904\u4E0E\u4E0D\u5FC5\u4EE3\u52B3\u7684\u90E8\u5206\u3002", [
    ["\u6211\u7684\u9700\u8981", "Need"],
    ["\u6211\u7684\u8D23\u4EFB", "Mine"],
    ["\u4EA4\u8FD8\u7ED9\u5BF9\u65B9", "Theirs"],
    ["\u4E00\u53E5\u6C9F\u901A", "Conversation"]
  ]),
  week_review: spread("week_review", "\u4E00\u5468\u56DE\u671B", "Weekly Retrospective", "\u56DE\u770B\u4E00\u5468\uFF0C\u7528\u80FD\u6838\u5B9E\u7684\u53D8\u5316\u5B89\u6392\u4E0B\u4E00\u6B21\u5C1D\u8BD5\u3002", [
    ["\u672C\u5468\u7247\u6BB5", "Moment"],
    ["\u6D88\u8017", "Cost"],
    ["\u8865\u7ED9", "Support"],
    ["\u7559\u4E0B", "Keep"],
    ["\u4E0B\u6B21\u89C2\u5BDF", "Next check"]
  ]),
  creative: spread("creative", "\u521B\u610F\u5DE5\u574A", "Creative Workshop", "\u4E3A\u4E00\u4E2A\u60F3\u6CD5\u627E\u7D20\u6750\u3001\u8BD5\u4F5C\u54C1\uFF0C\u518D\u6536\u96C6\u53CD\u9988\u3002", [
    ["\u706B\u82B1", "Spark"],
    ["\u73B0\u6210\u6750\u6599", "Materials"],
    ["\u9650\u5236\u6761\u4EF6", "Constraint"],
    ["\u4E0D\u540C\u505A\u6CD5", "Variation"],
    ["\u5C0F\u6837", "Prototype"],
    ["\u53CD\u9988", "Feedback"]
  ]),
  horseshoe: spread("horseshoe", "\u9A6C\u8E44\u724C\u9635", "Horseshoe", "\u591A\u89D2\u5EA6\u6574\u7406\u4E00\u4E2A\u5177\u4F53\u95EE\u9898\u3002", [
    ["\u8FC7\u53BB", "Past"],
    ["\u73B0\u72B6", "Present"],
    ["\u5F85\u6838\u5B9E\u56E0\u7D20", "Unseen Factors"],
    ["\u5F53\u524D\u963B\u788D", "Obstacles"],
    ["\u5916\u90E8\u5F71\u54CD", "External Influences"],
    ["\u53EF\u5C1D\u8BD5\u7684\u884C\u52A8", "Action"],
    ["\u6761\u4EF6\u8D70\u5411", "Potential Outcome"]
  ]),
  celtic_cross: spread("celtic_cross", "\u51EF\u5C14\u7279\u5341\u5B57", "Celtic Cross", "\u6DF1\u5165\u62C6\u89E3\u4E00\u4E2A\u590D\u6742\u5904\u5883\u3002", [
    ["\u6838\u5FC3\u5904\u5883", "Situation"],
    ["\u6A2A\u4E98\u7684\u6311\u6218", "Crossing"],
    ["\u610F\u8BC6\u76EE\u6807", "Goal"],
    ["\u6DF1\u5C42\u57FA\u7840", "Foundation"],
    ["\u8FD1\u671F\u8FC7\u53BB", "Recent Past"],
    ["\u8FD1\u671F\u8D70\u5411", "Near Future"],
    ["\u81EA\u8EAB\u7ACB\u573A", "Self"],
    ["\u73AF\u5883\u5F71\u54CD", "Environment"],
    ["\u5E0C\u671B\u4E0E\u62C5\u5FE7", "Hopes and Fears"],
    ["\u6761\u4EF6\u7ED3\u679C", "Potential Outcome"]
  ]),
  year_ahead: spread("year_ahead", "\u5E74\u5EA6\u56DE\u987E\u4E0E\u5C55\u671B", "Year Ahead", "\u7528\u5341\u4E8C\u5F20\u724C\u56DE\u987E\u7ECF\u9A8C\uFF0C\u6574\u7406\u5E74\u5EA6\u4E3B\u9898\u3002", [
    ["\u4E0A\u5E74\u56DE\u987E", "Review"],
    ["\u5E26\u8D70\u7684\u7ECF\u9A8C", "Lessons"],
    ["\u4ECA\u5E74\u613F\u666F", "Aspirations"],
    ["\u5DF2\u6709\u52A9\u529B", "Resources"],
    ["\u53EF\u80FD\u969C\u788D", "Obstacles"],
    ["\u5173\u7CFB\u4E0E\u611F\u53D7", "Relationships"],
    ["\u5DE5\u4F5C\u4E0E\u8D44\u6E90", "Work and Resources"],
    ["\u751F\u6D3B\u7167\u6599", "Wellbeing"],
    ["\u4EF7\u503C\u4E0E\u6EE1\u8DB3", "Fulfilment"],
    ["\u5E74\u5EA6\u7126\u70B9", "Focus"],
    ["\u7EC3\u4E60\u4E3B\u9898", "Practice"],
    ["\u6574\u4F53\u65B9\u5411", "Direction"]
  ])
};
var SPREAD_IDS = Object.keys(SPREADS);
var SPREAD_DESCRIPTION = SPREAD_IDS.map((id) => `${id}: ${SPREADS[id].description}`).join("; ");
var SPREAD_LAYOUTS = {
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
  year_ahead: Array.from({ length: 12 }, (_, i) => [i % 4 * 2, Math.floor(i / 4)])
};

// src/spread-recommendation.ts
var rules = [
  [/二选一|选.{1,14}还是|还是.{1,18}(?:更好|合适)|两个.{0,5}(?:之间|方案|选项|机会)|两种(?:方案|选择|路径)|A.{0,12}(?:还是|或|和).{0,8}B|(?:留在|留下|搬|去|接受|继续|放弃|辞职|换|做|买).{0,28}还是(?:要不要|要|接受|去|留|换|辞|搬|做|买|继续|放弃)/iu, { spread: "choice", reason: "\u53EF\u4EE5\u628A\u4E24\u4E2A\u9009\u9879\u653E\u5728\u4E00\u8D77\u6BD4\u8F83\u3002" }],
  [/事实与联想|区分.{0,5}(?:事实|猜测)|(?:是不是我|我是不是|是我|会不会是我|我会不会)想多了|是不是我想多(?!做|看|学|听|写|试)|事实(?:和|与|、)(?:猜测|推测|联想).{0,5}(?:区分|分开)|验证.{0,6}(?:猜想|猜测)/u, { spread: "lens", reason: "\u533A\u5206\u773C\u524D\u7EBF\u7D22\u3001\u81EA\u5DF1\u7684\u63A8\u6D4B\u4E0E\u6838\u5B9E\u65B9\u6CD5\u3002" }],
  [/镜中两面|另一种解释|换个角度|换个视角/u, { spread: "mirror", reason: "\u540C\u4E00\u4EF6\u4E8B\uFF0C\u8BD5\u8BD5\u4E24\u79CD\u90FD\u8BF4\u5F97\u901A\u7684\u89E3\u91CA\u3002" }],
  [/我的边界|划清界限|边界感|怎么拒绝|不(?:太|怎么)?敢拒绝|讨好别人/u, { spread: "boundary", reason: "\u7406\u6E05\u81EA\u5DF1\u7684\u8D23\u4EFB\u3001\u53EF\u534F\u5546\u5904\u4E0E\u4E0D\u5FC5\u4EE3\u52B3\u7684\u90E8\u5206\u3002" }],
  [/一周回望|这周|周复盘|周回顾|一周.{0,6}(复盘|回顾|总结)/u, { spread: "week_review", reason: "\u56DE\u770B\u4E00\u5468\uFF0C\u7528\u80FD\u6838\u5B9E\u7684\u53D8\u5316\u5B89\u6392\u4E0B\u4E00\u6B21\u5C1D\u8BD5\u3002" }],
  [/创意工坊|创作灵感|灵感枯竭|(?:没(?:有)?|缺乏|找不到)灵感|做个小样|创作方向|创作瓶颈/u, { spread: "creative", reason: "\u4E3A\u4E00\u4E2A\u60F3\u6CD5\u627E\u7D20\u6750\u3001\u8BD5\u4F5C\u54C1\uFF0C\u518D\u6536\u96C6\u53CD\u9988\u3002" }],
  [/年度|未来一年|接下来一年|明年|今年(?:规划|计划|目标|展望)|年终/u, { spread: "year_ahead", reason: "\u53EF\u4EE5\u5206\u4E3B\u9898\u56DE\u987E\u8FC7\u53BB\uFF0C\u5E76\u68B3\u7406\u5E74\u5EA6\u65B9\u5411\u3002" }],
  [/身体.{0,18}(?:心理|情绪|内在)|身心灵|身心状态|(?:很累|疲惫|没力气).{0,18}(?:烦躁|焦虑|情绪|低落)/u, { spread: "mind_body_spirit", reason: "\u9002\u5408\u5206\u522B\u89C2\u5BDF\u8EAB\u4F53\u3001\u60C5\u7EEA\u548C\u5185\u5728\u9700\u6C42\u3002" }],
  [/来龙去脉|过去.{0,12}现在|之前.{0,12}现在|怎么走到|怎么演变|为什么.{0,10}走到这一步/u, { spread: "timeline", reason: "\u9002\u5408\u628A\u8FC7\u5F80\u3001\u73B0\u72B6\u548C\u6761\u4EF6\u8D70\u5411\u8FDE\u8D77\u6765\u770B\u3002" }],
  [/复杂|多方面|整体局势|盘根错节|全面梳理/u, { spread: "celtic_cross", reason: "\u9002\u5408\u62C6\u5F00\u590D\u6742\u5904\u5883\u91CC\u7684\u76EE\u6807\u3001\u6311\u6218\u548C\u73AF\u5883\u3002" }],
  [/多个因素|影响因素|多角度|有什么没看到/u, { spread: "horseshoe", reason: "\u9002\u5408\u4ECE\u591A\u4E2A\u4F4D\u7F6E\u770B\u540C\u4E00\u4E2A\u5177\u4F53\u95EE\u9898\u3002" }],
  [/从哪.{0,3}着手|卡住|瓶颈|如何借力|调动资源|手边.{0,6}资源|助力|障碍/u, { spread: "resources_action", reason: "\u9002\u5408\u5148\u8FA8\u8BA4\u5361\u70B9\u548C\u624B\u8FB9\u80FD\u7528\u7684\u8D44\u6E90\u3002" }],
  [/关系|相处|恋爱|伴侣|暧昧|分手|复合|争吵|吵架|冷战|友情|朋友(?:最近|之间|总)|聊不下去|不联系|对方.{0,12}(?:怎么想|什么想法|怎么说)|沟通/u, { spread: "relationship", reason: "\u9002\u5408\u68B3\u7406\u53EF\u89C2\u5BDF\u7684\u4E92\u52A8\u548C\u81EA\u5DF1\u80FD\u8C03\u6574\u7684\u5730\u65B9\u3002" }],
  [/工作|职场|求职|跳槽|事业|学业|学习|考试|面试|项目|职业|offer/iu, { spread: "career", reason: "\u9002\u5408\u770B\u770B\u73B0\u6709\u57FA\u7840\u3001\u963B\u788D\u548C\u53EF\u4EE5\u501F\u529B\u7684\u8D44\u6E90\u3002" }],
  [/今天.{0,15}(?:关注|注意|留意|感受)|(?:今日|每日)塔罗|每日一抽|此刻的感受|抽一张/u, { spread: "daily", reason: "\u9002\u5408\u7528\u4E00\u5F20\u724C\u7559\u610F\u5F53\u4E0B\u7684\u611F\u53D7\u3002" }],
  [/下一步|怎么办|怎么做|整理一下|接下来.{0,9}(?:做什么|行动)|能尝试什么/u, { spread: "situation_action", reason: "\u53EF\u4EE5\u5148\u68B3\u7406\u73B0\u72B6\uFF0C\u518D\u60F3\u60F3\u81EA\u5DF1\u80FD\u5C1D\u8BD5\u4EC0\u4E48\u3002" }]
];
function recommendSpread(question) {
  return rules.find(([pattern]) => pattern.test(question.trim()))?.[1];
}

// src/table.ts
var ACCENTS = {
  auto: "\u968F\u4E3B\u9898",
  honey: "\u7425\u73C0\u91D1",
  jade: "\u8584\u8377\u9752",
  rose: "\u8537\u8587\u7C89",
  mist: "\u96FE\u84DD",
  lilac: "\u85E4\u7D2B"
};
var MOTIONS = { system: "\u968F\u7CFB\u7EDF", calm: "\u51CF\u5F31", full: "\u5B8C\u6574" };
var PREFERENCES = {
  accent: "auto",
  motion: "system",
  sounds: false,
  invitation: false,
  inviteTime: "09:00"
};

// src/webui/ui.ts
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}
var paths = {
  learn: "M1.5 8.5 12 3l10.5 5.5L12 14 1.5 8.5ZM5 11v5.5Q12 22 19 16.5V11M22 9v7",
  voice: "M3 9v6M7 5v14M12 2v20M17 6v12M21 10v4",
  stop: "M5 5h14v14H5z",
  zoom: "M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M15 15l6 6M7 10h6M10 7v6",
  turn: "M3 11a9 9 0 1 1 3 7M3 5v6h6",
  stack: "M8 3h13v17H8zM4 6l-2 12 3 1M11 12h7m-3.5-4v8",
  note: "M4 3h15v18H4zM8 3v18M12 8h4m-4 4h4",
  mark: "M12 1l2 8 8 3-8 2-2 9-2-9-8-2 8-3z M4 2v5M1.5 4.5h5 M19 17v5m-2.5-2.5h5",
  calendar: "M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18M7 14h1m3.5 0h1m3.5 0h1M7 17h1m3.5 0h1",
  palette: "M12 3a9 9 0 1 0 0 18c2 0 2.5-2 1.5-3.5C12 15 14 14 16 14h1c3 0 4-2 4-4 0-4-4-7-9-7z M7 10h.1m3.4-3.2h.2m4.5.6h.2m2.2 3h.2M6 14h.2",
  book: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14M5 9h4M5 12h3",
  settings: "M4 6h4m4 0h8M4 12h10m4 0h2M4 18h3m4 0h9M8 6a2 2 0 1 1 4 0a2 2 0 1 1-4 0M14 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0M7 18a2 2 0 1 1 4 0a2 2 0 1 1-4 0",
  close: "M5 5l14 14 M19 5L5 19",
  chevron: "M6 9l6 6 6-6",
  shuffle: "M3 6h2q3 0 7 6t7 6h2m-4-4 4 4-4 4M3 18h2q2 0 4.5-3M14 9q3-3 5-3h2m-4-4 4 4-4 4",
  cut: "M12 3l10 5-10 5L2 8z M2 12l10 5 10-5M2 16l10 5 10-5",
  fan: "M9 3h6v16H9zM7 6L3 7l4 13m10-14 4 1-4 13",
  write: "M15 5l4 4M4 20l1-5L17 3a2 2 0 0 1 3 3L8 19zM12 20h9",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  share: "M12 15V2M7 7l5-5 5 5M5 11H3v10h18V11h-2",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  back: "M10 5l-7 7 7 7M3 12h17",
  moon: "M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Zm-3-11v6m-3-3h6",
  check: "M4 12l5 5L20 6",
  info: "M12 11v6m0-10h.1M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0",
  heart: "M12 20S2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-10 12-10 12Z",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  copy: "M8 8h12v13H8zM4 16V3h12v2",
  touch: "M9 12V4a1.7 1.7 0 1 1 3.4 0v7-3a1.6 1.6 0 0 1 3.2 0v3-2a1.6 1.6 0 0 1 3.2 0v3a1.5 1.5 0 0 1 3 0v3c0 3-2 5-4 7h-7l-7-8c-1-2 1-3 2-2l3 2z"
};
function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    stroke: "currentColor",
    fill: "none",
    "stroke-width": "1.7",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  }))
    svg.setAttribute(k, v);
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", paths[name]);
  svg.append(path);
  return svg;
}
function button(text, cls = "", image, onClick) {
  const b = el("button", "dt-btn " + cls);
  b.type = "button";
  label(b, text, image);
  if (onClick) b.addEventListener("click", onClick);
  return b;
}
function label(b, text, image) {
  b.replaceChildren();
  if (image) b.append(icon(image));
  b.append(el("span", null, text));
  b.setAttribute("aria-label", text);
  if (b.classList.contains("dt-icon") || b.classList.contains("dt-nav")) b.title = text;
}
function toggle(label2, checked, change) {
  const b = button(label2, "dt-toggle");
  b.setAttribute("role", "switch");
  b.setAttribute("aria-checked", String(checked));
  b.append(el("i"));
  b.onclick = () => change(b.getAttribute("aria-checked") !== "true");
  return b;
}
function cardLabel(card) {
  return card.nameZh + " \xB7 " + (card.orientation === "reversed" ? "\u9006\u4F4D" : "\u6B63\u4F4D");
}
function face(id, orientation = "upright") {
  const img = el("img", "dt-face");
  img.dataset.cardId = id;
  img.dataset.orientation = orientation;
  img.alt = "";
  img.draggable = false;
  return img;
}
var Modal = class {
  shade = el("div", "dt-shade");
  panel = el("section", "dt-panel");
  views = [];
  main;
  previous = null;
  constructor(root, main, signal) {
    this.main = main;
    this.shade.hidden = true;
    this.panel.tabIndex = -1;
    this.panel.setAttribute("role", "dialog");
    this.panel.setAttribute("aria-modal", "true");
    this.shade.append(this.panel);
    root.append(this.shade);
    this.shade.onclick = (e) => {
      if (e.target === this.shade) this.close();
    };
    root.ownerDocument.addEventListener(
      "keydown",
      (e) => {
        if (this.shade.hidden || !this.shade.isConnected) return;
        if (e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          this.back();
          return;
        }
        if (e.key !== "Tab") return;
        const items = Array.from(
          this.panel.querySelectorAll('input,button,select,textarea,[tabindex="0"]')
        ).filter((n) => n.offsetWidth > 0 && !n.matches(":disabled"));
        const first = items[0], last = items.at(-1);
        if (e.shiftKey && (e.target === first || e.target === this.panel)) {
          e.preventDefault();
          last?.focus();
        }
        if (!e.shiftKey && e.target === last) {
          e.preventDefault();
          first?.focus();
        }
      },
      { signal }
    );
  }
  get open() {
    return !this.shade.hidden;
  }
  show(title2, node, size = "normal", close) {
    const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!this.views.length) this.previous = focus;
    else this.views.at(-1)?.node.dispatchEvent(new Event("tarot-pause"));
    this.views.push({ title: title2, node, close, size, focus });
    this.main.inert = true;
    this.shade.hidden = false;
    this.render();
  }
  render() {
    const v = this.views.at(-1);
    const head = el("header", "dt-panel-head");
    if (this.views.length > 1) head.append(button("\u8FD4\u56DE", "dt-icon", "back", () => this.back()));
    head.append(
      el("h3", null, v.title),
      button("\u5173\u95ED\u9762\u677F", "dt-icon", "close", () => this.close())
    );
    this.panel.dataset.size = v.size;
    this.panel.setAttribute("aria-label", v.title);
    this.panel.replaceChildren(head, v.node);
    this.panel.focus({ preventScroll: true });
    v.node.dispatchEvent(new Event("tarot-resume"));
  }
  back() {
    if (this.views.length < 2) {
      this.close();
      return;
    }
    const old = this.views.pop();
    old.close?.();
    this.render();
    old.focus?.focus({ preventScroll: true });
  }
  close() {
    while (this.views.length) this.views.pop().close?.();
    this.panel.replaceChildren();
    this.shade.hidden = true;
    this.main.inert = false;
    this.previous?.focus({ preventScroll: true });
  }
};
function makeSound(signal, enabled) {
  const clips = /* @__PURE__ */ new Map();
  let ac;
  let lastMotion = -Infinity;
  let lastCue = -Infinity;
  function makeClip(ctx, kind) {
    const rate = 24e3;
    const [ms, brightness, peak] = kind === "slide" ? [112, 0.36, 8e-3] : kind === "drop" ? [84, 0.19, 0.014] : [128, 0.44, 0.016];
    const buffer = ctx.createBuffer(1, rate * ms / 1e3, rate);
    const data = buffer.getChannelData(0);
    const stroke = (t) => t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t) ** 2;
    let seed = ms;
    let edge = 0, paper = 0, low = 0, max = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      seed = Math.imul(seed, 1664525) + 1013904223 | 0;
      edge += brightness * (seed / 2147483648 - edge);
      paper += brightness * (edge - paper);
      low += 0.09 * (paper - low);
      const rub = stroke(t / 0.64) + 0.44 * stroke((t - 0.35) / 0.65);
      const touch = stroke((t - (kind === "turn" ? 0.58 : 0.035)) / 0.22);
      data[i] = (paper - low) * (rub + 0.72 * touch) + low * touch * (kind === "drop" ? 2 : 0.6);
      max = Math.max(max, Math.abs(data[i]));
    }
    for (let i = 0; i < data.length; i++) data[i] *= peak / max;
    clips.set(kind, buffer);
    return buffer;
  }
  signal.addEventListener(
    "abort",
    () => {
      clips.clear();
      void ac?.close().catch(() => {
      });
    },
    { once: true }
  );
  return (kind) => {
    if (signal.aborted || !enabled()) return;
    const now = performance.now();
    if (kind === "slide") {
      const pause = now - lastMotion;
      lastMotion = now;
      if (pause < 300) return;
    }
    if (now - lastCue < 135) return;
    lastCue = now;
    try {
      ac ??= new AudioContext();
      const play = () => {
        if (!ac || signal.aborted || now !== lastCue || !enabled() || performance.now() - now > 120) return;
        const source = ac.createBufferSource();
        source.buffer = clips.get(kind) ?? makeClip(ac, kind);
        source.playbackRate.value = 0.93 + Math.random() * 0.14;
        source.connect(ac.destination);
        source.start();
      };
      if (ac.state !== "running")
        void ac.resume().then(play).catch(() => {
        });
      else play();
    } catch {
    }
  };
}

// src/webui/art.ts
var worlds = {
  "star-velvet": ["#161531", "#49396b", "#0f1026", "#393157", "#e8c785", "#211e3d", "#28204b"],
  "forest-ink": ["#092420", "#20554b", "#051916", "#184237", "#ebcd8e", "#102e28", "#153d35"],
  "indigo-tide": ["#0a1c38", "#305783", "#091429", "#203c68", "#9edcf5", "#142845", "#163762"],
  "ruby-night": ["#300f22", "#75304a", "#210c1e", "#501c35", "#ffcb94", "#43162c", "#581d34"],
  parchment: ["#eee1c4", "#fff5d9", "#c3ac7b", "#d3bc8c", "#8a5119", "#fbf0d6", "#632a1a"],
  aurora: ["#061931", "#20445a", "#07172c", "#266485", "#99edd8", "#0e2b42", "#112b4c"],
  celadon: ["#d5e6df", "#f7fbec", "#85a69e", "#a1beb1", "#17635b", "#edf7ee", "#205450"],
  blush: ["#f1dbe0", "#fff3eb", "#d399ac", "#dbb4c1", "#96355d", "#fff0ee", "#7b314e"]
};
var highlights = {
  honey: ["#ffcf7e", "#935414"],
  jade: ["#90e3c9", "#106654"],
  rose: ["#ffafbd", "#a33453"],
  mist: ["#accfff", "#2a5588"],
  lilac: ["#d5bafa", "#704597"]
};
function palette(theme, accent) {
  const [sky, glow, shadow, leaf, primary, surface, back] = worlds[theme] ?? worlds["star-velvet"];
  const light = theme === "parchment" || theme === "blush" || theme === "celadon";
  const custom = accent === "auto" ? null : highlights[accent];
  return {
    sky,
    glow,
    shadow,
    leaf,
    surface,
    back,
    light,
    accent: custom?.[Number(light)] ?? primary,
    foil: custom?.[0] ?? (light ? "#ffdc9c" : primary),
    ink: theme === "celadon" ? "#122f35" : light ? "#352128" : "#fff6e4",
    muted: theme === "celadon" ? "#3f605b" : light ? "#73585b" : "#d7d6c9"
  };
}
var TAU = Math.PI * 2;
function line(g, x, y, u, v) {
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(u, v);
  g.stroke();
}
function circle(g, x, y, r, fill = false) {
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  if (fill) g.fill();
  else g.stroke();
}
function diamond(g, x, y, w, h, fill = true) {
  g.beginPath();
  g.moveTo(x, y - h);
  g.lineTo(x + w, y);
  g.lineTo(x, y + h);
  g.lineTo(x - w, y);
  g.closePath();
  if (fill) g.fill();
  else g.stroke();
}
function star(g, x, y, r) {
  g.save();
  g.translate(x, y);
  g.beginPath();
  g.moveTo(0, -r);
  for (let i = 0; i < 4; i++) {
    g.quadraticCurveTo(0, 0, r, 0);
    g.rotate(TAU / 4);
  }
  g.fill();
  g.restore();
}
function moon(g, x, y, r) {
  g.beginPath();
  g.arc(x, y, r, -1.12, 1.12, true);
  g.arc(x + r * 0.69, y, r * 0.936, 1.847, -1.847);
  g.fill();
}
function random(seed) {
  return () => {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
function frame(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function sprig(g, scale) {
  g.save();
  g.scale(scale, scale);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(19, -26, 14, -67);
  g.stroke();
  for (let i = 0; i < 7; i++) {
    g.save();
    const t = i / 8;
    g.translate(38 * t - 24 * t * t, -52 * t - 15 * t * t);
    g.rotate((i % 2 ? -0.85 : 1.24) - t * 0.36);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-7, -6, 0, -17);
    g.quadraticCurveTo(5, -8, 0, 0);
    if (i % 3) g.stroke();
    else g.fill();
    g.restore();
  }
  circle(g, 14, -68, 2.1, true);
  g.restore();
}
function makeBack(p, design) {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 816;
  const g = canvas.getContext("2d");
  g.scale(2, 2);
  g.translate(120, 204);
  g.fillStyle = p.back;
  g.strokeStyle = p.foil;
  g.lineJoin = "round";
  frame(g, -119, -203, 238, 406, 14);
  g.fill();
  g.clip();
  const shade = g.createLinearGradient(-120, -200, 90, 200);
  shade.addColorStop(0, "#ffffff14");
  shade.addColorStop(0.4, "#00000013");
  shade.addColorStop(1, "#00000040");
  g.fillStyle = shade;
  g.fill();
  const gold = g.createLinearGradient(-120, -182, 115, 192);
  gold.addColorStop(0, p.foil);
  gold.addColorStop(0.22, "#fff4d0");
  gold.addColorStop(0.45, p.foil);
  gold.addColorStop(0.8, p.foil);
  gold.addColorStop(1, "#fff3cd");
  g.fillStyle = g.strokeStyle = gold;
  const rng = random(34);
  g.save();
  g.lineWidth = 0.65;
  g.globalAlpha = 0.22;
  if (design === "gold-lattice" || design === "star-stripe") {
    for (let i = -550; i < 550; i += design === "gold-lattice" ? 32 : 13) {
      line(g, i - 137, -205, i + 136, 205);
      if (design === "gold-lattice") line(g, i + 137, -205, i - 136, 205);
    }
    if (design === "gold-lattice")
      for (let j = -8; j <= 8; j++)
        for (let i = -4; i <= 4; i++) diamond(g, i * 32 + j % 2 * 16, j * 24, 1.5, 2.5);
  }
  for (let i = 0; i < 145; i++) {
    const x = rng() * 208 - 104, y = rng() * 372 - 186;
    g.globalAlpha = 0.15 + rng() * 0.65;
    circle(g, x, y, 0.48 + rng() * 0.8, true);
  }
  g.restore();
  g.lineWidth = 3.4;
  frame(g, -118, -202, 236, 404, 13);
  g.stroke();
  g.lineWidth = 1.55;
  frame(g, -110, -194, 220, 388, 9);
  g.stroke();
  g.lineWidth = 0.85;
  frame(g, -105, -189, 210, 378, 7);
  g.stroke();
  for (const dir of [1, -1]) {
    g.save();
    g.rotate(dir === 1 ? 0 : Math.PI);
    for (const x of [-1, 1]) {
      g.save();
      g.scale(x, 1);
      g.beginPath();
      g.moveTo(105, -113);
      g.bezierCurveTo(102, -146, 74, -157, 49, -161);
      g.bezierCurveTo(26, -166, 24, -184, 0, -189);
      g.stroke();
      g.beginPath();
      g.arc(105, -189, 45, Math.PI / 2, Math.PI);
      g.stroke();
      g.beginPath();
      g.arc(105, -189, 36, Math.PI / 2, Math.PI);
      g.stroke();
      star(g, 90, -174, 9);
      circle(g, 88, -122, 3);
      diamond(g, 89, -103, 3, 10);
      if (design === "botanical" || design === "gold-lattice") {
        g.save();
        g.translate(18, -83);
        g.rotate(0.53);
        sprig(g, 1.12);
        g.restore();
      } else {
        line(g, 0, -86, 59, -140);
        line(g, 0, -104, 88, -65);
        star(g, 53, -116, 7);
        circle(g, 53, -116, 12);
        circle(g, 78, -88, 2, true);
      }
      g.restore();
    }
    g.lineWidth = 1.2;
    if (design === "moon-orbit") {
      circle(g, 0, -141, 19);
      moon(g, 0, -141, 14);
      star(g, 5, -138, 3);
    } else {
      diamond(g, 0, -144, 13, 27, false);
      diamond(g, 0, -144, 5, 14);
    }
    star(g, 0, -110, 6);
    line(g, 0, -105, 0, -81);
    for (const sign of [-1, 1]) {
      g.save();
      g.scale(sign, 1);
      if (design === "botanical") {
        g.translate(83, -20);
        g.rotate(-0.2);
        sprig(g, 1.3);
      } else {
        star(g, 93, 0, 8);
        circle(g, 93, 0, 10);
        diamond(g, 96, -54, 2, 12);
      }
      g.restore();
    }
    g.restore();
  }
  g.fillStyle = p.back;
  circle(g, 0, 0, 78, true);
  g.fillStyle = gold;
  g.lineWidth = 1.5;
  circle(g, 0, 0, 78);
  circle(g, 0, 0, 74);
  g.lineWidth = 0.9;
  for (let i = 0; i < 72; i++) {
    g.rotate(TAU / 72);
    if (i % 6 === 0) {
      diamond(g, 0, -65, 2.2, 6);
      circle(g, 0, -53, 1.65, true);
    } else if (i % 2 === 0) line(g, 0, -70, 0, -56);
    else line(g, 0, -68, 0, -62);
  }
  circle(g, 0, 0, 48);
  if (design === "silk-moth") {
    g.save();
    for (const direction of [1, -1]) {
      g.save();
      g.scale(direction, 1);
      g.lineWidth = 1.45;
      g.beginPath();
      g.moveTo(1, -3);
      g.bezierCurveTo(12, -24, 25, -28, 40, -27);
      g.bezierCurveTo(38, -8, 31, 4, 18, 4);
      g.bezierCurveTo(35, 5, 31, 16, 20, 31);
      g.quadraticCurveTo(13, 38, 3, 9);
      g.closePath();
      g.stroke();
      for (let y = 0; y < 5; y++) {
        g.beginPath();
        g.lineWidth = 0.85;
        g.moveTo(3, 0);
        g.quadraticCurveTo(9 + y * 2, -12 + y * 2.4, 36 - y * 3, -23 + y * 5.8);
        g.stroke();
        g.beginPath();
        g.moveTo(3, 1);
        g.quadraticCurveTo(12, 2, 14 + y * 2.1, 27 - y * 3.8);
        g.stroke();
      }
      g.fillStyle = p.back;
      circle(g, 24, -12, 6, true);
      g.fillStyle = gold;
      circle(g, 24, -12, 6);
      star(g, 24, -12, 5);
      g.fillStyle = p.back;
      circle(g, 18, 16, 4, true);
      g.fillStyle = gold;
      circle(g, 18, 16, 4);
      circle(g, 18, 16, 2, true);
      g.beginPath();
      g.moveTo(0, -8);
      g.quadraticCurveTo(2, -17, 8, -20);
      g.stroke();
      circle(g, 8, -20, 1.45, true);
      g.restore();
    }
    diamond(g, 0, 1, 3, 18);
    star(g, 0, -30, 9);
    star(g, 0, 29, 5);
    g.restore();
  } else if (design === "sun-dawn") {
    circle(g, 0, 0, 23);
    circle(g, 0, 0, 19, true);
    for (let i = 0; i < 24; i++) {
      g.rotate(TAU / 24);
      diamond(g, 0, 33, 1.7, i % 2 ? 6 : 11);
    }
  } else if (design === "star-stripe") {
    star(g, 0, 0, 44);
    g.save();
    g.rotate(Math.PI / 4);
    star(g, 0, 0, 28);
    g.restore();
    g.fillStyle = p.back;
    diamond(g, 0, 0, 8, 13);
    g.fillStyle = gold;
    star(g, 0, 0, 7);
  } else if (design === "botanical") {
    for (let i = 0; i < 6; i++) {
      g.rotate(TAU / 6);
      g.beginPath();
      g.ellipse(0, -24, 8, 17, 0, 0, TAU);
      g.stroke();
      diamond(g, 0, -26, 4, 10);
    }
    circle(g, 0, 0, 10, true);
  } else if (design === "gold-lattice") {
    for (let i = 0; i < 8; i++) {
      g.rotate(TAU / 8);
      diamond(g, 0, 22, 6, i % 2 ? 20 : 14, i % 2 === 0);
    }
    g.fillStyle = p.back;
    circle(g, 0, 0, 13, true);
    g.fillStyle = gold;
    circle(g, 0, 0, 13);
    star(g, 0, 0, 10);
  } else {
    g.save();
    g.rotate(-0.32);
    moon(g, -2, 0, 33);
    star(g, 9, -4, 14);
    star(g, 21, 10, 5);
    g.restore();
  }
  return canvas;
}
function scaleCanvas(canvas, width, height, maxRatio = 2) {
  const dpr = Math.min(maxRatio, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}
function paintSky(canvas, p, theme) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const g = scaleCanvas(canvas, w, h, 1.6), rng = random(312);
  const grad = g.createRadialGradient(w * 0.5, h * 0.47, 10, w * 0.5, h * 0.45, Math.max(w * 0.64, h * 0.63));
  grad.addColorStop(0, p.glow);
  grad.addColorStop(0.74, p.sky);
  grad.addColorStop(1, p.shadow);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  g.fillStyle = g.strokeStyle = p.accent;
  for (let i = 0; i < w * h / 2800; i++) {
    const x = rng() * w, y = rng() * h;
    g.globalAlpha = (0.15 + rng() * 0.56) * (p.light ? 0.66 : 1);
    if (i % 14 === 0) star(g, x, y, 2 + rng() * 4);
    else circle(g, x, y, 0.35 + rng() * 0.85, true);
  }
  if (theme === "aurora") northernLights(g, w, h);
  if (theme === "celadon") mistHills(g, w, h);
  const r = Math.min(w * 0.345, h * 0.39);
  g.save();
  g.translate(w * 0.5, h * 0.482);
  g.lineWidth = 0.8;
  g.globalAlpha = 0.22;
  for (const size of [0.81, 0.95, 1, 1.025]) circle(g, 0, 0, r * size);
  for (let i = 0; i < 144; i++) {
    g.rotate(TAU / 144);
    line(g, 0, r * 0.95, 0, r * (i % 6 ? 0.968 : 1));
    if (i % 12 === 0) {
      diamond(g, 0, r * 0.81, 3, 6);
      star(g, 0, r * 1.025, 6);
    }
  }
  g.globalAlpha = 0.12;
  for (let i = 0; i < 6; i++) {
    g.rotate(TAU / 6);
    g.beginPath();
    g.ellipse(0, 0, r * 0.44, r * 0.95, 0, 0, TAU);
    g.stroke();
  }
  g.restore();
  if (theme !== "celadon" && theme !== "aurora" && theme !== "blush" && theme !== "parchment" && theme !== "ruby-night")
    for (const side of [1, -1]) {
      g.save();
      g.translate(side === 1 ? 0 : w, 0);
      g.scale(side, 1);
      g.lineWidth = 0.8;
      const points = side === 1 ? [
        [0.045, 0.41],
        [0.09, 0.36],
        [0.105, 0.26],
        [0.15, 0.3],
        [0.2, 0.235],
        [0.216, 0.29]
      ] : [
        [0.055, 0.25],
        [0.105, 0.32],
        [0.138, 0.31],
        [0.165, 0.395],
        [0.21, 0.37]
      ];
      for (let i = 0; i < points.length; i++) {
        const [x, y] = points[i];
        g.globalAlpha = 0.38;
        if (i) line(g, points[i - 1][0] * w, points[i - 1][1] * h, x * w, y * h);
        g.globalAlpha = 0.72;
        star(g, w * x, h * y, i % 2 ? 4 : 7);
        if (i % 2 === 0) circle(g, w * x, h * y, 8);
      }
      g.restore();
    }
  const tide = theme === "indigo-tide", pink = theme === "blush", ruby = theme === "ruby-night";
  const bottom = Math.max(0, h - 67);
  if (!ruby && theme !== "celadon")
    for (let layer = 0; layer < 4; layer++) {
      const top = [];
      const f1 = rng() * 10, f2 = rng() * 10;
      for (let x = 0; x <= w + 4; x += 3) {
        const edge = Math.pow(Math.abs(x * 2 / w - 1), 1.35);
        let height = h * (0.035 + 0.017 * (4 - layer) + edge * (0.12 + 0.07 * (3 - layer)));
        if (tide) height += (10 * Math.sin(x / 87 + f1) + 4 * Math.cos(x / 24 + f2)) * (0.25 + edge);
        else
          height += (19 * Math.sin(x / 95 + f1) + 9 * Math.cos(x / 32 + f2) + 3 * Math.sin(x / 10) + rng() * 4) * (0.28 + edge);
        top.push(h - height);
      }
      g.globalAlpha = 0.32 + layer * 0.16;
      g.fillStyle = layer < 2 ? p.leaf : p.shadow;
      g.strokeStyle = p.accent;
      g.beginPath();
      g.moveTo(0, h);
      top.forEach((y, i) => g.lineTo(i * 3, y));
      g.lineTo(w + 4, h);
      g.fill();
      g.globalAlpha = p.light ? 0.21 : 0.18;
      g.lineWidth = 0.8;
      g.stroke();
      if (tide) {
        for (let i = 1; i < 7; i++) {
          g.beginPath();
          top.forEach((y, j) => g.lineTo(j * 3, y + i * 4));
          g.globalAlpha = 0.14 - i * 0.015;
          g.stroke();
        }
      }
      if (theme === "forest-ink" || theme === "parchment" || theme === "aurora") {
        g.fillStyle = layer === 0 ? p.leaf : p.shadow;
        for (let k = 0; k < w / 7; k++) {
          const j = Math.floor(rng() * top.length), x = j * 3, y = top[j] + 3;
          const ht = (7 + rng() * 31) * (1 + layer * 0.5) * Math.pow(Math.abs(x * 2 / w - 1), 2);
          if (ht < 2) continue;
          g.globalAlpha = 0.38 + layer * 0.17;
          for (let part = 0; part < 4; part++) {
            const b = ht * (0.08 + part * 0.046);
            g.beginPath();
            g.moveTo(x, y - ht + ht * 0.175 * part);
            g.lineTo(x - b, y - ht * (0.56 - part * 0.2));
            g.lineTo(x + b, y - ht * (0.56 - part * 0.2));
            g.fill();
          }
        }
      }
    }
  for (const side of [1, -1]) {
    g.save();
    g.translate(side === 1 ? 0 : w, bottom);
    g.scale(side, 1);
    g.strokeStyle = g.fillStyle = p.accent;
    g.globalAlpha = 0.39;
    g.lineWidth = 0.95;
    for (let n = 0; n < 3; n++) {
      g.save();
      g.translate(n * 9, 17);
      g.rotate(0.06 + n * 0.45);
      sprig(g, Math.min(1.95, w / 545) * (1 - n * 0.13));
      g.restore();
    }
    if (pink) {
      g.globalAlpha = 0.6;
      for (let i = 0; i < 70; i++) {
        const x = rng() * w * 0.27, y = -rng() * h * 0.68;
        g.beginPath();
        g.ellipse(x, y, 2.2, 5, rng() * 4, 0, TAU);
        g.fill();
      }
    }
    g.restore();
    trim(g, p, theme, w, h, side === -1);
  }
}
function northernLights(g, w, h) {
  g.save();
  g.globalCompositeOperation = "screen";
  for (let band = 0; band < 3; band++) {
    const c = ["#58f9bc", "#60bff8", "#bf88ec"][band];
    const phase = band * 0.75;
    for (let x = 0; x < w + 2; x += 2) {
      const u = x / w;
      const edge = Math.abs(u - 0.5) * 2;
      const level = 0.22 + Math.sin(u * 6 + phase) * 0.1 + Math.cos(u * 9.8 - phase) * 0.047 + 0.045 * band;
      const height = (level + 0.09) * h;
      const shimmer = 0.75 + 0.17 * Math.sin(93 * u + phase) + 0.08 * Math.sin(224 * u + phase);
      g.globalAlpha = (0.035 + 0.42 * edge ** 1.4) * shimmer;
      const grad = g.createLinearGradient(x, -h * 0.07, x, height);
      grad.addColorStop(0, c + "00");
      grad.addColorStop(0.54, c + "42");
      grad.addColorStop(0.88, c);
      grad.addColorStop(1, c + "00");
      g.fillStyle = grad;
      g.fillRect(x, -h * 0.07, 2.04, height + h * 0.07);
    }
  }
  g.restore();
}
function mistHills(g, w, h) {
  g.save();
  const rng = random(1910);
  g.fillStyle = "#ce633e";
  g.globalAlpha = 0.78;
  circle(g, w * 0.154, h * 0.355, Math.min(w * 0.036, 42), true);
  for (let layer = 0; layer < 6; layer++) {
    g.beginPath();
    g.moveTo(-5, h);
    for (let x = -5; x <= w + 7; x += 3) {
      const u = x / w, z = layer * 0.866;
      const edge = Math.abs(2 * u - 1) ** 1.85;
      const ridge = 0.73 + 0.15 * Math.sin(12 * u + z) + 0.07 * Math.sin(35 * u - 8 * z) + 0.035 * Math.sin(67 * u + z) + rng() * 0.015;
      g.lineTo(x, h * (0.84 + 0.042 * layer - (0.19 + 0.56 * edge) * ridge * (1 - 0.087 * layer)));
    }
    g.lineTo(w + 5, h);
    const grad = g.createLinearGradient(0, h * (0.17 + layer * 0.114), 0, h * (0.74 + 0.06 * layer));
    grad.addColorStop(0, "#2f645d");
    grad.addColorStop(0.62, "#81b1a5");
    grad.addColorStop(1, "#ecf3e4");
    g.fillStyle = grad;
    g.globalAlpha = 0.39 + layer * 0.065;
    g.fill();
  }
  if (w > 505) {
    g.strokeStyle = "#193e3e";
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.translate(w * (0.75 + i * 0.032), h * (0.32 + 0.055 * Math.sin(i * 1.3)));
      const s = 0.65 + rng() * 0.75;
      g.scale(s, s);
      g.rotate((rng() - 0.5) * 0.7);
      g.lineWidth = 1.5;
      g.globalAlpha = 0.72;
      g.beginPath();
      g.moveTo(-9, -4);
      g.quadraticCurveTo(-3, -4, 0, 1);
      g.quadraticCurveTo(3, -4, 9, -5);
      g.stroke();
      g.restore();
    }
  }
  g.restore();
}
function trim(g, p, theme, w, h, mirror) {
  if (theme === "forest-ink") return;
  const rng = random(mirror ? 282 : 720);
  g.save();
  g.translate(mirror ? w : 0, 0);
  g.scale(mirror ? -1 : 1, 1);
  g.fillStyle = g.strokeStyle = p.accent;
  g.lineWidth = 1;
  if (theme === "aurora") {
    for (let i = 0; i < 22; i++) {
      g.save();
      const x = w * (0.02 + rng() * 0.19), y = h * (0.16 + rng() * 0.68), size = 2 + rng() ** 5 * 14;
      g.translate(x, y);
      g.rotate(rng() * 2);
      g.lineWidth = 0.8;
      g.globalAlpha = 0.35 + rng() * 0.45;
      for (let k = 0; k < 6; k++) {
        g.rotate(TAU / 6);
        line(g, 0, 0, 0, size);
        if (size > 6) for (const sign of [1, -1]) line(g, 0, size * 0.55, size * 0.24 * sign, size * 0.82);
      }
      g.restore();
    }
  } else if (theme === "parchment") {
    g.globalAlpha = 0.45;
    for (const off of [10, 15]) {
      line(g, off, 55, off, h - 55);
      g.beginPath();
      g.arc(off + 30, 55, 30, Math.PI, Math.PI * 1.5);
      g.stroke();
      g.beginPath();
      g.arc(off + 30, h - 55, 30, Math.PI * 0.5, Math.PI);
      g.stroke();
    }
    for (const y of [h * 0.24, h * 0.5, h * 0.76]) {
      g.fillStyle = p.sky;
      diamond(g, 12.5, y, 10, 24);
      g.fillStyle = p.accent;
      diamond(g, 12.5, y, 8, 20, false);
      diamond(g, 12.5, y, 4, 12);
    }
    if (w > 630) {
      g.translate(w * 0.115, h * 0.31);
      g.globalAlpha = 0.35;
      const r = Math.min(w * 0.07, 68);
      circle(g, 0, 0, r);
      circle(g, 0, 0, r * 0.94);
      circle(g, 0, 0, r * 0.72);
      for (let i = 0; i < 32; i++) {
        g.rotate(TAU / 32);
        if (i % 4 === 0) {
          diamond(g, 0, -r * 0.43, r * 0.077, r * (i % 8 ? 0.24 : 0.51), i % 8 === 0);
        } else line(g, 0, -r * 0.81, 0, -r * 0.93);
      }
    }
  } else if (theme === "blush") {
    const reach = Math.min(w * 0.225, 300);
    g.translate(0, h * (mirror ? 0.32 : 0.24));
    g.rotate(mirror ? -0.24 : 0.24);
    g.lineCap = "round";
    g.globalAlpha = 0.62;
    g.strokeStyle = p.back;
    for (let i = 0; i < 6; i++) {
      const x = reach * i / 7, y = 22 * Math.sin(i / 1.4);
      const dx = reach * (0.15 + rng() * 0.2), dy = (i % 2 ? -1 : 1) * (32 + rng() * 38);
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + dx * 0.32, y + dy * 0.1, x + dx, y + dy);
      g.stroke();
      for (let j = 1; j < 5; j++) {
        g.save();
        g.translate(x + dx * j / 4 + rng() * 7, y + dy * Math.pow(j / 4, 1.65));
        g.rotate(rng() * TAU);
        const radius = 4 + rng() * 6;
        g.fillStyle = j % 2 ? "#f4a1b9" : "#fff7f2";
        g.strokeStyle = "#a2416299";
        g.lineWidth = 0.7;
        g.globalAlpha = 0.87;
        for (let k = 0; k < 5; k++) {
          g.rotate(TAU / 5);
          g.beginPath();
          g.ellipse(0, -radius * 0.64, radius * 0.44, radius * 0.74, 0, 0, TAU);
          g.fill();
          g.stroke();
        }
        g.fillStyle = p.accent;
        circle(g, 0, 0, radius * 0.31, true);
        g.restore();
      }
    }
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(reach * 0.32, 32, reach * 0.48, 33, reach * 0.82, -16);
    g.stroke();
  } else if (theme === "ruby-night") {
    const n = Math.min(w * 0.14, 195);
    for (let i = 0; i < 10; i++) {
      const fraction = 1 - i / 10, edge = n * fraction;
      const velvet = g.createLinearGradient(0, 0, edge, 0);
      velvet.addColorStop(0, p.sky);
      velvet.addColorStop(0.63, p.back);
      velvet.addColorStop(1, p.glow);
      g.globalAlpha = 0.63;
      g.fillStyle = velvet;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(edge * 1.36, 0);
      g.bezierCurveTo(edge * 1.19, h * 0.28, edge * 0.81, h * 0.44, edge * 0.3, h * 0.51);
      g.quadraticCurveTo(edge * 0.92, h * 0.73, edge * 1.12, h);
      g.lineTo(0, h);
      g.fill();
      g.globalAlpha = i === 0 ? 0.56 : 0.14;
      g.stroke();
    }
    g.fillStyle = p.accent;
    g.globalAlpha = 0.68;
    for (let i = 0; i < 3; i++) line(g, 0, h * 0.49 + i * 3, n * 0.36, h * 0.51 + i * 3);
    circle(g, n * 0.34, h * 0.514, 6);
    line(g, n * 0.34, h * 0.514, n * 0.34, h * 0.6);
    diamond(g, n * 0.34, h * 0.61, 4, 13);
  } else if (theme === "indigo-tide") {
    g.globalAlpha = 0.38;
    const fade = g.createLinearGradient(0, 0, w * 0.38, 0);
    fade.addColorStop(0, p.accent);
    fade.addColorStop(0.55, p.accent);
    fade.addColorStop(1, p.accent + "00");
    g.strokeStyle = fade;
    const base = h * (mirror ? 0.69 : 0.76);
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      for (let x = 0; x < w * 0.38; x += 3) {
        const a = x / w;
        g.lineTo(x, base + i * 6 + Math.sin(a * 27 + i * 0.18) * 14 + a * h * 0.62);
      }
      g.stroke();
    }
  } else if (theme === "star-velvet") {
    for (let i = 0; i < 4; i++) {
      const x = w * (0.038 + i * 0.042), y = h * (0.145 + 0.1 * rng()) + i * 13;
      g.globalAlpha = 0.26;
      line(g, x, 0, x, y);
      g.globalAlpha = 0.62;
      diamond(g, x, y - 15, 2, 5);
      circle(g, x, y, 3);
      if (i === 2) {
        moon(g, x, y + 22, 14);
        star(g, x + 7, y + 20, 6);
      } else star(g, x, y + 11, 5 + i);
    }
  }
  g.restore();
}

// src/fan.ts
function ribbon(ids, width, height) {
  if (!ids.length || width <= 0 || height <= 0) return [];
  const w = Math.min(height * 0.374, width * 0.166, 126);
  const span = Math.min(width * 0.935 - w * 1.33, w * 0.69 * (ids.length - 1));
  const rise = Math.min(height * 0.127, span * 0.049);
  const bottom = height - w * 0.985;
  return ids.map((id, i) => {
    const t = ids.length === 1 ? 0 : i * 2 / (ids.length - 1) - 1;
    return {
      id,
      x: width / 2 + span / 2 * t,
      y: bottom - rise * (1 - t * t),
      a: Math.atan(4 * rise * t / Math.max(1, span)) * 180 / Math.PI,
      w
    };
  });
}
function underCard(c, x, y) {
  const u = x - c.x, v = y - c.y, a = c.a * Math.PI / 180;
  const cos = Math.cos(a), sin = Math.sin(a);
  return Math.abs(u * cos + v * sin) <= c.w * 0.5 && Math.abs(v * cos - u * sin) <= c.w * 0.85;
}
function ribbonHit(cards, x, y) {
  for (let i = cards.length - 1; i >= 0; i--) {
    if (underCard(cards[i], x, y)) return cards[i].id;
  }
  return -1;
}

// src/mixing.ts
function cut(cards, at) {
  return [...cards.slice(at), ...cards.slice(0, at)];
}
function collect(cards, fromRight) {
  return [...cards].sort((a, b) => (fromRight ? b.x - a.x : a.x - b.x) || b.y - a.y || a.id - b.id).map((card) => card.id);
}
function riffle(cards, random2 = Math.random) {
  let split = 0;
  for (let i = 0; i < cards.length; i++) if (random2() < 0.5) split++;
  const result = [];
  for (let a = 0, b = split; a < split || b < cards.length; ) {
    const remaining = split - a + cards.length - b;
    result.push(random2() * remaining < split - a ? cards[a++] : cards[b++]);
  }
  return result;
}

// src/webui/hand.ts
var clamp = (v, min, max) => Math.min(max, Math.max(min, v));
var keys = ["x", "y", "a", "w"];
var rad = Math.PI / 180;
var Hand = class {
  mode = "rest";
  order = [];
  cutAt = 1;
  mixes = 0;
  disabled = false;
  field = [];
  hidden = /* @__PURE__ */ new Set();
  g;
  width = 0;
  height = 0;
  frame = 0;
  last = 0;
  mixPressure = 0;
  reducedRaster = false;
  resolution = 1;
  hover = -1;
  drag;
  dragOrigin = { left: 0, top: 0 };
  ghostIds = [];
  settling = 0;
  textureSmall;
  fan = [];
  opening;
  pointer;
  goals = /* @__PURE__ */ new Map();
  layers = [];
  texture;
  right = false;
  weave = 0;
  canvas;
  cb;
  signal;
  constructor(canvas, signal, cb) {
    this.canvas = canvas;
    this.cb = cb;
    this.signal = signal;
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "group");
    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvas);
    signal.addEventListener(
      "abort",
      () => {
        resize.disconnect();
        cancelAnimationFrame(this.frame);
      },
      { once: true }
    );
    canvas.addEventListener("pointerdown", (event) => this.down(event), { signal });
    canvas.addEventListener("pointermove", (event) => this.move(event), { signal });
    canvas.addEventListener("pointerup", (event) => this.up(event), { signal });
    canvas.addEventListener("pointercancel", () => this.release(), { signal });
    canvas.addEventListener(
      "lostpointercapture",
      () => {
        if (this.pointer) this.release();
      },
      { signal }
    );
    canvas.addEventListener(
      "pointerleave",
      () => {
        if (!this.pointer && this.hover !== -1) this.focus(-1);
      },
      { signal }
    );
    canvas.addEventListener("keydown", (event) => this.key(event), { signal });
  }
  get available() {
    return this.order.filter((i) => !this.hidden.has(i));
  }
  get selected() {
    return this.hover;
  }
  skin(back) {
    const tex = document.createElement("canvas");
    tex.width = back.width + 100;
    tex.height = back.height + 100;
    const g = tex.getContext("2d");
    g.shadowColor = "#02030a99";
    g.shadowBlur = 29;
    g.shadowOffsetY = 12;
    g.drawImage(back, 50, 50);
    this.texture = tex;
    const small = document.createElement("canvas");
    small.width = 232;
    small.height = 366;
    const sg = small.getContext("2d");
    sg.imageSmoothingQuality = "high";
    sg.drawImage(tex, 0, 0, 232, 366);
    this.textureSmall = small;
    this.draw();
  }
  reset(n) {
    this.drag?.remove();
    this.drag = void 0;
    this.settling = 0;
    this.ghostIds = [];
    this.pointer = void 0;
    this.mode = "rest";
    this.mixes = 0;
    this.fan = [];
    this.opening = void 0;
    this.hover = -1;
    this.goals.clear();
    this.layers = [];
    this.width = 0;
    this.height = 0;
    this.hidden.clear();
    this.order = Array.from({ length: n }, (_, i) => i);
    this.field = this.order.map((id) => ({
      id,
      x: this.width * 0.5,
      y: this.height * 0.52,
      a: 0,
      w: 90,
      dx: 0,
      dy: 0,
      da: 0
    }));
    this.resize(true);
    this.snap();
  }
  resize(force = false) {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (w < 2 || h < 2 || !force && w === this.width && h === this.height) return;
    if (this.width && this.height && this.mode === "mix") {
      for (const c of this.field) {
        c.x *= w / this.width;
        c.y *= h / this.height;
        c.w = Math.min(w * 0.155, h * 0.245, 93);
      }
    }
    this.width = w;
    this.height = h;
    this.setRaster(this.mode === "mix" && this.reducedRaster);
    this.layout();
    this.cb.change();
  }
  setRaster(lean) {
    this.reducedRaster = lean;
    this.resolution = Math.min(window.devicePixelRatio || 1, lean ? 1.15 : 1.8);
    this.g = scaleCanvas(this.canvas, this.width, this.height, this.resolution);
    this.g.imageSmoothingQuality = lean ? "low" : "medium";
  }
  layout(refocus = false) {
    if (this.reducedRaster && this.mode !== "mix") this.setRaster(false);
    this.goals.clear();
    const w = this.width, h = this.height, cx = w * 0.5, cy = h * 0.49;
    if (!w || !h || !this.order.length) return;
    if (this.mode === "rest") {
      const width = Math.min(w * 0.285, h * 0.439, 179);
      const step = Math.min(width * 0.285, (w - width * 1.72) / 12);
      const top = this.order.slice(0, 13);
      this.layers = [];
      for (let j = 6; j >= 0; j--) {
        for (const sign of j ? [1, -1] : [1]) {
          const idx = top[!j ? 0 : 2 * j - (sign < 0 ? 1 : 0)];
          this.layers.push(idx);
          this.goals.set(idx, {
            x: cx + j * step * sign,
            y: cy + width * (64e-4 * j * j - 0.064),
            a: j * sign * 5.8,
            w: width * (1 - j * 0.023)
          });
        }
      }
    } else if (this.mode === "cut" || this.mode === "weave") {
      this.layers = [...this.order].reverse();
      const width = Math.min(w * 0.265, h * 0.46, 151);
      const d = Math.min(width * 0.96, w * 0.235);
      this.order.forEach((id, i) => {
        const left = i < this.cutAt;
        const offset = (left ? i : i - this.cutAt) * Math.min(0.7, h * 0.056 / this.order.length);
        const side = left ? -1 : 1;
        this.goals.set(id, {
          x: cx + side * d + offset * 0.42,
          y: cy + offset + (this.weave ? side * 10 : 0),
          a: side * (this.weave ? 9 : 3),
          w: width
        });
      });
    } else if (this.mode === "spread") {
      if (!refocus) this.fan = ribbon(this.available, w, h);
      this.layers = [];
      const selected = this.fan.findIndex((c) => c.id === this.hover);
      this.fan.forEach((c, i) => {
        const distance = i - selected;
        const lifted = distance === 0;
        const lift = selected < 0 ? 0 : lifted ? 0.43 : Math.max(0, 0.145 - Math.abs(distance) * 0.042);
        if (!lifted) this.layers.push(c.id);
        this.goals.set(c.id, {
          x: c.x,
          y: c.y - c.w * lift,
          a: c.a,
          w: c.w
        });
      });
      if (selected >= 0) this.layers.push(this.hover);
    }
    if (this.mode === "rest" && this.settling > 0) {
      for (const i of this.ghostIds)
        this.goals.set(i, { x: cx, y: cy, a: 0, w: Math.min(w * 0.18, h * 0.35, 134) });
    }
    if (this.cb.reduced()) this.snap();
    this.animate();
  }
  snap() {
    for (const [id, goal] of this.goals) Object.assign(this.field[id], goal);
    this.draw();
  }
  animate() {
    if (!this.frame && !this.signal.aborted && this.width)
      this.frame = requestAnimationFrame((t) => this.update(t));
  }
  update(t) {
    this.frame = 0;
    const gap = t - this.last;
    if (this.mode === "mix" && this.last && this.pointer && !this.reducedRaster && this.resolution > 1.2) {
      this.mixPressure = gap > 300 ? 0 : Math.max(0, this.mixPressure + (gap > 29 ? 3 : -0.25));
      if (this.mixPressure >= 5) this.setRaster(true);
    }
    const dt = clamp(gap / 16.6667, 0.35, 2.4);
    this.last = t;
    let moving = false;
    if (this.settling > 0) {
      this.settling = Math.max(0, this.settling - dt);
      if (!this.settling) this.ghostIds = [];
      moving = true;
    }
    if (this.mode === "spread" && this.opening !== void 0) {
      const progress = this.cb.reduced() ? 1 : clamp((t - this.opening) / 410, 0, 1);
      const start = this.fan[0];
      this.fan.forEach(({ id }, i) => {
        const goal = this.goals.get(id);
        const u = clamp((progress - i / this.fan.length * 0.31) / 0.69, 0, 1);
        const ease = 1 - (1 - u) ** 3;
        for (const key of keys) this.field[id][key] = start[key] + (goal[key] - start[key]) * ease;
      });
      if (progress === 1) this.opening = void 0;
      else moving = true;
    } else if (this.mode === "mix") {
      for (const card of this.field) {
        if (Math.abs(card.dx) + Math.abs(card.dy) + Math.abs(card.da) < 0.12) continue;
        card.x += card.dx * dt;
        card.y += card.dy * dt;
        card.a += card.da * dt;
        const edge = card.w * 0.94, ey = card.w * 0.98;
        if (card.x < edge || card.x > this.width - edge) card.dx *= -0.38;
        if (card.y < ey || card.y > this.height - ey) card.dy *= -0.38;
        card.x = clamp(card.x, edge, this.width - edge);
        card.y = clamp(card.y, ey, this.height - ey);
        const drag = Math.pow(0.866, dt);
        card.dx *= drag;
        card.dy *= drag;
        card.da *= drag;
        moving = true;
      }
    } else {
      const k = this.cb.reduced() ? 1 : 1 - Math.pow(this.mode === "spread" ? 0.73 : 0.795, dt);
      for (const [i, goal] of this.goals) {
        const c = this.field[i];
        for (const key of keys) {
          let delta = goal[key] - c[key];
          if (key === "a") delta -= Math.round(delta / 360) * 360;
          if (Math.abs(delta) > 0.15 && k < 1) {
            c[key] += delta * k;
            moving = true;
          } else c[key] = goal[key];
        }
      }
    }
    this.draw();
    if (moving) this.animate();
  }
  draw() {
    if (!this.texture || !this.g || !this.width) return;
    const g = this.g;
    g.clearRect(0, 0, this.width, this.height);
    if (this.mode === "mix") {
      const ratio = this.resolution;
      g.save();
      g.imageSmoothingQuality = "low";
      for (const id of this.layers) {
        const c = this.field[id];
        const theta = c.a * rad;
        const scale = c.w / 480 * ratio;
        const a = Math.cos(theta) * scale, b = Math.sin(theta) * scale;
        g.setTransform(a, b, -b, a, c.x * ratio, c.y * ratio);
        g.drawImage(this.textureSmall, -290, -458, 580, 916);
      }
      g.restore();
      return;
    }
    if (this.ghostIds.length && this.mode === "rest") {
      g.globalAlpha = Math.min(1, this.settling / 9);
      for (const id of this.ghostIds) {
        const c = this.field[id], d = c.w / 480;
        g.save();
        g.translate(c.x, c.y);
        g.rotate(c.a * rad);
        g.drawImage(this.textureSmall, -290 * d, -458 * d, 580 * d, 916 * d);
        g.restore();
      }
      g.globalAlpha = 1;
    }
    for (const i of this.layers) {
      const c = this.field[i];
      if (!c || this.drag && i === (this.pointer?.index ?? this.hover)) continue;
      const d = c.w / 480;
      g.save();
      g.translate(c.x, c.y);
      g.rotate(c.a * rad);
      g.drawImage(c.w < 122 ? this.textureSmall : this.texture, -290 * d, -458 * d, 580 * d, 916 * d);
      if (this.mode === "spread" && this.hover === i) {
        g.lineWidth = 2;
        g.strokeStyle = "#fff3be";
        g.shadowColor = "#ffda87";
        g.shadowBlur = 11;
        g.strokeRect(-238 * d, -405 * d, 476 * d, 810 * d);
      }
      g.restore();
    }
  }
  scatter(x, y) {
    this.mode = "mix";
    this.mixPressure = 0;
    this.last = 0;
    this.goals.clear();
    this.layers = [...this.order].reverse();
    const width = Math.min(this.width * 0.155, this.height * 0.245, 93);
    const small = this.cb.reduced();
    this.order.forEach((id, i) => {
      const c = this.field[id];
      c.w = width;
      const angle = i * 2.399963 + Math.atan2(y - this.height * 0.5, x - this.width * 0.5);
      const r = Math.sqrt((i + 0.5) / this.order.length);
      const tx = this.width * 0.5 + (this.width * 0.48 - width * 0.61) * Math.cos(angle) * r;
      const ty = this.height * 0.5 + (this.height * 0.47 - width * 0.65) * Math.sin(angle) * r;
      if (i >= 13) {
        c.x = this.width * 0.5;
        c.y = this.height * 0.5;
      }
      c.dx = small ? 0 : (tx - c.x) * 0.145;
      c.dy = small ? 0 : (ty - c.y) * 0.145;
      c.da = small ? 0 : Math.sin(angle) * 13;
      if (small) {
        c.x = tx;
        c.y = ty;
        c.a = Math.sin(angle) * 72;
      }
    });
    this.animate();
    this.cb.change();
  }
  sweep(x, y, dx, dy) {
    const length = Math.hypot(dx, dy);
    if (length < 0.2) return;
    const steps = Math.min(12, Math.ceil(length / 26));
    const reduced = this.cb.reduced();
    const lifted = [];
    let contact = false;
    for (let step = 1; step <= steps; step++) {
      const px = x - dx * (1 - step / steps), py = y - dy * (1 - step / steps);
      for (const c of this.field) {
        const rx = c.x - px, ry = c.y - py;
        const distance = Math.hypot(rx, ry);
        const strength = 1 - distance / (c.w * 1.49);
        if (strength <= 0) continue;
        contact = true;
        const force = (0.65 + 0.46 * Math.sin(c.id * 37)) * strength;
        const tx = clamp(dx / steps, -32, 32), ty = clamp(dy / steps, -32, 32);
        const spin = clamp((rx * ty - ry * tx) / (c.w * 5), -6, 6);
        c.x = clamp(c.x + tx * force, c.w * 0.94, this.width - c.w * 0.94);
        c.y = clamp(c.y + ty * force, c.w * 0.98, this.height - c.w * 0.98);
        c.a += spin * strength;
        if (!reduced) {
          c.dx = clamp(c.dx * 0.66 + tx * force * 0.36 + rx * strength * 0.17, -28, 28);
          c.dy = clamp(c.dy * 0.66 + ty * force * 0.36 + ry * strength * 0.17, -25, 25);
          c.da = clamp(c.da * 0.85 + spin * force, -12, 12);
        }
        if (distance < c.w * 0.51) lifted.push(c.id);
      }
    }
    if (lifted.length) {
      const pick = new Set(lifted);
      this.layers = [...this.layers.filter((i) => !pick.has(i)), ...pick];
    }
    this.right = dx < 0;
    if (contact) this.cb.sound("slide");
    this.animate();
  }
  gather() {
    if (this.mode === "mix") this.order = collect(this.field, this.right);
    if (!this.cb.reduced() && this.mode !== "rest") {
      this.ghostIds = this.order.slice(13);
      this.settling = 17;
    }
    this.mode = "rest";
    this.weave = 0;
    this.hover = -1;
    this.layout();
    this.cb.change();
  }
  cutStart() {
    if (this.mode === "mix") this.gather();
    this.mode = "cut";
    this.cutAt = Math.floor(this.order.length / 2);
    this.layout();
    this.cb.change();
  }
  setCut(point) {
    this.cutAt = clamp(Math.round(point), 1, this.order.length - 1);
    this.layout();
    this.cb.change();
  }
  cutFinish() {
    this.order = cut(this.order, this.cutAt);
    this.mixes++;
    this.cb.sound("drop");
    this.gather();
  }
  async auto() {
    if (this.mode === "mix") this.gather();
    this.mode = "weave";
    this.weave = 1;
    this.cutAt = this.order.length >> 1;
    this.layout();
    this.cb.change();
    this.cb.sound("slide");
    if (!this.cb.reduced()) await new Promise((resolve) => setTimeout(resolve, 270));
    if (this.signal.aborted) return;
    for (let i = 0; i < 5; i++) this.order = riffle(this.order);
    this.mixes++;
    this.cb.sound("drop");
    this.gather();
    if (!this.cb.reduced()) await new Promise((resolve) => setTimeout(resolve, 225));
  }
  spread() {
    const poses = this.order.map((old, id) => ({ ...this.field[old], id }));
    this.field = poses;
    this.order = poses.map((c) => c.id);
    this.ghostIds = [];
    this.settling = 0;
    this.mode = "spread";
    this.hover = -1;
    this.opening = this.cb.reduced() ? void 0 : performance.now();
    this.layout();
    this.cb.change();
  }
  stopLift() {
    this.drag?.remove();
    this.drag = void 0;
    if (this.mode === "spread") this.layout();
  }
  remove(id) {
    this.drag?.remove();
    this.drag = void 0;
    this.hidden.add(id);
    this.hover = -1;
    this.layout();
    this.cb.change();
  }
  hit(x, y) {
    if (this.mode === "spread") {
      const hit = ribbonHit(this.fan, x, y);
      const raised = this.field[this.hover];
      return hit < 0 && raised && underCard(raised, x, y) ? raised.id : hit;
    }
    for (let j = this.layers.length - 1; j >= 0; j--) {
      const c = this.field[this.layers[j]];
      if (underCard(c, x, y)) return c.id;
    }
    return -1;
  }
  focus(id) {
    if (this.hover === id) return;
    this.hover = id;
    this.layout(true);
    this.cb.highlight();
  }
  down(event) {
    if (this.disabled || this.pointer || !event.isPrimary || event.button !== 0) return;
    const b = this.canvas.getBoundingClientRect();
    const x = event.clientX - b.left, y = event.clientY - b.top;
    if (this.opening !== void 0) {
      this.opening = void 0;
      this.snap();
    }
    const index = this.hit(x, y);
    this.canvas.setPointerCapture(event.pointerId);
    this.pointer = { id: event.pointerId, x, y, originX: x, originY: y, index, moved: false };
    if (this.mode === "spread") this.focus(index);
  }
  move(event) {
    if (this.disabled || !event.isPrimary) return;
    const b = this.canvas.getBoundingClientRect(), x = event.clientX - b.left, y = event.clientY - b.top;
    const hand = this.pointer;
    if (!hand) {
      if (this.mode === "spread" && this.opening === void 0 && event.pointerType !== "touch")
        this.focus(this.hit(x, y));
      return;
    }
    if (hand.id !== event.pointerId) return;
    const dx = x - hand.x, dy = y - hand.y;
    if (!hand.moved && Math.hypot(x - hand.originX, y - hand.originY) > 5) {
      hand.moved = true;
      if (this.mode === "rest") this.scatter(hand.originX, hand.originY);
    }
    if (!hand.moved) return;
    if (this.mode === "mix") this.sweep(x, y, dx, dy);
    if (this.mode === "cut") this.setCut(x / this.width * this.order.length);
    if (this.mode === "spread") {
      if (!this.drag && (hand.index < 0 || y >= hand.originY - 9 || Math.abs(dy) < Math.abs(dx))) {
        if (hand.index < 0 || Math.abs(dx) > Math.abs(dy)) {
          const hit = this.hit(x, y);
          if (hit >= 0) {
            hand.index = hit;
            hand.originY = y;
            this.focus(hit);
          }
        }
        hand.x = x;
        hand.y = y;
        return;
      }
      const c = this.field[hand.index];
      this.goals.delete(hand.index);
      if (!this.drag) {
        const shell = this.canvas.closest(".daily-tarot");
        const bounds = shell.getBoundingClientRect();
        this.dragOrigin = { left: b.left - bounds.left, top: b.top - bounds.top };
        const lifted = this.drag = document.createElement("canvas");
        lifted.className = "dt-lifted";
        lifted.width = this.texture.width;
        lifted.height = this.texture.height;
        lifted.getContext("2d").drawImage(this.texture, 0, 0);
        Object.assign(lifted.style, { width: c.w * 580 / 480 + "px", height: c.w * 916 / 480 + "px" });
        shell.append(lifted);
      }
      c.x = clamp(c.x + dx, c.w / 2, this.width - c.w / 2);
      c.y = clamp(c.y + dy, -this.dragOrigin.top + c.w * 0.92, this.height - c.w * 0.85);
      c.a = clamp(c.a * 0.72 + dx * 0.28, -14, 14);
      this.drag.style.transform = "translate3d(" + (this.dragOrigin.left + c.x) + "px," + (this.dragOrigin.top + c.y) + "px,0) translate(-50%,-50%) rotate(" + c.a + "deg)";
      this.animate();
    }
    hand.x = x;
    hand.y = y;
  }
  release() {
    this.drag?.remove();
    this.drag = void 0;
    this.pointer = void 0;
    if (this.mode === "spread") {
      this.hover = -1;
      this.layout(true);
    }
    this.cb.change();
  }
  up(event) {
    const hand = this.pointer;
    if (!hand || hand.id !== event.pointerId) return;
    this.pointer = void 0;
    const lifted = this.drag;
    this.drag = void 0;
    if (this.disabled) {
      lifted?.remove();
      return;
    }
    if (this.mode === "rest" && !hand.moved && hand.index >= 0) {
      this.scatter(hand.x, hand.y);
      this.mixes++;
      this.cb.sound("slide");
    } else if (this.mode === "mix") {
      if (!hand.moved) this.sweep(hand.x, hand.y, 12, -7);
      this.mixes++;
    } else if (this.mode === "spread") {
      const endY = event.clientY - this.canvas.getBoundingClientRect().top;
      const pulled = lifted && hand.originY - endY >= 22;
      if (hand.index >= 0 && (!hand.moved || pulled)) {
        this.drag = lifted;
        this.pick(hand.index);
      } else {
        if (event.pointerType !== "mouse") this.hover = -1;
        this.layout(true);
      }
    }
    if (!this.drag) lifted?.remove();
    this.cb.change();
  }
  pick(index) {
    if (this.disabled || !this.available.includes(index)) return;
    const b = this.canvas.getBoundingClientRect(), c = this.field[index];
    this.cb.sound("turn");
    this.cb.choose(index, {
      left: b.left + c.x - c.w * 0.5,
      top: b.top + c.y - c.w * 0.85,
      width: c.w,
      height: c.w * 1.7,
      angle: c.a
    });
  }
  key(e) {
    if (this.disabled || this.pointer || !["ArrowLeft", "ArrowRight", "Enter", " ", "Home", "End"].includes(e.key))
      return;
    e.preventDefault();
    if (e.repeat && (e.key === "Enter" || e.key === " ")) return;
    const dir = e.key === "ArrowLeft" ? -1 : 1;
    if (this.mode === "spread") {
      const group = this.available;
      if (this.opening !== void 0) {
        this.opening = void 0;
        this.snap();
      }
      if (e.key === " " || e.key === "Enter") {
        this.pick(this.hover < 0 ? group[0] : this.hover);
        return;
      }
      const index = this.hover < 0 ? dir < 0 ? group.length - 1 : 0 : group.indexOf(this.hover) + dir;
      this.focus(
        e.key === "Home" ? group[0] : e.key === "End" ? group.at(-1) : group[(index + group.length) % group.length]
      );
    } else if (this.mode === "cut") {
      if (e.key === "Enter" || e.key === " ") this.cutFinish();
      else this.setCut(this.cutAt + dir);
    } else if (this.mode === "rest" || this.mode === "mix") {
      if (this.mode === "rest") this.scatter(this.width * 0.5, this.height * 0.5);
      const y = this.height * (0.32 + Math.random() * 0.36);
      this.sweep(this.width * (dir === 1 ? 0.73 : 0.27), y, dir * this.width * 0.46, -18);
      this.mixes++;
      this.cb.change();
    }
  }
};

// src/webui/journal.ts
function journal(v, entry) {
  const box = el("div", "dt-journal");
  box.dataset.date = entry.date;
  const preview = el("p");
  const open = button("\u7559\u4E00\u53E5\u8BDD", "dt-link", "write", edit);
  box.append(preview, open);
  function sync() {
    preview.textContent = entry.note ?? "";
    preview.hidden = !entry.note;
    open.querySelector("span").textContent = entry.note ? "\u7F16\u8F91\u968F\u8BB0" : "\u7559\u4E00\u53E5\u8BDD";
    open.setAttribute("aria-label", open.textContent);
  }
  async function edit() {
    const body = el("div", "dt-scroll dt-editor");
    const field = el("textarea");
    field.maxLength = 180;
    field.rows = 4;
    field.disabled = true;
    field.placeholder = "\u8FD9\u5F20\u724C\u8BA9\u6211\u60F3\u8D77\u4E86\u4EC0\u4E48\uFF1F\u4ECA\u5929\u5B9E\u9645\u53D1\u751F\u4E86\u4EC0\u4E48\uFF1F";
    field.setAttribute("aria-label", "\u4E00\u65E5\u968F\u8BB0");
    const status = el("p", null, "\u6B63\u5728\u8BFB\u53D6\u968F\u8BB0\u2026");
    status.setAttribute("role", "status");
    const save = button("\u4FDD\u5B58\u968F\u8BB0", "dt-main", "check");
    save.disabled = true;
    const actions2 = el("div", "dt-actions");
    const cancel = button("\u53D6\u6D88", "dt-quiet", void 0, () => v.modal.back());
    actions2.append(cancel, save);
    body.append(
      field,
      el("p", null, "\u53EA\u4FDD\u5B58\u5728\u672C\u673A\u5854\u7F57\u6863\u6848\u91CC\uFF0C\u4E0D\u4EA4\u7ED9 Coo\uFF0C\u4E0D\u52A0\u5165\u7EAA\u5FF5\u5361\u3002\u6E05\u7A7A\u6587\u5B57\u5E76\u4FDD\u5B58\u53EF\u5220\u9664\u3002"),
      status,
      actions2
    );
    v.modal.show(entry.date + " \xB7 \u4E00\u65E5\u968F\u8BB0", body);
    let before = "";
    const count = () => {
      status.textContent = field.value.length + " / 180";
    };
    field.oninput = count;
    try {
      before = await v.ctx.invoke("note", [entry.date]);
      if (!body.isConnected) return;
      field.value = before;
      field.disabled = save.disabled = false;
      field.focus();
      count();
    } catch {
      status.textContent = "\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u8FD4\u56DE\u91CD\u8BD5\u3002";
      return;
    }
    save.onclick = async () => {
      save.disabled = field.disabled = true;
      try {
        entry.note = await v.ctx.invoke("note", [entry.date, { before, text: field.value }]);
        if (v.ctx.signal.aborted) return;
        const day = v.desk.week.find((d) => d.date === entry.date);
        if (day) day.note = entry.note;
        if (v.desk.today?.date === entry.date) v.desk.today.note = entry.note;
        if (body.isConnected) v.modal.back();
        for (const current of v.root.querySelectorAll(".dt-journal")) {
          if (current.dataset.date === entry.date)
            current.dispatchEvent(new CustomEvent("note-updated", { detail: entry.note }));
        }
        v.root.dispatchEvent(new Event("tarot-journal"));
      } catch {
        status.textContent = "\u672A\u4FDD\u5B58\u3002\u8BF7\u590D\u5236\u6587\u5B57\uFF0C\u8FD4\u56DE\u540E\u91CD\u65B0\u6253\u5F00\uFF0C\u786E\u8BA4\u6700\u65B0\u5185\u5BB9\u3002";
        save.disabled = field.disabled = false;
      }
    };
  }
  sync();
  box.addEventListener("note-updated", (event) => {
    entry.note = event.detail;
    sync();
  });
  return box;
}

// src/webui/archive.ts
function archive(v, target) {
  const ctx = v.ctx;
  const wrapper = el("div", "dt-scroll dt-archive");
  const loadFace = (img) => v.image(img);
  let history, selectedDate = target?.date, historyRequest = 0;
  const controller = new AbortController();
  const signal = controller.signal;
  const month = el("input", "tarot-month");
  month.type = "month";
  month.setAttribute("aria-label", "\u9009\u62E9\u6708\u4EFD");
  const calendar = el("div", "daily-tarot-calendar");
  const records = el("div", "daily-tarot-records");
  const historyStatus = el("p", "tarot-status");
  historyStatus.setAttribute("role", "status");
  const monthStats = el("p", "tarot-history-stats");
  const navigator2 = el("div", "tarot-history-nav");
  const previous = button("\u4E0A\u6708");
  const nextMonth = button("\u4E0B\u6708");
  const today = button("\u4ECA\u5929");
  const refresh = button("\u5237\u65B0");
  navigator2.append(previous, month, nextMonth, today, refresh);
  const calendarPanel = el("div", "tarot-history-calendar-panel");
  calendarPanel.append(navigator2, monthStats, calendar);
  const historyGrid = el("div", "tarot-history-grid");
  historyGrid.append(calendarPanel, records);
  const week = el("div", "dt-week");
  function showWeek() {
    if (signal.aborted) return;
    week.replaceChildren();
    for (const day of v.desk.week) {
      const card = day.card;
      const tile = button(day.date.slice(5).replace("-", " / "), "dt-day");
      tile.disabled = !card;
      if (card) {
        const img = face(card.cardId, card.orientation);
        tile.prepend(img);
        tile.append(el("small", null, card.nameZh));
        tile.setAttribute("aria-label", day.date + " \xB7 \u67E5\u770B" + cardLabel(card) + "\u7684\u8BB0\u5F55");
        tile.title = [cardLabel(card), day.note].filter(Boolean).join(" \xB7 ");
        if (day.note) tile.append(el("small", "dt-excerpt", day.note));
        void loadFace(img);
        tile.onclick = () => {
          selectedDate = day.date;
          void loadHistory(day.date.slice(0, 7), { date: day.date, spread: "daily" });
        };
      } else tile.prepend(el("i", null, "\u2727"));
      week.append(tile);
    }
  }
  wrapper.append(el("h4", null, "\u8FD1\u4E03\u65E5 \xB7 \u70B9\u724C\u56DE\u770B\u6BCF\u65E5\u4E00\u62BD"), week, historyStatus, historyGrid);
  v.modal.show("\u62BD\u724C\u65E5\u5386\u4E0E\u5386\u53F2", wrapper, "large", () => controller.abort());
  showWeek();
  v.root.addEventListener("tarot-journal", showWeek, { signal });
  void v.refresh().then(showWeek).catch(() => {
  });
  function showRecords(target2) {
    if (!history) return;
    for (const day of calendar.querySelectorAll("[data-date]")) {
      day.setAttribute("aria-pressed", String(day.dataset.date === selectedDate));
    }
    const entries = history.readings.filter((entry) => !selectedDate || selectedDate === entry.date);
    const heading = el("div", "tarot-history-heading");
    heading.append(
      el("h3", null, selectedDate ?? "\u672C\u6708\u8BB0\u5F55"),
      el("span", null, `${entries.length} \u6761`)
    );
    records.replaceChildren(heading);
    if (selectedDate) {
      const clear = button("\u67E5\u770B\u6574\u6708");
      clear.dataset.clearDate = "";
      heading.append(clear);
    }
    if (!entries.length)
      records.append(
        el("p", "tarot-history-empty", selectedDate ? "\u8FD9\u4E00\u5929\u6CA1\u6709\u62BD\u724C\u8BB0\u5F55\u3002" : "\u8FD9\u4E2A\u6708\u8FD8\u6CA1\u6709\u62BD\u724C\u8BB0\u5F55\u3002")
      );
    const focused = target2 && entries.find(
      (entry) => target2.id ? entry.id === target2.id : entry.date === target2.date && entry.spread === target2.spread
    );
    if (focused) entries.sort((a, b) => Number(b === focused) - Number(a === focused));
    entries.forEach((entry, index) => {
      const item = el("details", "tarot-history-entry");
      const summary = el("summary");
      const name = SPREADS[entry.spread]?.nameZh ?? entry.spread;
      summary.append(el("strong", null, name));
      const time = entry.createdAt?.slice(11, 16);
      summary.append(
        el(
          "small",
          null,
          [entry.date, time, `${entry.cards.length} \u5F20`, entry.transcript?.length ? "\u542B\u89E3\u724C\u539F\u6587" : ""].filter(Boolean).join(" \xB7 ")
        )
      );
      item.append(summary);
      const content = el("div", "tarot-history-entry-body");
      if (entry.question) content.append(el("p", "tarot-question", entry.question));
      const cards = el("div", "tarot-history-cards");
      for (const card of entry.cards) {
        const figure = el("figure");
        const img = face(card.cardId, card.orientation);
        img.alt = card.nameZh;
        const caption = el("figcaption");
        caption.append(
          el("small", null, card.position.labelZh),
          el("strong", null, cardLabel(card))
        );
        const zoom = button(card.nameZh, "dt-zoom", void 0, () => v.detail(card.cardId));
        zoom.setAttribute("aria-label", "\u67E5\u770B\u724C\u4E49 \xB7 " + cardLabel(card));
        zoom.replaceChildren(img, icon("book"));
        figure.append(zoom, caption);
        cards.append(figure);
      }
      content.append(cards);
      if (entry.spread === "daily") content.append(journal(v, entry));
      if (entry.observation) {
        const o = entry.observation;
        content.append(
          el("p", "dt-pair-note", "\u6211\u770B\u89C1\u4E86" + o.user + "\uFF0CCoo \u770B\u89C1\u4E86" + o.coo + "\u3002" + o.reason)
        );
      }
      if (entry.cards.length && entry.cards.every((c) => c.cardId)) {
        content.append(button("\u5236\u4F5C\u7EAA\u5FF5\u5361", "dt-quiet", "share", () => v.share(entry)));
      }
      if (entry.transcript?.length) {
        const original = el("div", "tarot-history-transcript");
        original.append(el("h4", null, "\u5F53\u65F6\u7684\u89E3\u724C"));
        for (const line3 of entry.transcript) original.append(el("p", null, line3));
        content.append(original);
      } else {
        content.append(el("p", "tarot-history-missing", "\u8FD9\u6761\u8BB0\u5F55\u6CA1\u6709\u4FDD\u5B58\u5F53\u65F6\u7684\u89E3\u724C\u539F\u6587\u3002"));
      }
      item.append(content);
      records.append(item);
      const loadImages = () => {
        for (const img of cards.querySelectorAll("img")) void loadFace(img);
      };
      if (focused ? entry === focused : index === 0) {
        item.open = true;
        loadImages();
      } else
        item.addEventListener("toggle", () => {
          if (item.open) loadImages();
        });
    });
  }
  async function loadHistory(targetMonth = month.value, target2) {
    const request = ++historyRequest;
    historyStatus.textContent = "\u6B63\u5728\u8F7D\u5165\u5386\u53F2\u2026";
    try {
      const result = await ctx.invoke("history", targetMonth ? [targetMonth] : []);
      if (signal.aborted || request !== historyRequest) return;
      history = result;
      month.value = result.month;
      if (selectedDate && !selectedDate.startsWith(result.month + "-")) selectedDate = void 0;
      calendar.replaceChildren(
        ...["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"].map(
          (day) => el("span", "tarot-calendar-weekday", day)
        )
      );
      const start = /* @__PURE__ */ new Date(`${result.month}-01T00:00:00Z`);
      const end = new Date(start);
      end.setUTCMonth(end.getUTCMonth() + 1, 0);
      for (let i = 0; i < start.getUTCDay(); i++) calendar.append(el("span"));
      const counts = /* @__PURE__ */ new Map();
      const daily = /* @__PURE__ */ new Map();
      for (const entry of result.readings) {
        counts.set(entry.date, (counts.get(entry.date) ?? 0) + 1);
        if (entry.spread === "daily") daily.set(entry.date, entry.cards[0]);
      }
      monthStats.textContent = `${counts.size} \u5929\u6709\u8BB0\u5F55 \xB7 ${result.readings.length} \u6B21\u62BD\u724C`;
      for (let i = 1; i <= end.getUTCDate(); i++) {
        const date = `${result.month}-${String(i).padStart(2, "0")}`;
        const card = daily.get(date);
        const count = counts.get(date) ?? 0;
        const day = button(String(i));
        day.dataset.date = date;
        day.dataset.hasDraw = String(count > 0);
        day.setAttribute(
          "aria-label",
          [date, count ? `${count} \u6761\u8BB0\u5F55` : "\u65E0\u8BB0\u5F55", card ? cardLabel(card) : ""].filter(Boolean).join("\uFF0C")
        );
        if (date === result.date) day.setAttribute("aria-current", "date");
        if (count) day.append(el("span", "tarot-calendar-count", `${count} \u6B21`));
        if (card) day.append(el("span", "tarot-calendar-card", card.nameZh));
        calendar.append(day);
      }
      historyStatus.textContent = "";
      showRecords(target2);
      if (target2) records.scrollIntoView({ block: "nearest" });
    } catch {
      if (!signal.aborted && request === historyRequest) {
        month.value = history?.month ?? "";
        historyStatus.textContent = "\u8BFB\u53D6\u5386\u53F2\u5931\u8D25\uFF0C\u53EF\u4EE5\u70B9\u51FB\u300C\u5237\u65B0\u300D\u91CD\u8BD5\u3002";
      }
    }
  }
  function shiftMonth(offset) {
    if (!history) return;
    const target2 = /* @__PURE__ */ new Date(history.month + "-01T00:00:00Z");
    target2.setUTCMonth(target2.getUTCMonth() + offset);
    selectedDate = void 0;
    void loadHistory(target2.toISOString().slice(0, 7));
  }
  previous.addEventListener("click", () => shiftMonth(-1), { signal });
  nextMonth.addEventListener("click", () => shiftMonth(1), { signal });
  today.addEventListener(
    "click",
    () => {
      selectedDate = v.desk.date;
      void loadHistory("");
    },
    { signal }
  );
  refresh.addEventListener(
    "click",
    () => {
      void loadHistory();
    },
    { signal }
  );
  month.addEventListener(
    "change",
    () => {
      selectedDate = void 0;
      void loadHistory();
    },
    { signal }
  );
  calendar.addEventListener(
    "click",
    (event) => {
      const date = event.target.closest("button")?.dataset.date;
      if (!date) return;
      selectedDate = selectedDate === date ? void 0 : date;
      showRecords();
    },
    { signal }
  );
  records.addEventListener(
    "click",
    (event) => {
      if (!event.target.closest("[data-clear-date]")) return;
      selectedDate = void 0;
      showRecords();
    },
    { signal }
  );
  void loadHistory(target?.date.slice(0, 7) ?? "", target);
}

// src/deck.ts
var MAJOR_ARCANA = [
  { id: "major-00", number: 0, arcana: "major", nameZh: "\u611A\u8005", nameEn: "The Fool", uprightKeywords: ["\u65B0\u5F00\u59CB", "\u81EA\u7531", "\u5192\u9669"], reversedKeywords: ["\u9C81\u83BD", "\u72B9\u8C6B", "\u76F2\u76EE"] },
  { id: "major-01", number: 1, arcana: "major", nameZh: "\u9B54\u672F\u5E08", nameEn: "The Magician", uprightKeywords: ["\u521B\u9020\u529B", "\u884C\u52A8\u529B", "\u8D44\u6E90"], reversedKeywords: ["\u64CD\u63A7", "\u80FD\u529B\u672A\u5C55", "\u6B3A\u9A97"] },
  { id: "major-02", number: 2, arcana: "major", nameZh: "\u5973\u796D\u53F8", nameEn: "The High Priestess", uprightKeywords: ["\u76F4\u89C9", "\u6C89\u601D", "\u79D8\u5BC6"], reversedKeywords: ["\u5FFD\u89C6\u76F4\u89C9", "\u8868\u9762", "\u538B\u6291"] },
  { id: "major-03", number: 3, arcana: "major", nameZh: "\u7687\u540E", nameEn: "The Empress", uprightKeywords: ["\u4E30\u9976", "\u6ECB\u517B", "\u7F8E\u611F"], reversedKeywords: ["\u505C\u6EDE", "\u8FC7\u5EA6\u4F9D\u8D56", "\u7A7A\u865A"] },
  { id: "major-04", number: 4, arcana: "major", nameZh: "\u7687\u5E1D", nameEn: "The Emperor", uprightKeywords: ["\u79E9\u5E8F", "\u6743\u5A01", "\u7A33\u5B9A"], reversedKeywords: ["\u4E13\u65AD", "\u5931\u63A7", "\u50F5\u5316"] },
  { id: "major-05", number: 5, arcana: "major", nameZh: "\u6559\u7687", nameEn: "The Hierophant", uprightKeywords: ["\u4F20\u7EDF", "\u6307\u5F15", "\u5951\u7EA6"], reversedKeywords: ["\u6253\u7834\u5E38\u89C4", "\u76F2\u4ECE", "\u6559\u6761"] },
  { id: "major-06", number: 6, arcana: "major", nameZh: "\u604B\u4EBA", nameEn: "The Lovers", uprightKeywords: ["\u9009\u62E9", "\u5951\u5408", "\u7231"], reversedKeywords: ["\u5206\u6B67", "\u9003\u907F\u9009\u62E9", "\u5931\u8861"] },
  { id: "major-07", number: 7, arcana: "major", nameZh: "\u6218\u8F66", nameEn: "The Chariot", uprightKeywords: ["\u63A8\u8FDB", "\u610F\u5FD7", "\u80DC\u5229"], reversedKeywords: ["\u5931\u63A7", "\u963B\u6EDE", "\u65B9\u5411\u6DF7\u4E71"] },
  { id: "major-08", number: 8, arcana: "major", nameZh: "\u529B\u91CF", nameEn: "Strength", uprightKeywords: ["\u6E29\u67D4\u575A\u5B9A", "\u52C7\u6C14", "\u81EA\u63A7"], reversedKeywords: ["\u81EA\u6211\u6000\u7591", "\u51B2\u52A8", "\u75B2\u60EB"] },
  { id: "major-09", number: 9, arcana: "major", nameZh: "\u9690\u8005", nameEn: "The Hermit", uprightKeywords: ["\u5185\u7701", "\u72EC\u5904", "\u5BFB\u5149"], reversedKeywords: ["\u5B64\u7ACB", "\u9003\u907F", "\u56FA\u6267"] },
  { id: "major-10", number: 10, arcana: "major", nameZh: "\u547D\u8FD0\u4E4B\u8F6E", nameEn: "Wheel of Fortune", uprightKeywords: ["\u8F6C\u673A", "\u5468\u671F", "\u987A\u52BF"], reversedKeywords: ["\u53CD\u590D", "\u6297\u62D2\u53D8\u5316", "\u4F4E\u8C37"] },
  { id: "major-11", number: 11, arcana: "major", nameZh: "\u6B63\u4E49", nameEn: "Justice", uprightKeywords: ["\u516C\u5E73", "\u56E0\u679C", "\u7406\u6027"], reversedKeywords: ["\u504F\u9887", "\u9003\u907F\u8D23\u4EFB", "\u5931\u8861"] },
  { id: "major-12", number: 12, arcana: "major", nameZh: "\u5012\u540A\u4EBA", nameEn: "The Hanged Man", uprightKeywords: ["\u6362\u4F4D\u601D\u8003", "\u6682\u505C", "\u820D\u5F97"], reversedKeywords: ["\u65E0\u8C13\u727A\u7272", "\u62D6\u5EF6", "\u6267\u5FF5"] },
  { id: "major-13", number: 13, arcana: "major", nameZh: "\u6B7B\u795E", nameEn: "Death", uprightKeywords: ["\u7ED3\u675F\u4E0E\u65B0\u751F", "\u8715\u53D8", "\u65AD\u820D\u79BB"], reversedKeywords: ["\u6297\u62D2\u6539\u53D8", "\u505C\u6EDE", "\u96BE\u4EE5\u5272\u820D"] },
  { id: "major-14", number: 14, arcana: "major", nameZh: "\u8282\u5236", nameEn: "Temperance", uprightKeywords: ["\u8C03\u548C", "\u8010\u5FC3", "\u5E73\u8861"], reversedKeywords: ["\u6781\u7AEF", "\u6025\u8E81", "\u5931\u8C03"] },
  { id: "major-15", number: 15, arcana: "major", nameZh: "\u6076\u9B54", nameEn: "The Devil", uprightKeywords: ["\u6B32\u671B", "\u675F\u7F1A", "\u6267\u7740"], reversedKeywords: ["\u6323\u8131", "\u89C9\u9192", "\u653E\u7EB5"] },
  { id: "major-16", number: 16, arcana: "major", nameZh: "\u9AD8\u5854", nameEn: "The Tower", uprightKeywords: ["\u7A81\u53D8", "\u6253\u7834\u5E7B\u8C61", "\u91CD\u5EFA"], reversedKeywords: ["\u5EF6\u8FDF\u7206\u53D1", "\u52C9\u5F3A\u7EF4\u6301", "\u6050\u60E7\u53D8\u5316"] },
  { id: "major-17", number: 17, arcana: "major", nameZh: "\u661F\u661F", nameEn: "The Star", uprightKeywords: ["\u5E0C\u671B", "\u7597\u6108", "\u7075\u611F"], reversedKeywords: ["\u8FF7\u832B", "\u5931\u843D", "\u4FE1\u5FC3\u4E0D\u8DB3"] },
  { id: "major-18", number: 18, arcana: "major", nameZh: "\u6708\u4EAE", nameEn: "The Moon", uprightKeywords: ["\u6F5C\u610F\u8BC6", "\u68A6\u5883", "\u8FF7\u96FE"], reversedKeywords: ["\u771F\u76F8\u6D6E\u73B0", "\u7126\u8651\u6D88\u6563", "\u8BEF\u89E3"] },
  { id: "major-19", number: 19, arcana: "major", nameZh: "\u592A\u9633", nameEn: "The Sun", uprightKeywords: ["\u660E\u6717", "\u559C\u60A6", "\u6210\u529F"], reversedKeywords: ["\u77ED\u6682\u9634\u973E", "\u8FC7\u5EA6\u4E50\u89C2", "\u5EF6\u8FDF"] },
  { id: "major-20", number: 20, arcana: "major", nameZh: "\u5BA1\u5224", nameEn: "Judgement", uprightKeywords: ["\u89C9\u9192", "\u53EC\u5524", "\u590D\u76D8"], reversedKeywords: ["\u81EA\u6211\u82DB\u8D23", "\u72B9\u8C6B\u4E0D\u51B3", "\u9519\u8FC7\u4FE1\u53F7"] },
  { id: "major-21", number: 21, arcana: "major", nameZh: "\u4E16\u754C", nameEn: "The World", uprightKeywords: ["\u5706\u6EE1", "\u8FBE\u6210", "\u6574\u5408"], reversedKeywords: ["\u672A\u7ADF\u4E4B\u4E8B", "\u5DEE\u4E34\u95E8\u4E00\u811A", "\u505C\u6B65"] }
];
var MINOR_ARCANA = [
  // 权杖 Wands（火元素：行动、热情、创造）
  { id: "wands-01", number: 1, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u738B\u724C", nameEn: "Ace of Wands", uprightKeywords: ["\u7075\u611F\u840C\u82BD", "\u51B2\u52B2", "\u65B0\u8BA1\u5212"], reversedKeywords: ["\u7F3A\u4E4F\u52A8\u529B", "\u5EF6\u8FDF", "\u60F3\u6CD5\u7A7A\u8F6C"] },
  { id: "wands-02", number: 2, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4E8C", nameEn: "Two of Wands", uprightKeywords: ["\u89C4\u5212", "\u8FDC\u773A", "\u6289\u62E9"], reversedKeywords: ["\u754F\u7F29\u4E0D\u524D", "\u8BA1\u5212\u4E0D\u660E", "\u72B9\u8C6B"] },
  { id: "wands-03", number: 3, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4E09", nameEn: "Three of Wands", uprightKeywords: ["\u62D3\u5C55", "\u8FDC\u89C1", "\u7B49\u5F85\u56DE\u62A5"], reversedKeywords: ["\u53D7\u963B", "\u89C6\u91CE\u53D7\u9650", "\u5EF6\u8BEF"] },
  { id: "wands-04", number: 4, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u56DB", nameEn: "Four of Wands", uprightKeywords: ["\u6B22\u5E86", "\u9636\u6BB5\u6210\u679C", "\u5F52\u5C5E\u611F"], reversedKeywords: ["\u77ED\u6682\u5B89\u7A33", "\u5C0F\u6469\u64E6", "\u672A\u5C3D\u5174"] },
  { id: "wands-05", number: 5, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4E94", nameEn: "Five of Wands", uprightKeywords: ["\u7ADE\u4E89", "\u78B0\u649E", "\u5207\u78CB"], reversedKeywords: ["\u56DE\u907F\u51B2\u7A81", "\u5185\u8017", "\u8FBE\u6210\u59A5\u534F"] },
  { id: "wands-06", number: 6, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u516D", nameEn: "Six of Wands", uprightKeywords: ["\u51EF\u65CB", "\u8BA4\u53EF", "\u81EA\u4FE1"], reversedKeywords: ["\u50B2\u6162", "\u843D\u5DEE", "\u79C1\u4E0B\u52AA\u529B"] },
  { id: "wands-07", number: 7, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4E03", nameEn: "Seven of Wands", uprightKeywords: ["\u575A\u5B88\u7ACB\u573A", "\u8FCE\u96BE\u800C\u4E0A", "\u9632\u536B"], reversedKeywords: ["\u9000\u8BA9", "\u529B\u4E0D\u4ECE\u5FC3", "\u8FC7\u5EA6\u9632\u5907"] },
  { id: "wands-08", number: 8, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u516B", nameEn: "Eight of Wands", uprightKeywords: ["\u5FEB\u901F\u63A8\u8FDB", "\u6D88\u606F", "\u987A\u7545"], reversedKeywords: ["\u6025\u8E81", "\u5EF6\u8BEF", "\u4FE1\u53F7\u6DF7\u4E71"] },
  { id: "wands-09", number: 9, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4E5D", nameEn: "Nine of Wands", uprightKeywords: ["\u97E7\u6027", "\u8B66\u60D5", "\u6700\u540E\u575A\u6301"], reversedKeywords: ["\u7CBE\u75B2\u529B\u7AED", "\u56FA\u6267", "\u9632\u7EBF\u677E\u52A8"] },
  { id: "wands-10", number: 10, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u5341", nameEn: "Ten of Wands", uprightKeywords: ["\u91CD\u8D1F", "\u8D23\u4EFB", "\u54AC\u7259\u627F\u62C5"], reversedKeywords: ["\u5378\u4E0B\u8D1F\u62C5", "\u8FC7\u8F7D", "\u5B66\u4F1A\u59D4\u6D3E"] },
  { id: "wands-11", number: 11, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u4F8D\u4ECE", nameEn: "Page of Wands", uprightKeywords: ["\u597D\u5947", "\u63A2\u7D22", "\u597D\u6D88\u606F"], reversedKeywords: ["\u4E09\u5206\u949F\u70ED\u5EA6", "\u83BD\u649E", "\u6D88\u606F\u5EF6\u8FDF"] },
  { id: "wands-12", number: 12, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u9A91\u58EB", nameEn: "Knight of Wands", uprightKeywords: ["\u70ED\u60C5\u5954\u8D74", "\u679C\u6562", "\u5192\u9669"], reversedKeywords: ["\u51B2\u52A8", "\u534A\u9014\u800C\u5E9F", "\u6025\u8E81"] },
  { id: "wands-13", number: 13, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u738B\u540E", nameEn: "Queen of Wands", uprightKeywords: ["\u9B45\u529B", "\u72EC\u7ACB", "\u70ED\u5FF1"], reversedKeywords: ["\u5AC9\u5992", "\u60C5\u7EEA\u5316", "\u81EA\u6211\u6000\u7591"] },
  { id: "wands-14", number: 14, arcana: "minor", suit: "wands", nameZh: "\u6743\u6756\u56FD\u738B", nameEn: "King of Wands", uprightKeywords: ["\u8FDC\u89C1\u9886\u5BFC", "\u9B44\u529B", "\u638C\u63A7"], reversedKeywords: ["\u72EC\u65AD", "\u6025\u529F\u8FD1\u5229", "\u56FA\u6267"] },
  // 圣杯 Cups（水元素：情感、关系、直觉）
  { id: "cups-01", number: 1, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u738B\u724C", nameEn: "Ace of Cups", uprightKeywords: ["\u65B0\u60C5\u611F", "\u5FC3\u7075\u6ECB\u517B", "\u655E\u5F00"], reversedKeywords: ["\u60C5\u7EEA\u538B\u6291", "\u5C01\u95ED", "\u843D\u7A7A"] },
  { id: "cups-02", number: 2, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4E8C", nameEn: "Two of Cups", uprightKeywords: ["\u53CC\u5411\u5954\u8D74", "\u5408\u4F5C", "\u9ED8\u5951"], reversedKeywords: ["\u8BEF\u89E3", "\u4E0D\u5BF9\u7B49", "\u758F\u79BB"] },
  { id: "cups-03", number: 3, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4E09", nameEn: "Three of Cups", uprightKeywords: ["\u76F8\u805A", "\u53CB\u8C0A", "\u5206\u4EAB\u559C\u60A6"], reversedKeywords: ["\u8FC7\u5EA6\u793E\u4EA4", "\u6D41\u8A00", "\u758F\u8FDC"] },
  { id: "cups-04", number: 4, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u56DB", nameEn: "Four of Cups", uprightKeywords: ["\u5026\u6020", "\u89C2\u671B", "\u5FFD\u7565\u673A\u4F1A"], reversedKeywords: ["\u91CD\u65B0\u632F\u4F5C", "\u63A5\u53D7\u65B0\u610F", "\u62BD\u79BB"] },
  { id: "cups-05", number: 5, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4E94", nameEn: "Five of Cups", uprightKeywords: ["\u5931\u843D", "\u8FFD\u6094", "\u5FFD\u7565\u5C1A\u5B58"], reversedKeywords: ["\u91CA\u6000", "\u5F80\u524D\u770B", "\u7597\u6108"] },
  { id: "cups-06", number: 6, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u516D", nameEn: "Six of Cups", uprightKeywords: ["\u6000\u65E7", "\u7EAF\u771F", "\u5584\u610F\u91CD\u9022"], reversedKeywords: ["\u6C89\u6EBA\u8FC7\u53BB", "\u4E0D\u613F\u957F\u5927", "\u544A\u522B\u65E7\u4E8B"] },
  { id: "cups-07", number: 7, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4E03", nameEn: "Seven of Cups", uprightKeywords: ["\u5E7B\u60F3", "\u9009\u62E9\u8FC7\u591A", "\u61A7\u61AC"], reversedKeywords: ["\u6E05\u9192\u843D\u5730", "\u805A\u7126", "\u5E7B\u706D"] },
  { id: "cups-08", number: 8, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u516B", nameEn: "Eight of Cups", uprightKeywords: ["\u544A\u522B\u73B0\u72B6", "\u8FFD\u5BFB\u610F\u4E49", "\u8F6C\u8EAB"], reversedKeywords: ["\u7559\u604B\u4E0D\u820D", "\u9003\u907F\u79BB\u5F00", "\u5F98\u5F8A"] },
  { id: "cups-09", number: 9, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4E5D", nameEn: "Nine of Cups", uprightKeywords: ["\u5FC3\u613F\u8FBE\u6210", "\u6EE1\u8DB3", "\u4EAB\u53D7"], reversedKeywords: ["\u8868\u9762\u6EE1\u8DB3", "\u8D2A\u5FC3", "\u7A7A\u865A"] },
  { id: "cups-10", number: 10, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u5341", nameEn: "Ten of Cups", uprightKeywords: ["\u5E78\u798F\u548C\u8C10", "\u56E2\u5706", "\u957F\u4E45\u5B89\u7A33"], reversedKeywords: ["\u8868\u9762\u548C\u7766", "\u671F\u5F85\u843D\u5DEE", "\u5BB6\u5EAD\u7410\u4E8B"] },
  { id: "cups-11", number: 11, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u4F8D\u4ECE", nameEn: "Page of Cups", uprightKeywords: ["\u6E29\u67D4\u8BAF\u606F", "\u7075\u611F", "\u771F\u8BDA"], reversedKeywords: ["\u73BB\u7483\u5FC3", "\u9003\u907F\u73B0\u5B9E", "\u5E7C\u7A1A"] },
  { id: "cups-12", number: 12, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u9A91\u58EB", nameEn: "Knight of Cups", uprightKeywords: ["\u6D6A\u6F2B\u9080\u7EA6", "\u7406\u60F3\u4E3B\u4E49", "\u6E29\u67D4"], reversedKeywords: ["\u4E0D\u5207\u5B9E\u9645", "\u60C5\u7EEA\u6447\u6446", "\u9003\u907F"] },
  { id: "cups-13", number: 13, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u738B\u540E", nameEn: "Queen of Cups", uprightKeywords: ["\u5171\u60C5", "\u6E29\u67D4\u5305\u5BB9", "\u76F4\u89C9\u654F\u9510"], reversedKeywords: ["\u60C5\u7EEA\u6CDB\u6EE5", "\u8FC7\u5EA6\u4ED8\u51FA", "\u654F\u611F"] },
  { id: "cups-14", number: 14, arcana: "minor", suit: "cups", nameZh: "\u5723\u676F\u56FD\u738B", nameEn: "King of Cups", uprightKeywords: ["\u60C5\u7EEA\u6210\u719F", "\u7A33\u91CD\u5173\u6000", "\u667A\u6167"], reversedKeywords: ["\u60C5\u7EEA\u538B\u6291", "\u51B7\u6F20", "\u9003\u907F\u8D23\u4EFB"] },
  // 宝剑 Swords（风元素：思维、沟通、决断）
  { id: "swords-01", number: 1, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u738B\u724C", nameEn: "Ace of Swords", uprightKeywords: ["\u6E05\u6670\u6D1E\u89C1", "\u679C\u65AD", "\u771F\u76F8"], reversedKeywords: ["\u601D\u8DEF\u6DF7\u4E71", "\u8A00\u8F9E\u4F24\u4EBA", "\u72B9\u8C6B"] },
  { id: "swords-02", number: 2, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4E8C", nameEn: "Two of Swords", uprightKeywords: ["\u50F5\u6301", "\u56DE\u907F\u6289\u62E9", "\u5E73\u8861"], reversedKeywords: ["\u6253\u7834\u50F5\u5C40", "\u4FE1\u606F\u8FC7\u8F7D", "\u88AB\u8FEB\u51B3\u5B9A"] },
  { id: "swords-03", number: 3, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4E09", nameEn: "Three of Swords", uprightKeywords: ["\u5FC3\u788E", "\u523A\u75DB", "\u76F4\u9762\u771F\u76F8"], reversedKeywords: ["\u8D70\u51FA\u4F24\u75DB", "\u538B\u6291\u75DB\u82E6", "\u91CA\u6000"] },
  { id: "swords-04", number: 4, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u56DB", nameEn: "Four of Swords", uprightKeywords: ["\u4F11\u6574", "\u9759\u517B", "\u6C89\u6DC0"], reversedKeywords: ["\u5F3A\u6491\u4E0D\u4F11", "\u7126\u8651\u96BE\u7720", "\u51C6\u5907\u590D\u51FA"] },
  { id: "swords-05", number: 5, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4E94", nameEn: "Five of Swords", uprightKeywords: ["\u4E89\u6267", "\u8D62\u4E86\u9053\u7406\u8F93\u4E86\u5173\u7CFB", "\u6469\u64E6"], reversedKeywords: ["\u6B62\u635F\u548C\u89E3", "\u653E\u4E0B\u4E89\u80DC", "\u4F59\u6CE2"] },
  { id: "swords-06", number: 6, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u516D", nameEn: "Six of Swords", uprightKeywords: ["\u8FC7\u6E21", "\u79BB\u5F00\u98CE\u6CE2", "\u5E73\u9759\u524D\u884C"], reversedKeywords: ["\u6EDE\u7559", "\u5E26\u7740\u5305\u88B1\u524D\u884C", "\u4E0D\u820D"] },
  { id: "swords-07", number: 7, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4E03", nameEn: "Seven of Swords", uprightKeywords: ["\u7B56\u7565", "\u72EC\u81EA\u884C\u52A8", "\u9690\u7792"], reversedKeywords: ["\u5766\u767D", "\u8BA1\u5212\u8D25\u9732", "\u81EA\u6211\u6B3A\u9A97"] },
  { id: "swords-08", number: 8, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u516B", nameEn: "Eight of Swords", uprightKeywords: ["\u81EA\u6211\u8BBE\u9650", "\u56F0\u5883\u611F", "\u65E0\u529B"], reversedKeywords: ["\u677E\u7ED1", "\u770B\u6E05\u51FA\u8DEF", "\u91CD\u83B7\u4E3B\u52A8"] },
  { id: "swords-09", number: 9, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4E5D", nameEn: "Nine of Swords", uprightKeywords: ["\u7126\u8651", "\u8FC7\u5EA6\u62C5\u5FE7", "\u5931\u7720"], reversedKeywords: ["\u5669\u68A6\u9192\u6765", "\u5BFB\u6C42\u503E\u8BC9", "\u865A\u60CA"] },
  { id: "swords-10", number: 10, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u5341", nameEn: "Ten of Swords", uprightKeywords: ["\u89E6\u5E95", "\u5F7B\u5E95\u7ED3\u675F", "\u9ECE\u660E\u524D"], reversedKeywords: ["\u7F13\u6162\u6062\u590D", "\u4E0D\u7518\u7ED3\u675F", "\u6B62\u8DCC"] },
  { id: "swords-11", number: 11, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u4F8D\u4ECE", nameEn: "Page of Swords", uprightKeywords: ["\u673A\u8B66", "\u6C42\u77E5", "\u76F4\u8A00"], reversedKeywords: ["\u516B\u5366", "\u523B\u8584", "\u601D\u7EEA\u6563\u4E71"] },
  { id: "swords-12", number: 12, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u9A91\u58EB", nameEn: "Knight of Swords", uprightKeywords: ["\u96F7\u5389\u98CE\u884C", "\u76F4\u7387", "\u51B2\u950B"], reversedKeywords: ["\u9C81\u83BD\u6025\u8E81", "\u4E89\u8FA9", "\u7F3A\u4E4F\u8010\u5FC3"] },
  { id: "swords-13", number: 13, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u738B\u540E", nameEn: "Queen of Swords", uprightKeywords: ["\u6E05\u9192\u72EC\u7ACB", "\u8FB9\u754C\u611F", "\u7406\u6027"], reversedKeywords: ["\u51B7\u6F20\u82DB\u523B", "\u9632\u5907\u5FC3\u91CD", "\u504F\u89C1"] },
  { id: "swords-14", number: 14, arcana: "minor", suit: "swords", nameZh: "\u5B9D\u5251\u56FD\u738B", nameEn: "King of Swords", uprightKeywords: ["\u5BA2\u89C2\u516C\u6B63", "\u903B\u8F91", "\u6743\u5A01\u5224\u65AD"], reversedKeywords: ["\u51B7\u9177", "\u94BB\u725B\u89D2\u5C16", "\u6EE5\u7528\u7406\u6027"] },
  // 星币 Pentacles（土元素：物质、工作、现实积累）
  { id: "pentacles-01", number: 1, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u738B\u724C", nameEn: "Ace of Pentacles", uprightKeywords: ["\u5B9E\u9645\u673A\u4F1A", "\u8D22\u5BCC", "\u7A33\u56FA\u8D77\u70B9"], reversedKeywords: ["\u9519\u5931\u826F\u673A", "\u8D22\u52A1\u5EF6\u8FDF", "\u57FA\u7840\u4E0D\u7262"] },
  { id: "pentacles-02", number: 2, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4E8C", nameEn: "Two of Pentacles", uprightKeywords: ["\u5E73\u8861\u591A\u4EFB\u52A1", "\u7075\u6D3B\u8C03\u5EA6", "\u9002\u5E94"], reversedKeywords: ["\u987E\u6B64\u5931\u5F7C", "\u8D85\u8D1F\u8377", "\u6536\u652F\u5931\u8861"] },
  { id: "pentacles-03", number: 3, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4E09", nameEn: "Three of Pentacles", uprightKeywords: ["\u534F\u4F5C", "\u6253\u78E8\u6280\u827A", "\u8BA4\u53EF"], reversedKeywords: ["\u914D\u5408\u4E0D\u7545", "\u6577\u884D", "\u7F3A\u4E4F\u89C4\u5212"] },
  { id: "pentacles-04", number: 4, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u56DB", nameEn: "Four of Pentacles", uprightKeywords: ["\u5B88\u6210", "\u50A8\u84C4", "\u5B89\u5168\u611F"], reversedKeywords: ["\u541D\u556C", "\u8FC7\u5EA6\u6293\u7D27", "\u677E\u624B\u6D41\u52A8"] },
  { id: "pentacles-05", number: 5, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4E94", nameEn: "Five of Pentacles", uprightKeywords: ["\u532E\u4E4F\u611F", "\u8270\u96BE\u65F6\u523B", "\u6C42\u52A9"], reversedKeywords: ["\u8D70\u51FA\u4F4E\u8C37", "\u91CD\u62FE\u5E0C\u671B", "\u8F6C\u673A"] },
  { id: "pentacles-06", number: 6, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u516D", nameEn: "Six of Pentacles", uprightKeywords: ["\u4E92\u52A9", "\u65BD\u4E0E\u53D7", "\u516C\u5E73\u56DE\u62A5"], reversedKeywords: ["\u4E0D\u5BF9\u7B49", "\u9644\u5E26\u6761\u4EF6", "\u8FC7\u5EA6\u8BA8\u597D"] },
  { id: "pentacles-07", number: 7, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4E03", nameEn: "Seven of Pentacles", uprightKeywords: ["\u8015\u8018\u7B49\u5F85", "\u8BC4\u4F30\u8FDB\u5C55", "\u8010\u5FC3"], reversedKeywords: ["\u6025\u4E8E\u6C42\u6210", "\u56DE\u62A5\u4E0D\u5982\u9884\u671F", "\u65B9\u5411\u53CD\u601D"] },
  { id: "pentacles-08", number: 8, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u516B", nameEn: "Eight of Pentacles", uprightKeywords: ["\u4E13\u6CE8\u7CBE\u8FDB", "\u5320\u5FC3", "\u8E0F\u5B9E"], reversedKeywords: ["\u67AF\u71E5", "\u7C97\u5FC3", "\u9677\u5165\u7410\u788E"] },
  { id: "pentacles-09", number: 9, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4E5D", nameEn: "Nine of Pentacles", uprightKeywords: ["\u4E30\u8DB3\u72EC\u7ACB", "\u4F18\u96C5\u6536\u83B7", "\u81EA\u5F8B"], reversedKeywords: ["\u8FC7\u5EA6\u6D88\u8D39", "\u4F9D\u8D56\u4ED6\u4EBA", "\u5B64\u72EC"] },
  { id: "pentacles-10", number: 10, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u5341", nameEn: "Ten of Pentacles", uprightKeywords: ["\u957F\u671F\u7A33\u56FA", "\u5BB6\u65CF\u4F20\u627F", "\u5BCC\u8DB3"], reversedKeywords: ["\u8D22\u52A1\u9690\u60A3", "\u89C2\u5FF5\u51B2\u7A81", "\u77ED\u6682\u7A33\u5B9A"] },
  { id: "pentacles-11", number: 11, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u4F8D\u4ECE", nameEn: "Page of Pentacles", uprightKeywords: ["\u8E0F\u5B9E\u5B66\u4E60", "\u65B0\u673A\u4F1A", "\u52A1\u5B9E"], reversedKeywords: ["\u62D6\u5EF6", "\u5206\u5FC3", "\u4E0D\u5207\u5B9E\u9645"] },
  { id: "pentacles-12", number: 12, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u9A91\u58EB", nameEn: "Knight of Pentacles", uprightKeywords: ["\u7A33\u6B65\u63A8\u8FDB", "\u53EF\u9760", "\u575A\u6301"], reversedKeywords: ["\u58A8\u5B88\u6210\u89C4", "\u505C\u6EDE", "\u65E0\u8DA3"] },
  { id: "pentacles-13", number: 13, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u738B\u540E", nameEn: "Queen of Pentacles", uprightKeywords: ["\u52A1\u5B9E\u7167\u987E", "\u4E30\u76DB", "\u63A5\u5730\u6C14"], reversedKeywords: ["\u64CD\u52B3\u8FC7\u5EA6", "\u5FFD\u7565\u81EA\u5DF1", "\u7269\u8D28\u7126\u8651"] },
  { id: "pentacles-14", number: 14, arcana: "minor", suit: "pentacles", nameZh: "\u661F\u5E01\u56FD\u738B", nameEn: "King of Pentacles", uprightKeywords: ["\u7A33\u5065\u638C\u63A7", "\u5BCC\u8DB3", "\u503C\u5F97\u4FE1\u8D56"], reversedKeywords: ["\u56FA\u6267\u5B88\u8D22", "\u529F\u5229", "\u8FC7\u5EA6\u4FDD\u5B88"] }
];
var TAROT_DECK = [...MAJOR_ARCANA, ...MINOR_ARCANA];

// src/meanings.ts
var CARD_MEANINGS = {
  // 大阿卡纳 Major Arcana (0-21)
  "major-00": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "0 \xB7 \u542F\u7A0B",
    symbolism: ["\u767D\u73AB\u7470", "\u60AC\u5D16", "\u767D\u72D7"],
    imagery: "\u5E74\u8F7B\u4EBA\u7AD9\u5728\u60AC\u5D16\u8FB9\u4EF0\u671B\u5929\u7A7A\uFF0C\u811A\u8FB9\u8DDF\u7740\u5C0F\u767D\u72D7\uFF0C\u8C61\u5F81\u6BEB\u65E0\u5305\u88B1\u5730\u8E0F\u4E0A\u672A\u77E5\u65C5\u7A0B\u3002",
    upright: "\u767D\u73AB\u7470\u4E0E\u60AC\u5D16\u5E76\u7F6E\uFF0C\u63D0\u793A\u5E26\u7740\u5F00\u653E\u5FC3\u6001\u5C0F\u6B65\u8BD5\u63A2\uFF0C\u540C\u65F6\u7ED9\u672A\u77E5\u7559\u51FA\u5B89\u5168\u4F59\u91CF\u3002",
    reversed: "\u53EF\u80FD\u628A\u5192\u9669\u5F53\u4F5C\u81EA\u7531\uFF0C\u4E5F\u53EF\u80FD\u56E0\u6267\u7740\u4E8E\u4E07\u5168\u51C6\u5907\u9519\u8FC7\u542F\u7A0B\u3002\u533A\u5206\u53EF\u627F\u53D7\u7684\u672A\u77E5\u4E0E\u53EF\u9884\u89C1\u7684\u98CE\u9669\u3002"
  },
  "major-01": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "1 \xB7 \u843D\u5B9E\u610F\u5FD7",
    symbolism: ["\u56DB\u4EF6\u6CD5\u5668", "\u65E0\u9650\u7B26\u53F7", "\u6307\u5929\u4E0E\u6307\u5730"],
    imagery: "\u9B54\u672F\u5E08\u4E00\u624B\u6307\u5411\u5929\u7A7A\u3001\u4E00\u624B\u6307\u5411\u5927\u5730\uFF0C\u9762\u524D\u6446\u7740\u6743\u6756\u3001\u5723\u676F\u3001\u5B9D\u5251\u4E0E\u661F\u5E01\u56DB\u5143\u7D20\u3002",
    upright: "\u56DB\u4EF6\u6CD5\u5668\u5DF2\u5728\u684C\u4E0A\uFF0C\u91CD\u70B9\u662F\u9009\u53D6\u53EF\u7528\u8D44\u6E90\uFF0C\u628A\u610F\u56FE\u843D\u5B9E\u4E3A\u53EF\u89C1\u7684\u884C\u52A8\u3002",
    reversed: "\u8D44\u6E90\u4E0E\u76EE\u7684\u53EF\u80FD\u8131\u8282\u3002\u68C0\u67E5\u627F\u8BFA\u662F\u5426\u53EF\u6267\u884C\uFF0C\u4EE5\u53CA\u8BF4\u670D\u529B\u662F\u5426\u906E\u4F4F\u4E86\u4FE1\u606F\u7F3A\u53E3\u3002"
  },
  "major-02": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "2 \xB7 \u7B49\u5F85\u4E0E\u8FA8\u8BC6",
    symbolism: ["\u9ED1\u767D\u53CC\u67F1", "\u77F3\u69B4\u5E37\u5E55", "\u5377\u8F74"],
    imagery: "\u5973\u796D\u53F8\u7AEF\u5750\u4E8E\u9ED1\u767D\u53CC\u67F1\u4E4B\u95F4\uFF0C\u624B\u6367\u5377\u8F74\uFF0C\u80CC\u540E\u5782\u7740\u7ED8\u6709\u77F3\u69B4\u7684\u5E37\u5E55\u3002",
    upright: "\u5E37\u5E55\u4E0E\u5377\u8F74\u63D0\u793A\u77E5\u8BC6\u5C1A\u672A\u5B8C\u5168\u663E\u9732\uFF0C\u5B9C\u4FDD\u5B58\u5224\u65AD\u7A7A\u95F4\uFF0C\u517C\u987E\u76F4\u89C9\u548C\u89C2\u5BDF\u3002",
    reversed: "\u6C89\u9ED8\u53EF\u80FD\u53D8\u6210\u538B\u6291\uFF0C\u4E5F\u53EF\u80FD\u628A\u672A\u7ECF\u68C0\u9A8C\u7684\u731C\u6D4B\u5F53\u4F5C\u76F4\u89C9\u3002\u9700\u8981\u8FA8\u6E05\u4FE1\u606F\u4ECE\u4F55\u800C\u6765\u3002"
  },
  "major-03": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "3 \xB7 \u5B55\u80B2\u4E0E\u521B\u751F",
    symbolism: ["\u91D1\u661F\u5FBD\u8BB0", "\u9EA6\u7530", "\u5341\u4E8C\u661F\u51A0"],
    imagery: "\u7687\u540E\u8EAB\u5904\u4E30\u8302\u9EA6\u7530\u4E0E\u68EE\u6797\u4E2D\uFF0C\u5468\u56F4\u751F\u673A\u52C3\u52C3\uFF0C\u8C61\u5F81\u521B\u9020\u529B\u4E0E\u6E29\u67D4\u6ECB\u517B\u3002",
    upright: "\u9EA6\u7530\u4E0E\u91D1\u661F\u5FBD\u8BB0\u5F3A\u8C03\u6ECB\u517B\u548C\u4E30\u9976\uFF0C\u9002\u5408\u7528\u65F6\u95F4\u3001\u7167\u987E\u548C\u8D44\u6E90\u8BA9\u4E8B\u7269\u957F\u6210\u3002",
    reversed: "\u7167\u987E\u53EF\u80FD\u8D8A\u8FC7\u754C\u9650\uFF0C\u6216\u56E0\u8D44\u6E90\u67AF\u7AED\u96BE\u4EE5\u6301\u7EED\u3002\u5148\u786E\u8BA4\u8C01\u5728\u4ED8\u51FA\u3001\u8C01\u80FD\u5F97\u5230\u8865\u7ED9\u3002"
  },
  "major-04": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "4 \xB7 \u5EFA\u7ACB\u79E9\u5E8F",
    symbolism: ["\u516C\u7F8A\u77F3\u5EA7", "\u5B89\u5361\u6743\u6756", "\u7EA2\u888D"],
    imagery: "\u7687\u5E1D\u7AEF\u5750\u4E8E\u77F3\u5EA7\u4E4B\u4E0A\uFF0C\u624B\u6301\u6743\u6756\u4E0E\u5B9D\u7403\uFF0C\u795E\u60C5\u7A33\u91CD\u5A01\u4E25\u3002",
    upright: "\u77F3\u5EA7\u4E0E\u516C\u7F8A\u4F53\u73B0\u7ED3\u6784\u548C\u51B3\u65AD\u3002\u4E3A\u8D23\u4EFB\u3001\u8D44\u6E90\u4E0E\u8FB9\u754C\u786E\u7ACB\u80FD\u843D\u5B9E\u7684\u79E9\u5E8F\u3002",
    reversed: "\u89C4\u5219\u53EF\u80FD\u50F5\u5316\u4E3A\u63A7\u5236\uFF0C\u4E5F\u53EF\u80FD\u56E0\u8D1F\u8D23\u4EBA\u7F3A\u4F4D\u800C\u5931\u6548\u3002\u627E\u51FA\u54EA\u4E00\u6761\u8FB9\u754C\u9700\u8981\u91CD\u8BA2\u3002"
  },
  "major-05": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "5 \xB7 \u4F20\u9012\u4F20\u7EDF",
    symbolism: ["\u4EA4\u53C9\u94A5\u5319", "\u4E09\u91CD\u51A0", "\u4E24\u540D\u4F8D\u8005"],
    imagery: "\u6559\u7687\u5750\u5728\u53CC\u67F1\u95F4\u4E3E\u624B\u8D50\u798F\uFF0C\u9762\u524D\u4E24\u4F4D\u6C42\u9053\u8005\u8046\u542C\u4F20\u7EDF\u4E0E\u667A\u6167\u7684\u4F20\u9012\u3002",
    upright: "\u4EA4\u53C9\u94A5\u5319\u4E0E\u4F8D\u8005\u5F3A\u8C03\u7ECF\u7531\u5171\u540C\u89C4\u8303\u3001\u5E08\u627F\u6216\u4EEA\u5F0F\u53D6\u5F97\u7ECF\u9A8C\u3002",
    reversed: "\u68C0\u89C6\u6CBF\u7528\u7684\u89C4\u8303\u662F\u5426\u4ECD\u9002\u7528\uFF0C\u533A\u522B\u72EC\u7ACB\u5224\u65AD\u3001\u76F2\u4ECE\u4E0E\u4E3A\u4E86\u53CD\u53DB\u800C\u53CD\u53DB\u3002"
  },
  "major-06": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "6 \xB7 \u4EF7\u503C\u9009\u62E9",
    symbolism: ["\u5929\u4F7F", "\u86C7\u4E0E\u679C\u6811", "\u706B\u7130\u6811"],
    imagery: "\u4E00\u5BF9\u7537\u5973\u7AD9\u5728\u5929\u4F7F\u7684\u795D\u798F\u4E0B\uFF0C\u80CC\u540E\u6709\u77E5\u8BC6\u4E4B\u6811\u4E0E\u751F\u547D\u4E4B\u6811\u3002",
    upright: "\u5929\u4F7F\u4E0B\u7684\u4E8C\u4EBA\u63D0\u793A\u5173\u7CFB\u4E0E\u4EF7\u503C\u9009\u62E9\u3002\u660E\u786E\u4EC0\u4E48\u627F\u8BFA\u503C\u5F97\u53CC\u65B9\u81EA\u613F\u627F\u62C5\u3002",
    reversed: "\u5438\u5F15\u529B\u3001\u53E3\u5934\u627F\u8BFA\u4E0E\u5B9E\u9645\u4EF7\u503C\u53EF\u80FD\u4E0D\u4E00\u81F4\u3002\u5B9C\u786E\u8BA4\u5F7C\u6B64\u7406\u89E3\u548C\u9009\u62E9\u662F\u5426\u5BF9\u9F50\u3002"
  },
  "major-07": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "7 \xB7 \u6C47\u805A\u65B9\u5411",
    symbolism: ["\u9ED1\u767D\u65AF\u82AC\u514B\u65AF", "\u661F\u5E55", "\u7FFC\u76D8"],
    imagery: "\u6218\u58EB\u7AD9\u5728\u661F\u5E55\u4E0B\u7684\u6218\u8F66\u91CC\uFF0C\u9762\u524D\u662F\u4E00\u9ED1\u4E00\u767D\u4E24\u53EA\u9759\u5367\u7684\u65AF\u82AC\u514B\u65AF\uFF0C\u6CA1\u6709\u53EF\u89C1\u7F30\u7EF3\u3002",
    upright: "\u9ED1\u767D\u65AF\u82AC\u514B\u65AF\u63D0\u793A\u4E0D\u540C\u529B\u91CF\u9700\u8981\u5171\u540C\u65B9\u5411\u3002\u951A\u5B9A\u76EE\u6807\uFF0C\u518D\u534F\u8C03\u4E92\u76F8\u7275\u5236\u7684\u884C\u52A8\u3002",
    reversed: "\u6025\u4E8E\u63A7\u5236\u8FC7\u7A0B\u53EF\u80FD\u63A9\u76D6\u76EE\u6807\u51B2\u7A81\u3002\u5148\u8FA8\u6E05\u65B9\u5411\u518D\u52A0\u901F\uFF0C\u4E5F\u53EF\u91CD\u65B0\u5206\u914D\u8D23\u4EFB\u3002"
  },
  "major-08": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "8 \xB7 \u9A6F\u670D\u51B2\u52A8",
    symbolism: ["\u72EE\u5B50", "\u82B1\u73AF", "\u65E0\u9650\u7B26\u53F7"],
    imagery: "\u5973\u5B50\u5E73\u9759\u5730\u628A\u624B\u653E\u5728\u72EE\u53E3\uFF0C\u5934\u9876\u6D6E\u73B0\u65E0\u9650\u7B26\u53F7\uFF0C\u5C55\u73B0\u4EE5\u67D4\u514B\u521A\u7684\u529B\u91CF\u3002",
    upright: "\u5973\u5B50\u628A\u624B\u653E\u5728\u72EE\u53E3\uFF0C\u5F3A\u8C03\u5728\u51B2\u52A8\u5B58\u5728\u65F6\u4ECD\u80FD\u4FDD\u6301\u8010\u5FC3\u548C\u8282\u5236\u3002",
    reversed: "\u75B2\u60EB\u53EF\u80FD\u8BA9\u514B\u5236\u53D8\u6210\u538B\u6291\uFF0C\u6216\u8BA9\u884C\u52A8\u5728\u9000\u7F29\u4E0E\u7206\u53D1\u4E4B\u95F4\u6446\u52A8\u3002\u7ED9\u611F\u53D7\u548C\u8FB9\u754C\u90FD\u7559\u51FA\u7A7A\u95F4\u3002"
  },
  "major-09": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "9 \xB7 \u9000\u7701\u63A2\u7D22",
    symbolism: ["\u516D\u8292\u661F\u706F", "\u624B\u6756", "\u96EA\u5CF0"],
    imagery: "\u957F\u8005\u72EC\u81EA\u7AD9\u5728\u96EA\u5C71\u4E4B\u5DC5\uFF0C\u63D0\u7740\u70B9\u4EAE\u516D\u8292\u661F\u7684\u706F\u7B3C\u7167\u4EAE\u524D\u65B9\u5C0F\u8DEF\u3002",
    upright: "\u706F\u53EA\u7167\u4EAE\u811A\u4E0B\u6709\u9650\u8DDD\u79BB\uFF0C\u63D0\u793A\u6682\u65F6\u62BD\u79BB\u566A\u58F0\uFF0C\u9760\u89C2\u5BDF\u627E\u5230\u4E0B\u4E00\u6B65\u3002",
    reversed: "\u72EC\u5904\u53EF\u80FD\u53D8\u6210\u9694\u79BB\uFF0C\u4E5F\u53EF\u80FD\u56E0\u5BB3\u6015\u770B\u89C1\u95EE\u9898\u800C\u4E0D\u613F\u505C\u4E0B\u6765\u3002\u5224\u65AD\u4F55\u65F6\u9700\u8981\u4ED6\u4EBA\u53CD\u9988\u3002"
  },
  "major-10": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "10 \xB7 \u5468\u671F\u8F6C\u6298",
    symbolism: ["\u547D\u8FD0\u4E4B\u8F6E", "\u65AF\u82AC\u514B\u65AF", "\u56DB\u7FFC\u517D"],
    imagery: "\u91D1\u8272\u547D\u8FD0\u4E4B\u8F6E\u5728\u4E91\u7AEF\u8F6C\u52A8\uFF0C\u56DB\u5468\u73AF\u7ED5\u7740\u8C61\u5F81\u53D8\u5316\u4E0E\u6C38\u6052\u7684\u56DB\u4E2A\u6D3B\u7269\u3002",
    upright: "\u8F6E\u76D8\u5F3A\u8C03\u5468\u671F\u4E0E\u81EA\u8EAB\u63A7\u5236\u4E4B\u5916\u7684\u53D8\u91CF\u3002\u8BC6\u522B\u65F6\u673A\uFF0C\u4FDD\u7559\u8C03\u6574\u9009\u62E9\u7684\u80FD\u529B\u3002",
    reversed: "\u65E7\u6A21\u5F0F\u53EF\u80FD\u91CD\u73B0\uFF0C\u5C40\u52BF\u4E5F\u53EF\u80FD\u53EA\u662F\u6682\u65F6\u5361\u987F\u3002\u533A\u5206\u80FD\u6539\u53D8\u7684\u6761\u4EF6\u548C\u9700\u6682\u65F6\u627F\u53D7\u7684\u6CE2\u52A8\u3002"
  },
  "major-11": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "11 \xB7 \u6743\u8861\u8D23\u4EFB",
    symbolism: ["\u5929\u5E73", "\u76F4\u5251", "\u7EA2\u888D"],
    imagery: "\u6B63\u4E49\u5973\u795E\u7AEF\u5750\u4E2D\u592E\uFF0C\u4E00\u624B\u6301\u5B9D\u5251\u3001\u4E00\u624B\u6258\u5929\u5E73\uFF0C\u8C61\u5F81\u51B7\u9759\u4E0E\u56E0\u679C\u5E73\u8861\u3002",
    upright: "\u5929\u5E73\u4E0E\u76F4\u5251\u5F3A\u8C03\u6838\u5B9E\u8BC1\u636E\u3001\u660E\u786E\u6807\u51C6\uFF0C\u518D\u627F\u62C5\u9009\u62E9\u7684\u540E\u679C\u3002",
    reversed: "\u6743\u8861\u53EF\u80FD\u88AB\u53CC\u91CD\u6807\u51C6\u3001\u7247\u9762\u8BC1\u636E\u6216\u9003\u907F\u8D23\u4EFB\u626D\u66F2\u3002\u5BF9\u7167\u540C\u4E00\u51C6\u5219\u91CD\u65B0\u68C0\u67E5\u3002"
  },
  "major-12": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "12 \xB7 \u60AC\u7F6E\u6362\u4F4D",
    symbolism: ["\u5012\u60AC", "\u5149\u8F6E", "\u6D3B\u6728\u67B6"],
    imagery: "\u7537\u5B50\u5355\u811A\u5012\u60AC\u4E8E\u6811\u5E72\u4E0A\uFF0C\u795E\u60C5\u5E73\u9759\uFF0C\u5934\u9876\u6563\u53D1\u7740\u89C9\u9192\u7684\u5149\u6655\u3002",
    upright: "\u5012\u60AC\u7684\u89C6\u89D2\u4E0E\u5934\u9876\u5149\u8F6E\u63D0\u793A\u6709\u610F\u8BC6\u5730\u6682\u505C\uFF0C\u901A\u8FC7\u6362\u4F4D\u770B\u89C1\u539F\u672C\u5FFD\u7565\u7684\u6761\u4EF6\u3002",
    reversed: "\u6682\u505C\u53EF\u80FD\u9000\u5316\u4E3A\u62D6\u5EF6\uFF0C\u727A\u7272\u4E5F\u53EF\u80FD\u5DF2\u7ECF\u5931\u53BB\u76EE\u7684\u3002\u8BF4\u6E05\u7B49\u5F85\u7684\u6761\u4EF6\u548C\u9000\u51FA\u70B9\u3002"
  },
  "major-13": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "13 \xB7 \u8F6C\u5316\u66F4\u65B0",
    symbolism: ["\u767D\u73AB\u7470\u65D7", "\u767D\u9A6C", "\u8FDC\u65B9\u65E5\u51FA"],
    imagery: "\u9A91\u767D\u9A6C\u7684\u6B7B\u795E\u7F13\u7F13\u524D\u884C\uFF0C\u5730\u5E73\u7EBF\u4E0A\u65B0\u65E5\u6B63\u5728\u5347\u8D77\uFF0C\u8C61\u5F81\u65E7\u5468\u671F\u7684\u5F7B\u5E95\u843D\u5E55\u3002",
    upright: "\u767D\u9A6C\u7ECF\u8FC7\u65E7\u79E9\u5E8F\uFF0C\u8FDC\u5904\u6709\u65E5\u51FA\u3002\u627F\u8BA4\u5DF2\u7ED3\u675F\u7684\u9636\u6BB5\uFF0C\u628A\u8D44\u6E90\u79FB\u5230\u4E0B\u4E00\u6BB5\u3002",
    reversed: "\u5BF9\u5931\u53BB\u7684\u4F9D\u604B\u4F1A\u63A8\u8FDF\u8F6C\u5316\uFF0C\u4E5F\u53EF\u80FD\u9700\u8981\u66F4\u7F13\u6162\u800C\u660E\u786E\u7684\u6536\u5C3E\u3002"
  },
  "major-14": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "14 \xB7 \u8C03\u548C\u6574\u5408",
    symbolism: ["\u4E24\u676F\u6C34", "\u4E00\u811A\u5165\u6C34", "\u901A\u5411\u5149\u7684\u8DEF\u5F84"],
    imagery: "\u5929\u4F7F\u7AD9\u5728\u6C34\u9646\u4E4B\u95F4\uFF0C\u5C06\u6C34\u5728\u4E24\u4E2A\u676F\u5B50\u95F4\u5E73\u7A33\u503E\u5012\uFF0C\u8C61\u5F81\u8C03\u548C\u4E0E\u4E2D\u5EB8\u3002",
    upright: "\u4E24\u676F\u4E4B\u95F4\u7684\u6C34\u6D41\u63D0\u793A\u8C03\u914D\u4E92\u5F02\u6210\u5206\uFF0C\u9760\u5C0F\u5E45\u3001\u53EF\u6301\u7EED\u7684\u8C03\u6574\u6062\u590D\u5E73\u8861\u3002",
    reversed: "\u6295\u5165\u3001\u8282\u594F\u6216\u6C9F\u901A\u53EF\u80FD\u5404\u8D70\u6781\u7AEF\u3002\u5148\u627E\u51FA\u6700\u5931\u8861\u7684\u4E00\u9879\uFF0C\u518D\u8C03\u6574\u6BD4\u4F8B\u3002"
  },
  "major-15": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "15 \xB7 \u8FA8\u8BC6\u675F\u7F1A",
    symbolism: ["\u677E\u94FE", "\u5012\u4E94\u8292\u661F", "\u9ED1\u77F3\u53F0"],
    imagery: "\u6076\u9B54\u5750\u5728\u9AD8\u53F0\u4E0A\uFF0C\u4E0B\u65B9\u7537\u5973\u88AB\u677E\u677E\u7684\u94C1\u94FE\u9501\u4F4F\uFF0C\u5176\u5B9E\u968F\u65F6\u53EF\u4EE5\u81EA\u5DF1\u6458\u4E0B\u3002",
    upright: "\u677E\u94FE\u63D0\u793A\u675F\u7F1A\u4E2D\u4ECD\u6709\u9009\u62E9\u4F59\u5730\u3002\u8BC6\u522B\u5373\u65F6\u5956\u8D4F\u5982\u4F55\u7EF4\u6301\u957F\u671F\u4E0D\u5229\u7684\u4F9D\u9644\u3002",
    reversed: "\u5F00\u59CB\u8BC6\u522B\u5E76\u677E\u5F00\u4F9D\u9644\uFF0C\u4E5F\u53EF\u80FD\u53EA\u662F\u53E3\u5934\u5426\u8BA4\u675F\u7F1A\u3002\u4EE5\u5177\u4F53\u8FB9\u754C\u548C\u884C\u4E3A\u53D8\u5316\u5224\u65AD\u3002"
  },
  "major-16": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "16 \xB7 \u7ED3\u6784\u74E6\u89E3",
    symbolism: ["\u95EA\u7535", "\u5760\u843D\u738B\u51A0", "\u5854\u8EAB\u706B\u7130"],
    imagery: "\u95EA\u7535\u51FB\u4E2D\u9AD8\u5854\u9876\u7AEF\uFF0C\u738B\u51A0\u5760\u843D\uFF0C\u8C61\u5F81\u5EFA\u7ACB\u5728\u865A\u5047\u57FA\u7840\u4E0A\u7684\u7ED3\u6784\u7A81\u7136\u74E6\u89E3\u3002",
    upright: "\u95EA\u7535\u51FB\u843D\u738B\u51A0\uFF0C\u63D0\u793A\u539F\u5148\u7684\u7ED3\u6784\u6216\u5047\u8BBE\u7A81\u7136\u5931\u6548\u3002\u5148\u786E\u4FDD\u57FA\u672C\u7A33\u5B9A\uFF0C\u518D\u67E5\u660E\u8106\u5F31\u70B9\u3002",
    reversed: "\u51B2\u51FB\u53EF\u80FD\u8F6C\u4E3A\u5185\u90E8\u5371\u673A\uFF0C\u6216\u56E0\u52C9\u5F3A\u7EF4\u6301\u8868\u8C61\u800C\u88AB\u5EF6\u540E\u3002\u4F18\u5148\u5904\u7406\u5DF2\u7ECF\u53EF\u89C1\u7684\u88C2\u7F1D\u3002"
  },
  "major-17": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "17 \xB7 \u6062\u590D\u5E0C\u671B",
    symbolism: ["\u4E00\u5927\u4E03\u5C0F\u7684\u661F", "\u4E24\u53EA\u6C34\u7F50", "\u6811\u4E0A\u9E1F"],
    imagery: "\u5973\u5B50\u8DEA\u5728\u6C60\u7554\uFF0C\u5C06\u6C34\u5206\u522B\u5012\u5165\u6C34\u4E2D\u4E0E\u5927\u5730\uFF0C\u591C\u7A7A\u4E2D\u7FA4\u661F\u95EA\u70C1\u3002",
    upright: "\u6C34\u7F50\u5206\u522B\u6D47\u5411\u6C34\u4E0E\u571F\u5730\uFF0C\u63D0\u793A\u5728\u52A8\u8361\u540E\u91CD\u5EFA\u4FE1\u4EFB\uFF0C\u5E76\u628A\u5E0C\u671B\u843D\u5230\u53EF\u6ECB\u517B\u7684\u884C\u52A8\u3002",
    reversed: "\u5E0C\u671B\u53EF\u80FD\u53D8\u5F97\u62BD\u8C61\uFF0C\u6216\u56E0\u6062\u590D\u7F13\u6162\u800C\u51CF\u5F31\u3002\u5BFB\u627E\u53EF\u4EE5\u88AB\u4F53\u9A8C\u5230\u7684\u5C0F\u8FDB\u5C55\u3002"
  },
  "major-18": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "18 \xB7 \u7A7F\u8D8A\u4E0D\u786E\u5B9A",
    symbolism: ["\u53CC\u5854", "\u72AC\u4E0E\u72FC", "\u87AF\u867E"],
    imagery: "\u6EE1\u6708\u60AC\u4E8E\u4E24\u5EA7\u9AD8\u5854\u4E4B\u95F4\uFF0C\u5C0F\u5F84\u4ECE\u6C34\u9762\u873F\u8712\u5411\u8FDC\u65B9\uFF0C\u72AC\u4E0E\u72FC\u5BF9\u7740\u6708\u4EAE\u5420\u53EB\u3002",
    upright: "\u72AC\u72FC\u4E0E\u53CC\u5854\u4E4B\u95F4\u7684\u8DEF\u5F84\u63D0\u793A\u7EE7\u7EED\u524D\u8FDB\u65F6\u4ECD\u6709\u4FE1\u606F\u4E0D\u5B8C\u6574\u3002\u7528\u53EF\u6838\u5B9E\u7684\u7EBF\u7D22\u6821\u6B63\u6050\u60E7\u4E0E\u60F3\u8C61\u3002",
    reversed: "\u6A21\u7CCA\u611F\u53EF\u80FD\u51CF\u8F7B\uFF0C\u4E5F\u53EF\u80FD\u662F\u6050\u60E7\u8F6C\u5165\u5185\u5FC3\u3002\u5148\u9A8C\u8BC1\u4E00\u4E2A\u5177\u4F53\u7591\u70B9\u518D\u5224\u65AD\u5168\u5C40\u3002"
  },
  "major-19": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "19 \xB7 \u660E\u6670\u4E0E\u751F\u547D\u529B",
    symbolism: ["\u5411\u65E5\u8475", "\u767D\u9A6C", "\u7EA2\u65D7"],
    imagery: "\u8000\u773C\u7684\u592A\u9633\u9AD8\u60AC\uFF0C\u9A91\u7740\u767D\u9A6C\u7684\u5B69\u5B50\u5F20\u5F00\u53CC\u81C2\uFF0C\u8C61\u5F81\u7EAF\u7CB9\u7684\u559C\u60A6\u4E0E\u5766\u8361\u3002",
    upright: "\u9633\u5149\u3001\u767D\u9A6C\u4E0E\u513F\u7AE5\u63D0\u793A\u53EF\u89C1\u7684\u6210\u679C\u3001\u5766\u8BDA\u4E0E\u91CD\u65B0\u83B7\u5F97\u7684\u884C\u52A8\u529B\u3002",
    reversed: "\u6210\u679C\u6216\u559C\u60A6\u53EF\u80FD\u88AB\u9AD8\u9884\u671F\u906E\u4F4F\uFF1B\u4E5F\u8981\u68C0\u67E5\u8FC7\u5EA6\u4E50\u89C2\u662F\u5426\u8DF3\u8FC7\u4E86\u5B9E\u9645\u9650\u5236\u3002"
  },
  "major-20": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "20 \xB7 \u56DE\u987E\u56DE\u5E94",
    symbolism: ["\u53F7\u89D2", "\u5341\u5B57\u65D7", "\u8D77\u8EAB\u7684\u4EBA\u7FA4"],
    imagery: "\u5929\u4F7F\u5439\u54CD\u53F7\u89D2\uFF0C\u4EBA\u4EEC\u4ECE\u6C89\u7761\u4E2D\u8D77\u8EAB\u4EF0\u671B\uFF0C\u56DE\u5E94\u6765\u81EA\u9AD8\u5904\u7684\u53EC\u5524\u3002",
    upright: "\u53F7\u89D2\u53EC\u5524\u4EBA\u4EEC\u8D77\u8EAB\uFF0C\u63D0\u793A\u56DE\u987E\u8FC7\u53BB\u5E76\u636E\u6B64\u56DE\u5E94\u4E00\u4E2A\u5DF2\u7ECF\u51FA\u73B0\u7684\u8F6C\u5411\u3002",
    reversed: "\u590D\u76D8\u53EF\u80FD\u53D8\u4E3A\u81EA\u8D23\uFF0C\u6216\u56E0\u5BB3\u6015\u627F\u62C5\u540E\u679C\u800C\u8FDF\u8FDF\u4E0D\u56DE\u5E94\u3002\u5148\u5206\u6E05\u8BC4\u4F30\u548C\u5B9A\u7F6A\u3002"
  },
  "major-21": {
    element: "\u5927\u963F\u5361\u7EB3\uFF1A\u7EFC\u5408\u4E3B\u9898",
    numerology: "21 \xB7 \u5468\u671F\u5706\u6EE1",
    symbolism: ["\u692D\u5706\u82B1\u73AF", "\u53CC\u6756", "\u56DB\u89D2\u8C61\u5F81"],
    imagery: "\u821E\u8005\u8EAB\u5904\u6708\u6842\u82B1\u73AF\u4E4B\u4E2D\uFF0C\u56DB\u89D2\u56DB\u8C61\u56F4\u7ED5\uFF0C\u8C61\u5F81\u4E00\u4E2A\u5927\u5468\u671F\u7684\u5706\u6EE1\u6574\u5408\u3002",
    upright: "\u692D\u5706\u82B1\u73AF\u4E0E\u56DB\u89D2\u8C61\u5F81\u63D0\u793A\u6574\u5408\u7ECF\u9A8C\uFF0C\u5B8C\u6210\u4E00\u4E2A\u53EF\u4EA4\u4ED8\u3001\u53EF\u627F\u63A5\u7684\u5468\u671F\u3002",
    reversed: "\u4ECD\u6709\u672A\u6574\u5408\u7684\u73AF\u8282\uFF0C\u6216\u867D\u8FBE\u6210\u76EE\u6807\u5374\u7F3A\u4E4F\u6536\u675F\u611F\u3002\u660E\u786E\u5B8C\u6210\u6807\u51C6\u548C\u5269\u4F59\u4E49\u52A1\u3002"
  },
  // 权杖 Wands (1-14)
  "wands-01": {
    element: "\u706B",
    numerology: "1 \xB7 \u79CD\u5B50\u4E0E\u6F5C\u80FD",
    symbolism: ["\u840C\u82BD\u6728\u6756", "\u4E91\u4E2D\u624B", "\u8FDC\u65B9\u57CE\u5821"],
    imagery: "\u4E91\u4E2D\u4F38\u51FA\u4E00\u53EA\u624B\u7D27\u63E1\u957F\u51FA\u65B0\u53F6\u7684\u6743\u6756\uFF0C\u8C61\u5F81\u751F\u547D\u529B\u4E0E\u521B\u9020\u529B\u7684\u6700\u521D\u706B\u82B1\u3002",
    upright: "\u840C\u82BD\u7684\u6728\u6756\u63D0\u793A\u65B0\u52A8\u673A\u6216\u521B\u610F\u6B63\u5728\u6210\u5F62\uFF0C\u53EF\u4EE5\u7528\u4F4E\u6210\u672C\u884C\u52A8\u9A8C\u8BC1\u3002",
    reversed: "\u70ED\u60C5\u53EF\u80FD\u8FDF\u6765\u3001\u5206\u6563\u6216\u77ED\u4FC3\u3002\u7F29\u5C0F\u8BD5\u9A8C\u89C4\u6A21\uFF0C\u786E\u8BA4\u52A8\u529B\u771F\u6B63\u6765\u81EA\u54EA\u91CC\u3002"
  },
  "wands-02": {
    element: "\u706B",
    numerology: "2 \xB7 \u4E24\u6781\u4E0E\u9009\u62E9",
    symbolism: ["\u5730\u7403\u4EEA", "\u57CE\u579B", "\u56FA\u5B9A\u4E0E\u624B\u6301\u7684\u4E24\u6756"],
    imagery: "\u7AD9\u5728\u57CE\u5821\u9AD8\u5904\u7684\u7537\u5B50\u624B\u6258\u5730\u7403\u4EEA\uFF0C\u773A\u671B\u8FDC\u65B9\u6D77\u57DF\uFF0C\u6743\u8861\u63A5\u4E0B\u6765\u7684\u53BB\u5411\u3002",
    upright: "\u5730\u7403\u4EEA\u4E0E\u4E24\u6756\u63D0\u793A\u5DF2\u5177\u57FA\u7840\uFF0C\u4E0B\u4E00\u6B65\u5728\u6BD4\u8F83\u8DEF\u5F84\u4E0E\u7B79\u5212\u8303\u56F4\u3002",
    reversed: "\u53EF\u80FD\u53CD\u590D\u89C4\u5212\u800C\u56DE\u907F\u627F\u8BFA\uFF0C\u6216\u53EA\u56E0\u719F\u6089\u5C31\u9009\u62E9\u7559\u5728\u539F\u5730\u3002\u627E\u51FA\u6700\u5173\u952E\u7684\u672A\u77E5\u3002"
  },
  "wands-03": {
    element: "\u706B",
    numerology: "3 \xB7 \u53D1\u5C55\u4E0E\u534F\u4F5C",
    symbolism: ["\u6D77\u9762\u5E06\u8239", "\u9AD8\u5730", "\u4E09\u6839\u6728\u6756"],
    imagery: "\u7537\u5B50\u80CC\u5BF9\u753B\u9762\u7AD9\u5728\u9AD8\u5D16\u4E0A\uFF0C\u671B\u7740\u8FDC\u65B9\u6D77\u9762\u4E0A\u9A76\u6765\u7684\u4E09\u8258\u5E06\u8239\u3002",
    upright: "\u6D77\u4E0A\u7684\u8239\u63D0\u793A\u89C4\u5212\u5DF2\u6709\u5916\u90E8\u8FDB\u5C55\u3002\u9002\u5408\u68C0\u67E5\u53CD\u9988\u3001\u6269\u5C55\u534F\u4F5C\uFF0C\u5E76\u7559\u610F\u65F6\u5DEE\u3002",
    reversed: "\u5916\u90E8\u54CD\u5E94\u53EF\u80FD\u4E0D\u53CA\u9884\u671F\u3002\u56DE\u770B\u5047\u8BBE\u3001\u4EA4\u63A5\u548C\u65F6\u95F4\u8868\u662F\u5426\u8FC7\u4E8E\u5355\u5411\u3002"
  },
  "wands-04": {
    element: "\u706B",
    numerology: "4 \xB7 \u7ED3\u6784\u4E0E\u7A33\u5B9A",
    symbolism: ["\u82B1\u679C\u62F1\u95E8", "\u82B1\u675F", "\u57CE\u5821"],
    imagery: "\u56DB\u6839\u6743\u6756\u642D\u8D77\u6302\u6EE1\u82B1\u73AF\u7684\u62F1\u95E8\uFF0C\u4EBA\u4EEC\u5728\u57CE\u5821\u524D\u4E3E\u8D77\u82B1\u675F\u6B22\u5E86\u3002",
    upright: "\u82B1\u679C\u62F1\u95E8\u63D0\u793A\u9636\u6BB5\u6027\u7A33\u5B9A\u3001\u5E86\u795D\u4E0E\u5F52\u5C5E\u3002\u8BA9\u5171\u540C\u884C\u52A8\u540E\u7684\u6210\u679C\u88AB\u770B\u89C1\u3002",
    reversed: "\u7A33\u5B9A\u53EF\u80FD\u4EC5\u9650\u79C1\u4EBA\u8303\u56F4\uFF0C\u6216\u8868\u9762\u5E86\u795D\u63A9\u76D6\u5185\u90E8\u4E0D\u5408\u3002\u91CD\u65B0\u534F\u8C03\u5F52\u5C5E\u548C\u7A7A\u95F4\u3002"
  },
  "wands-05": {
    element: "\u706B",
    numerology: "5 \xB7 \u51B2\u7A81\u4E0E\u91CD\u65B0\u8C03\u6574",
    symbolism: ["\u4EA4\u9519\u6728\u6756", "\u4E94\u540D\u9752\u5E74", "\u5404\u8272\u8863\u88F3"],
    imagery: "\u4E94\u4F4D\u5E74\u8F7B\u4EBA\u5404\u81EA\u6325\u821E\u6743\u6756\uFF0C\u770B\u4F3C\u6FC0\u70C8\u4EA4\u950B\uFF0C\u5B9E\u5219\u66F4\u50CF\u4E00\u573A\u5207\u78CB\u6BD4\u8BD5\u3002",
    upright: "\u4E94\u6756\u4EA4\u9519\u63D0\u793A\u76EE\u6807\u548C\u65B9\u6CD5\u5C1A\u672A\u534F\u8C03\u3002\u628A\u6469\u64E6\u8F6C\u6210\u53EF\u6BD4\u8F83\u7684\u65B9\u6848\u6216\u660E\u786E\u89C4\u5219\u3002",
    reversed: "\u53EF\u80FD\u538B\u4E0B\u4E86\u9700\u8981\u5904\u7406\u7684\u5206\u6B67\uFF0C\u4E5F\u53EF\u80FD\u6B63\u9000\u51FA\u65E0\u6548\u7ADE\u4E89\u3002\u8FA8\u6E05\u54EA\u4E00\u79CD\u5728\u53D1\u751F\u3002"
  },
  "wands-06": {
    element: "\u706B",
    numerology: "6 \xB7 \u4FEE\u590D\u4E0E\u4EA4\u6362",
    symbolism: ["\u6708\u6842\u82B1\u51A0", "\u9A91\u8005", "\u7C07\u62E5\u7684\u4EBA\u7FA4"],
    imagery: "\u5934\u6234\u6708\u6842\u51A0\u7684\u9A91\u58EB\u9A91\u9A6C\u51EF\u65CB\uFF0C\u6743\u6756\u4E0A\u4E5F\u7CFB\u7740\u80DC\u5229\u82B1\u73AF\uFF0C\u5468\u56F4\u4EBA\u7FA4\u6B22\u547C\u3002",
    upright: "\u6708\u6842\u4E0E\u7C07\u62E5\u4EBA\u7FA4\u63D0\u793A\u6210\u679C\u5F97\u5230\u5916\u754C\u8BA4\u53EF\u3002\u7559\u610F\u8BA4\u53EF\u5982\u4F55\u8F6C\u5316\u4E3A\u4E0B\u4E00\u9636\u6BB5\u7684\u4FE1\u4EFB\u3002",
    reversed: "\u8BA4\u53EF\u53EF\u80FD\u8FDF\u6765\u3001\u5206\u914D\u4E0D\u516C\u6216\u6210\u4E3A\u8D1F\u62C5\u3002\u628A\u5B9E\u9645\u5B8C\u6210\u7684\u4E8B\u4E0E\u638C\u58F0\u533A\u5206\u5F00\u3002"
  },
  "wands-07": {
    element: "\u706B",
    numerology: "7 \xB7 \u8BC4\u4F30\u4E0E\u8BD5\u70BC",
    symbolism: ["\u9AD8\u5730\u4E0A\u7684\u72EC\u884C\u8005", "\u516D\u6839\u8FCE\u9762\u6728\u6756"],
    imagery: "\u7537\u5B50\u7AD9\u5728\u9AD8\u5904\u5761\u5730\u4E0A\uFF0C\u5C45\u9AD8\u4E34\u4E0B\u6301\u6756\u62B5\u5FA1\u4E0B\u65B9\u4F38\u51FA\u7684\u516D\u6839\u6743\u6756\u3002",
    upright: "\u9AD8\u5730\u4E0A\u7684\u72EC\u884C\u8005\u63D0\u793A\u5728\u538B\u529B\u4E2D\u7EF4\u62A4\u5DF2\u6709\u4F4D\u7F6E\uFF0C\u4E5F\u8981\u533A\u5206\u5173\u952E\u8FB9\u754C\u548C\u65E0\u8C13\u4E89\u6267\u3002",
    reversed: "\u5904\u5904\u9632\u5B88\u4F1A\u8017\u5C3D\u7CBE\u529B\uFF0C\u8FC7\u65E9\u9000\u8BA9\u4E5F\u4F1A\u5931\u53BB\u652F\u6301\u70B9\u3002\u6311\u9009\u5FC5\u987B\u56DE\u5E94\u7684\u6311\u6218\u3002"
  },
  "wands-08": {
    element: "\u706B",
    numerology: "8 \xB7 \u63A8\u8FDB\u4E0E\u7EC3\u4E60",
    symbolism: ["\u659C\u63A0\u7684\u516B\u6756", "\u6CB3\u6D41", "\u5F00\u9614\u5929\u7A7A"],
    imagery: "\u516B\u6839\u6743\u6756\u6574\u9F50\u5212\u4E00\u5730\u659C\u98DE\u8FC7\u5F00\u9614\u5929\u7A7A\uFF0C\u4E0B\u65B9\u4E00\u7247\u5E73\u9759\u539F\u91CE\u3002",
    upright: "\u516B\u6756\u5728\u5F00\u9614\u5929\u7A7A\u4E2D\u9F50\u98DE\uFF0C\u63D0\u793A\u4FE1\u606F\u548C\u884C\u52A8\u7A81\u7136\u63D0\u901F\u3002\u6293\u4F4F\u7A97\u53E3\uFF0C\u5E76\u540C\u6B65\u5173\u952E\u5B89\u6392\u3002",
    reversed: "\u4E8B\u60C5\u53EF\u80FD\u5EF6\u8BEF\uFF0C\u6216\u56E0\u901F\u5EA6\u8FC7\u5FEB\u4EA7\u751F\u8BEF\u4F1A\u3002\u6838\u5BF9\u65F6\u95F4\u3001\u6E20\u9053\u548C\u5148\u540E\u6B21\u5E8F\u3002"
  },
  "wands-09": {
    element: "\u706B",
    numerology: "9 \xB7 \u7D2F\u79EF\u4E0E\u6574\u5408",
    symbolism: ["\u5934\u90E8\u7EF7\u5E26", "\u80CC\u540E\u4E00\u6392\u6728\u6756"],
    imagery: "\u5934\u7F20\u7EF7\u5E26\u7684\u7537\u5B50\u7D27\u63E1\u6743\u6756\u9760\u5728\u6805\u680F\u524D\uFF0C\u773C\u795E\u8B66\u60D5\u5730\u5B88\u671B\u6700\u540E\u4E00\u9053\u9632\u7EBF\u3002",
    upright: "\u7EF7\u5E26\u4E0E\u80CC\u540E\u6728\u6756\u63D0\u793A\u5386\u7ECF\u78E8\u635F\u540E\u7684\u8B66\u89C9\u3002\u4FDD\u7559\u9632\u62A4\uFF0C\u540C\u65F6\u4E3A\u6700\u540E\u4E00\u6BB5\u5B89\u6392\u6062\u590D\u3002",
    reversed: "\u8B66\u6212\u53EF\u80FD\u5DF2\u6210\u60EF\u6027\uFF0C\u6216\u4F53\u529B\u6B63\u5728\u544A\u6025\u3002\u5224\u65AD\u662F\u9700\u8981\u589E\u63F4\u3001\u4F11\u606F\u8FD8\u662F\u9000\u51FA\u3002"
  },
  "wands-10": {
    element: "\u706B",
    numerology: "10 \xB7 \u5B8C\u6210\u4E0E\u8F6C\u4EA4",
    symbolism: ["\u6210\u675F\u5341\u6756", "\u4F4E\u5782\u7684\u5934", "\u8FD1\u5904\u6751\u9547"],
    imagery: "\u7537\u5B50\u5F2F\u8170\u62B1\u7740\u6C89\u91CD\u7684\u5341\u6839\u6743\u6756\u8270\u96BE\u8D70\u5411\u8FDC\u65B9\u57CE\u9547\uFF0C\u51E0\u4E4E\u906E\u4F4F\u89C6\u7EBF\u3002",
    upright: "\u6210\u675F\u5341\u6756\u63D0\u793A\u6210\u679C\u6216\u627F\u8BFA\u5DF2\u5316\u4E3A\u96C6\u4E2D\u8D1F\u62C5\u3002\u5F04\u6E05\u54EA\u4E9B\u8D23\u4EFB\u80FD\u591F\u4EA4\u63A5\u3002",
    reversed: "\u8D1F\u62C5\u53EF\u80FD\u5DF2\u7ECF\u677E\u52A8\uFF0C\u6216\u5378\u4E0B\u5F97\u592A\u665A\u800C\u79EF\u538B\u3002\u660E\u786E\u653E\u4E0B\u7684\u8D23\u4EFB\u548C\u65B0\u7684\u627F\u62C5\u8005\u3002"
  },
  "wands-11": {
    element: "\u706B",
    numerology: "\u4F8D\u4ECE\uFF1A\u5B66\u4E60\u3001\u6D88\u606F\u4E0E\u8BD5\u63A2",
    symbolism: ["\u8352\u6F20", "\u89C2\u5BDF\u6728\u6756\u7684\u5C11\u5E74", "\u706B\u8725\u8734\u8863\u7EB9"],
    imagery: "\u5E74\u8F7B\u4F8D\u4ECE\u7AD9\u5728\u8352\u91CE\u4E2D\uFF0C\u53CC\u624B\u4E3E\u8D77\u840C\u53D1\u65B0\u82BD\u7684\u6743\u6756\uFF0C\u795E\u60C5\u5145\u6EE1\u597D\u5947\u3002",
    upright: "\u89C2\u5BDF\u6728\u6756\u7684\u5C11\u5E74\u63D0\u793A\u63A2\u7D22\u70ED\u60C5\u3001\u6D88\u606F\u6216\u5C1A\u5728\u840C\u82BD\u7684\u5C1D\u8BD5\u3002\u5148\u884C\u52A8\u4E00\u70B9\u6536\u96C6\u53CD\u5E94\u3002",
    reversed: "\u70B9\u5B50\u53EF\u80FD\u5F88\u591A\u5374\u96BE\u4EE5\u6301\u7EED\uFF0C\u6216\u5BF9\u5C1D\u8BD5\u7F3A\u4E4F\u4FE1\u5FC3\u3002\u7ED9\u4E00\u4E2A\u5C0F\u76EE\u6807\u660E\u786E\u671F\u9650\u3002"
  },
  "wands-12": {
    element: "\u706B",
    numerology: "\u9A91\u58EB\uFF1A\u52A8\u5458\u3001\u63A8\u8FDB\u4E0E\u5B9E\u8DF5",
    symbolism: ["\u8DC3\u9A6C", "\u8352\u6F20\u4E18\u9675", "\u706B\u8725\u8734\u8863\u7EB9"],
    imagery: "\u62AB\u7532\u9A91\u58EB\u9A91\u7740\u5954\u817E\u7684\u9A8F\u9A6C\u75BE\u9A70\u5728\u6C99\u6F20\u4E2D\uFF0C\u6597\u7BF7\u968F\u98CE\u626C\u8D77\u3002",
    upright: "\u8DC3\u9A6C\u8868\u73B0\u52A8\u80FD\u548C\u5192\u9669\u52C7\u6C14\uFF0C\u9002\u5408\u63A8\u52A8\u505C\u6EDE\u884C\u52A8\uFF0C\u540C\u65F6\u9884\u7559\u6536\u5C3E\u8D44\u6E90\u3002",
    reversed: "\u51B2\u52A8\u53EF\u80FD\u8D85\u8FC7\u6267\u884C\u80FD\u529B\uFF0C\u4E5F\u53EF\u80FD\u56E0\u53D7\u963B\u800C\u6025\u8E81\u3002\u51CF\u901F\u6838\u5BF9\u627F\u8BFA\u548C\u540E\u7EED\u3002"
  },
  "wands-13": {
    element: "\u706B",
    numerology: "\u738B\u540E\uFF1A\u5185\u5316\u3001\u7167\u6599\u4E0E\u57F9\u80B2",
    symbolism: ["\u5411\u65E5\u8475", "\u9ED1\u732B", "\u72EE\u7EB9\u738B\u5EA7"],
    imagery: "\u6743\u6756\u738B\u540E\u7AEF\u5750\u738B\u5EA7\uFF0C\u5DE6\u624B\u6301\u5411\u65E5\u8475\u3001\u53F3\u624B\u63E1\u6743\u6756\uFF0C\u811A\u8FB9\u4F0F\u7740\u4E00\u53EA\u9ED1\u732B\u3002",
    upright: "\u5411\u65E5\u8475\u4E0E\u9ED1\u732B\u4F53\u73B0\u4E3B\u52A8\u3001\u81EA\u4FE1\u548C\u5BF9\u72EC\u7279\u6027\u7684\u63A5\u7EB3\u3002\u7528\u70ED\u60C5\u5E26\u52A8\u4ED6\u4EBA\u5E76\u4FDD\u6709\u8FB9\u754C\u3002",
    reversed: "\u8868\u8FBE\u53EF\u80FD\u53D8\u6210\u53D6\u60A6\u6216\u4E89\u593A\u6CE8\u610F\uFF0C\u4E5F\u53EF\u80FD\u56E0\u6BD4\u8F83\u800C\u81EA\u6211\u6536\u7F29\u3002\u5148\u6062\u590D\u81EA\u5DF1\u7684\u5224\u65AD\u3002"
  },
  "wands-14": {
    element: "\u706B",
    numerology: "\u56FD\u738B\uFF1A\u7EDF\u7B79\u3001\u8D23\u4EFB\u4E0E\u5916\u5728\u6267\u884C",
    symbolism: ["\u706B\u8725\u8734\u4E0E\u72EE\u7EB9", "\u53D1\u82BD\u6743\u6756", "\u77F3\u5EA7"],
    imagery: "\u6743\u6756\u56FD\u738B\u62AB\u7740\u7ED8\u6709\u706B\u8725\u8734\u7684\u62AB\u98CE\u7AEF\u5750\u738B\u5EA7\uFF0C\u76EE\u5149\u575A\u5B9A\u5730\u671B\u5411\u8FDC\u65B9\u3002",
    upright: "\u53D1\u82BD\u6743\u6756\u4E0E\u738B\u5EA7\u63D0\u793A\u4EE5\u613F\u666F\u7EDF\u7B79\u884C\u52A8\uFF0C\u628A\u4E2A\u4EBA\u70ED\u60C5\u53D8\u6210\u53EF\u5E26\u52A8\u56E2\u961F\u7684\u65B9\u5411\u3002",
    reversed: "\u5F3A\u52BF\u63A8\u8FDB\u53EF\u80FD\u538B\u8FC7\u53CD\u9988\uFF0C\u76EE\u6807\u4E5F\u53EF\u80FD\u5927\u4E8E\u8D44\u6E90\u3002\u8BA9\u6388\u6743\u4E0E\u95EE\u8D23\u91CD\u65B0\u5339\u914D\u3002"
  },
  // 圣杯 Cups (1-14)
  "cups-01": {
    element: "\u6C34",
    numerology: "1 \xB7 \u79CD\u5B50\u4E0E\u6F5C\u80FD",
    symbolism: ["\u6EA2\u6D41\u4E94\u9053\u6C34", "\u767D\u9E3D", "\u83B2\u6C60"],
    imagery: "\u4E91\u4E2D\u4F38\u51FA\u7684\u624B\u6258\u7740\u6EE1\u6EA2\u6E05\u6CC9\u7684\u5723\u676F\uFF0C\u767D\u9E3D\u8854\u7740\u5723\u997C\u98DE\u5411\u676F\u53E3\uFF0C\u4E0B\u65B9\u83B2\u82B1\u76DB\u5F00\u3002",
    upright: "\u6EA2\u6D41\u7684\u676F\u63D0\u793A\u60C5\u611F\u3001\u540C\u7406\u5FC3\u6216\u521B\u9020\u6027\u4F53\u9A8C\u6709\u4E86\u5165\u53E3\u3002\u8BA9\u611F\u53D7\u6709\u53EF\u627F\u63A5\u7684\u8868\u8FBE\u3002",
    reversed: "\u611F\u53D7\u53EF\u80FD\u88AB\u538B\u4F4F\uFF0C\u4E5F\u53EF\u80FD\u591A\u5230\u96BE\u4EE5\u5904\u7406\u3002\u5148\u8FA8\u522B\u9700\u8981\u7684\u662F\u8868\u8FBE\u3001\u4F11\u606F\u8FD8\u662F\u754C\u9650\u3002"
  },
  "cups-02": {
    element: "\u6C34",
    numerology: "2 \xB7 \u4E24\u6781\u4E0E\u9009\u62E9",
    symbolism: ["\u4EA4\u6362\u9152\u676F", "\u53CC\u86C7\u6756", "\u7FFC\u72EE"],
    imagery: "\u4E00\u7537\u4E00\u5973\u76F8\u5BF9\u800C\u7ACB\uFF0C\u5404\u81EA\u4E3E\u8D77\u5723\u676F\u4EA4\u6362\u5FC3\u610F\uFF0C\u4E0A\u65B9\u6D6E\u73B0\u53CC\u86C7\u6756\u4E0E\u72EE\u9996\u3002",
    upright: "\u4E24\u4EBA\u4EA4\u6362\u676F\u63D0\u793A\u76F8\u4E92\u56DE\u5E94\u4E0E\u5E73\u7B49\u534F\u4F5C\u3002\u786E\u8BA4\u5404\u65B9\u7ED9\u4E88\u3001\u63A5\u53D7\u548C\u627F\u8BFA\u7684\u5185\u5BB9\u3002",
    reversed: "\u53EF\u80FD\u51FA\u73B0\u56DE\u5E94\u5931\u8861\u3001\u8BEF\u89E3\u6216\u4EF7\u503C\u4E0D\u5408\u3002\u7528\u6E05\u6670\u6C9F\u901A\u786E\u8BA4\u5B9E\u9645\u6295\u5165\u3002"
  },
  "cups-03": {
    element: "\u6C34",
    numerology: "3 \xB7 \u53D1\u5C55\u4E0E\u534F\u4F5C",
    symbolism: ["\u4E09\u4EBA\u4E3E\u676F", "\u82B1\u679C", "\u56F4\u6210\u4E00\u5708"],
    imagery: "\u4E09\u4F4D\u5973\u5B50\u5728\u4E30\u6536\u7684\u679C\u56ED\u4E2D\u4E3E\u676F\u76F8\u5E86\uFF0C\u6C14\u6C1B\u6B22\u5FEB\u878D\u6D3D\u3002",
    upright: "\u4E09\u4EBA\u4E3E\u676F\u4F53\u73B0\u53CB\u8C0A\u3001\u5E86\u795D\u4E0E\u5171\u540C\u652F\u6301\u3002\u8BA9\u8D44\u6E90\u5728\u53EF\u4FE1\u7684\u793E\u7FA4\u4E2D\u6D41\u52A8\u3002",
    reversed: "\u7FA4\u4F53\u6C1B\u56F4\u53EF\u80FD\u906E\u4F4F\u6392\u65A5\u3001\u8FC7\u5EA6\u793E\u4EA4\u6216\u672A\u8BF4\u51FA\u53E3\u7684\u5206\u6B67\u3002\u7559\u610F\u9700\u8981\u72EC\u5904\u8FD8\u662F\u4FEE\u590D\u8FDE\u63A5\u3002"
  },
  "cups-04": {
    element: "\u6C34",
    numerology: "4 \xB7 \u7ED3\u6784\u4E0E\u7A33\u5B9A",
    symbolism: ["\u76D8\u5750\u6811\u4E0B", "\u4E91\u4E2D\u9012\u676F", "\u5730\u4E0A\u4E09\u676F"],
    imagery: "\u7537\u5B50\u62B1\u81C2\u5750\u5728\u6811\u4E0B\u76EF\u7740\u773C\u524D\u7684\u4E09\u4E2A\u5723\u676F\uFF0C\u5BF9\u4E91\u4E2D\u9012\u6765\u7684\u7B2C\u56DB\u4E2A\u676F\u5B50\u89C6\u800C\u4E0D\u89C1\u3002",
    upright: "\u6811\u4E0B\u4EBA\u7269\u7684\u6CE8\u610F\u529B\u6536\u56DE\u81EA\u8EAB\uFF0C\u624B\u8FB9\u5374\u4ECD\u6709\u65B0\u676F\u3002\u5148\u627F\u8BA4\u5026\u6020\uFF0C\u518D\u8BC4\u4F30\u8FD8\u613F\u610F\u63A5\u7EB3\u4EC0\u4E48\u3002",
    reversed: "\u53EF\u80FD\u91CD\u65B0\u613F\u610F\u53C2\u4E0E\uFF0C\u4E5F\u53EF\u80FD\u8FDB\u4E00\u6B65\u9000\u907F\u3002\u89C2\u5BDF\u65B0\u673A\u4F1A\u662F\u5426\u771F\u6B63\u5F15\u8D77\u5174\u8DA3\u3002"
  },
  "cups-05": {
    element: "\u6C34",
    numerology: "5 \xB7 \u51B2\u7A81\u4E0E\u91CD\u65B0\u8C03\u6574",
    symbolism: ["\u5012\u4E0B\u7684\u4E09\u676F", "\u4ECD\u7ACB\u7684\u4E24\u676F", "\u6865"],
    imagery: "\u9ED1\u8863\u4EBA\u4F4E\u5934\u770B\u7740\u9762\u524D\u6253\u7FFB\u7684\u4E09\u4E2A\u5723\u676F\uFF0C\u5374\u6CA1\u53D1\u73B0\u8EAB\u540E\u8FD8\u6709\u4E24\u4E2A\u5B8C\u597D\u7684\u676F\u5B50\u3002",
    upright: "\u5012\u4E0B\u4E09\u676F\u8868\u8FBE\u635F\u5931\uFF0C\u4E24\u53EA\u76F4\u7ACB\u7684\u676F\u63D0\u9192\u4ECD\u6709\u53EF\u7528\u8D44\u6E90\u3002\u5141\u8BB8\u60B2\u4F24\u4E0E\u4E0B\u4E00\u6B65\u540C\u65F6\u5B58\u5728\u3002",
    reversed: "\u6CE8\u610F\u529B\u53EF\u80FD\u9010\u6E10\u8F6C\u5411\u548C\u89E3\uFF0C\u6216\u4ECD\u56F0\u5728\u5BF9\u5931\u53BB\u7684\u53CD\u520D\u91CC\u3002\u8FA8\u8BC6\u624B\u4E0A\u8FD8\u80FD\u4FDD\u7559\u4EC0\u4E48\u3002"
  },
  "cups-06": {
    element: "\u6C34",
    numerology: "6 \xB7 \u4FEE\u590D\u4E0E\u4EA4\u6362",
    symbolism: ["\u82B1\u6735\u5165\u676F", "\u5EAD\u9662", "\u4E24\u4E2A\u8EAB\u5F62\u4E0D\u540C\u7684\u4EBA"],
    imagery: "\u5C0F\u7537\u5B69\u5C06\u88C5\u6EE1\u767D\u82B1\u7684\u5723\u676F\u9012\u7ED9\u5C0F\u5973\u5B69\uFF0C\u80CC\u666F\u662F\u5B81\u9759\u6E29\u6696\u7684\u8001\u5B85\u9662\u3002",
    upright: "\u82B1\u6735\u5165\u676F\u63D0\u793A\u8BB0\u5FC6\u3001\u5584\u610F\u4E0E\u719F\u6089\u611F\u3002\u53EF\u4ECE\u8FC7\u53BB\u501F\u7528\u652F\u6301\uFF0C\u4F46\u8981\u6838\u5BF9\u4ECA\u5929\u7684\u5904\u5883\u3002",
    reversed: "\u6000\u65E7\u53EF\u80FD\u7406\u60F3\u5316\u65E7\u5173\u7CFB\uFF0C\u4E5F\u53EF\u80FD\u6B63\u5728\u5F62\u6210\u79BB\u5F00\u65E7\u6A21\u5F0F\u7684\u610F\u613F\u3002"
  },
  "cups-07": {
    element: "\u6C34",
    numerology: "7 \xB7 \u8BC4\u4F30\u4E0E\u8BD5\u70BC",
    symbolism: ["\u4E91\u4E2D\u4E03\u676F", "\u73E0\u5B9D", "\u5E7B\u8C61"],
    imagery: "\u7537\u5B50\u9762\u5BF9\u6F02\u6D6E\u5728\u4E91\u96FE\u4E2D\u7684\u4E03\u4E2A\u5723\u676F\uFF0C\u676F\u4E2D\u5206\u522B\u88C5\u7740\u73E0\u5B9D\u3001\u57CE\u5821\u3001\u6708\u6842\u7B49\u5E7B\u8C61\u3002",
    upright: "\u4E91\u4E2D\u4E03\u676F\u63D0\u793A\u9009\u62E9\u4E0D\u5C11\u4F46\u90E8\u5206\u4ECD\u662F\u6295\u5C04\u3002\u6309\u6761\u4EF6\u3001\u4EE3\u4EF7\u548C\u53EF\u9A8C\u8BC1\u6027\u7B5B\u9009\u3002",
    reversed: "\u53EF\u80FD\u770B\u6E05\u4F18\u5148\u987A\u5E8F\uFF0C\u4E5F\u53EF\u80FD\u56E0\u9009\u62E9\u8FC7\u591A\u800C\u505C\u6EDE\u3002\u628A\u4E00\u4E2A\u60F3\u8C61\u6539\u5199\u6210\u53EF\u68C0\u9A8C\u7684\u884C\u52A8\u3002"
  },
  "cups-08": {
    element: "\u6C34",
    numerology: "8 \xB7 \u63A8\u8FDB\u4E0E\u7EC3\u4E60",
    symbolism: ["\u53E0\u653E\u516B\u676F", "\u591C\u8DEF", "\u6708\u4EAE"],
    imagery: "\u62AB\u7740\u7EA2\u6597\u7BF7\u7684\u4EBA\u62C4\u6756\u79BB\u5F00\u6574\u9F50\u6392\u5217\u7684\u516B\u4E2A\u5723\u676F\uFF0C\u72EC\u81EA\u8D70\u5411\u6708\u5149\u4E0B\u7684\u7FA4\u5C71\u3002",
    upright: "\u591C\u8DEF\u4E2D\u4EBA\u7269\u79BB\u5F00\u5DF2\u6446\u653E\u7684\u676F\uFF0C\u63D0\u793A\u624B\u4E2D\u5DF2\u6709\u6210\u679C\u5374\u4ECD\u9700\u5BFB\u627E\u66F4\u8D34\u5408\u7684\u65B9\u5411\u3002",
    reversed: "\u8FDF\u8FDF\u4E0D\u79BB\u5F00\u53EF\u80FD\u6E90\u4E8E\u6C89\u6CA1\u6210\u672C\uFF0C\u4E5F\u53EF\u80FD\u662F\u5C1A\u672A\u51C6\u5907\u597D\u9762\u5BF9\u53D8\u5316\u3002\u4E3A\u7559\u4E0B\u6216\u79BB\u5F00\u7ED9\u51FA\u7406\u7531\u3002"
  },
  "cups-09": {
    element: "\u6C34",
    numerology: "9 \xB7 \u7D2F\u79EF\u4E0E\u6574\u5408",
    symbolism: ["\u5F27\u5F62\u6392\u5217\u7684\u4E5D\u676F", "\u4EA4\u81C2\u5750\u59FF", "\u84DD\u5E18"],
    imagery: "\u7537\u5B50\u5FC3\u6EE1\u610F\u8DB3\u5730\u5750\u5728\u957F\u51F3\u4E0A\u62B1\u81C2\u5FAE\u7B11\uFF0C\u8EAB\u540E\u6574\u9F50\u6392\u5217\u7740\u4E5D\u4E2A\u91D1\u8272\u5723\u676F\u3002",
    upright: "\u676F\u5217\u4E0E\u5750\u59FF\u63D0\u793A\u6EE1\u8DB3\u548C\u4EAB\u6709\u6210\u679C\u3002\u68C0\u89C6\u6B63\u5728\u8FFD\u6C42\u7684\u613F\u671B\u80FD\u5426\u5E26\u6765\u957F\u4E45\u6EE1\u8DB3\u3002",
    reversed: "\u8868\u9762\u7684\u6EE1\u8DB3\u53EF\u80FD\u63A9\u76D6\u7A7A\u865A\u3001\u8FC7\u5EA6\u4EAB\u4E50\u6216\u5916\u90E8\u8BA4\u53EF\u4F9D\u8D56\u3002\u91CD\u95EE\u8FD9\u4E2A\u613F\u671B\u66FF\u8C01\u670D\u52A1\u3002"
  },
  "cups-10": {
    element: "\u6C34",
    numerology: "10 \xB7 \u5B8C\u6210\u4E0E\u8F6C\u4EA4",
    symbolism: ["\u5F69\u8679\u5341\u676F", "\u4E3E\u624B\u592B\u5987", "\u5B09\u620F\u5B69\u5B50"],
    imagery: "\u4E00\u5BB6\u4EBA\u5728\u5F69\u8679\u4E0B\u7684\u8349\u5730\u4E0A\u76F8\u62E5\u6B22\u547C\uFF0C\u8FDC\u65B9\u662F\u5B81\u9759\u7684\u5BB6\u56ED\u4E0E\u6D41\u6C34\u3002",
    upright: "\u5F69\u8679\u5341\u676F\u6307\u5411\u5171\u540C\u751F\u6D3B\u4E2D\u7684\u60C5\u611F\u5F52\u5C5E\u3002\u660E\u786E\u54EA\u4E9B\u5173\u7CFB\u4E60\u60EF\u6B63\u5728\u652F\u6301\u8FD9\u79CD\u548C\u8C10\u3002",
    reversed: "\u7406\u60F3\u56FE\u666F\u53EF\u80FD\u4E0E\u5BB6\u4EBA\u6216\u4F19\u4F34\u7684\u5B9E\u9645\u4F53\u9A8C\u6709\u843D\u5DEE\u3002\u91CD\u65B0\u534F\u5546\u5F7C\u6B64\u5BF9\u5F52\u5C5E\u7684\u5B9A\u4E49\u3002"
  },
  "cups-11": {
    element: "\u6C34",
    numerology: "\u4F8D\u4ECE\uFF1A\u5B66\u4E60\u3001\u6D88\u606F\u4E0E\u8BD5\u63A2",
    symbolism: ["\u676F\u4E2D\u9C7C", "\u6CE2\u6D6A", "\u5C11\u5E74"],
    imagery: "\u5E74\u8F7B\u4F8D\u4ECE\u597D\u5947\u5730\u770B\u7740\u5723\u676F\u4E2D\u63A2\u51FA\u5934\u7684\u5C0F\u9C7C\uFF0C\u6D77\u6D6A\u5728\u8EAB\u540E\u8F7B\u8F7B\u62CD\u6253\u3002",
    upright: "\u676F\u4E2D\u9C7C\u63D0\u793A\u610F\u5916\u7684\u60C5\u611F\u6D88\u606F\u6216\u521B\u610F\u3002\u8BA9\u597D\u5947\u5FC3\u5E2E\u52A9\u547D\u540D\u65B0\u7684\u611F\u53D7\u3002",
    reversed: "\u60F3\u8C61\u53EF\u80FD\u906E\u4F4F\u4E8B\u5B9E\uFF0C\u6216\u56E0\u5BB3\u6015\u8BC4\u4EF7\u800C\u8FDF\u8FDF\u4E0D\u8868\u8FBE\u3002\u5148\u7528\u5C0F\u800C\u6E05\u695A\u7684\u65B9\u5F0F\u6C9F\u901A\u3002"
  },
  "cups-12": {
    element: "\u6C34",
    numerology: "\u9A91\u58EB\uFF1A\u52A8\u5458\u3001\u63A8\u8FDB\u4E0E\u5B9E\u8DF5",
    symbolism: ["\u7FFC\u76D4", "\u9012\u51FA\u7684\u676F", "\u7F13\u884C\u767D\u9A6C"],
    imagery: "\u9A91\u7740\u767D\u9A6C\u7684\u9A91\u58EB\u7A33\u7A33\u6258\u7740\u5723\u676F\u7F13\u7F13\u524D\u884C\uFF0C\u795E\u60C5\u6E29\u67D4\u800C\u4E13\u6CE8\u3002",
    upright: "\u7F13\u884C\u767D\u9A6C\u4E0E\u9012\u51FA\u7684\u676F\u63D0\u793A\u5E26\u7740\u793C\u610F\u3001\u60F3\u8C61\u548C\u60C5\u611F\u76EE\u6807\u63A5\u8FD1\u5BF9\u65B9\u3002",
    reversed: "\u7406\u60F3\u5316\u6216\u6F02\u4EAE\u627F\u8BFA\u53EF\u80FD\u8D85\u51FA\u53EF\u5151\u73B0\u7684\u884C\u52A8\u3002\u89C2\u5BDF\u4E00\u81F4\u6027\u800C\u975E\u53EA\u542C\u8868\u8FBE\u3002"
  },
  "cups-13": {
    element: "\u6C34",
    numerology: "\u738B\u540E\uFF1A\u5185\u5316\u3001\u7167\u6599\u4E0E\u57F9\u80B2",
    symbolism: ["\u95ED\u76D6\u9970\u676F", "\u6C34\u8FB9\u738B\u5EA7", "\u6D77\u7EB9"],
    imagery: "\u5723\u676F\u738B\u540E\u5750\u5728\u6C34\u8FB9\u77F3\u5EA7\u4E0A\uFF0C\u53CC\u624B\u6367\u7740\u88C5\u9970\u7CBE\u7F8E\u7684\u5723\u676F\u51DD\u795E\u9759\u601D\u3002",
    upright: "\u95ED\u76D6\u676F\u63D0\u793A\u540C\u7406\u5FC3\u4E0E\u5BF9\u5185\u5728\u60C5\u7EEA\u7684\u7EC6\u81F4\u7406\u89E3\uFF0C\u4E5F\u9700\u8981\u5BB9\u7EB3\u611F\u53D7\u7684\u8FB9\u754C\u3002",
    reversed: "\u5438\u6536\u4ED6\u4EBA\u60C5\u7EEA\u592A\u591A\u53EF\u80FD\u5BFC\u81F4\u8017\u7AED\uFF0C\u6216\u56E0\u9632\u5FA1\u800C\u4E0D\u613F\u611F\u53D7\u3002\u5148\u7A33\u4F4F\u81EA\u5DF1\u7684\u9700\u8981\u3002"
  },
  "cups-14": {
    element: "\u6C34",
    numerology: "\u56FD\u738B\uFF1A\u7EDF\u7B79\u3001\u8D23\u4EFB\u4E0E\u5916\u5728\u6267\u884C",
    symbolism: ["\u6D77\u4E2D\u77F3\u5EA7", "\u9C7C\u9970", "\u8FDC\u5904\u8239\u4E0E\u9C7C"],
    imagery: "\u5723\u676F\u56FD\u738B\u5750\u5728\u6CE2\u6D9B\u8D77\u4F0F\u7684\u6D77\u9762\u738B\u5EA7\u4E0A\uFF0C\u4E00\u624B\u6301\u676F\u3001\u4E00\u624B\u63E1\u77ED\u6756\uFF0C\u795E\u8272\u5B89\u7A33\u3002",
    upright: "\u6D77\u4E0A\u77F3\u5EA7\u4F53\u73B0\u6CE2\u52A8\u4E2D\u7684\u6C89\u7A33\u3002\u53EF\u4EE5\u5728\u627F\u8BA4\u60C5\u7EEA\u7684\u540C\u65F6\u7EF4\u6301\u5224\u65AD\u548C\u8D23\u4EFB\u3002",
    reversed: "\u6C89\u7A33\u53EF\u80FD\u53D8\u6210\u538B\u6291\u6216\u60C5\u7EEA\u64CD\u7EB5\u3002\u68C0\u67E5\u60C5\u7EEA\u662F\u5426\u5728\u7528\u95F4\u63A5\u65B9\u5F0F\u652F\u914D\u51B3\u5B9A\u3002"
  },
  // 宝剑 Swords (1-14)
  "swords-01": {
    element: "\u98CE",
    numerology: "1 \xB7 \u79CD\u5B50\u4E0E\u6F5C\u80FD",
    symbolism: ["\u5251\u5C16\u738B\u51A0", "\u6A44\u6984\u4E0E\u68D5\u6988\u679D", "\u4E91\u4E2D\u624B"],
    imagery: "\u4E91\u4E2D\u4F38\u51FA\u7684\u624B\u7D27\u63E1\u76F4\u6307\u82CD\u7A79\u7684\u5B9D\u5251\uFF0C\u5251\u5C16\u7A7F\u8FC7\u8C61\u5F81\u80DC\u5229\u7684\u738B\u51A0\u3002",
    upright: "\u5251\u5C16\u6258\u51A0\u63D0\u793A\u6D1E\u89C1\u3001\u8FA8\u522B\u6216\u6E05\u6670\u8868\u8FF0\u3002\u8BA9\u7ED3\u8BBA\u80FD\u63A5\u53D7\u4E8B\u5B9E\u548C\u903B\u8F91\u68C0\u9A8C\u3002",
    reversed: "\u8BBA\u8BC1\u53EF\u80FD\u6DF7\u4E71\uFF0C\u6216\u8BED\u8A00\u867D\u9510\u5229\u5374\u4E0D\u51C6\u786E\u3002\u5148\u6838\u5BF9\u8303\u56F4\u3001\u8BC1\u636E\u4E0E\u8BCD\u4E49\u3002"
  },
  "swords-02": {
    element: "\u98CE",
    numerology: "2 \xB7 \u4E24\u6781\u4E0E\u9009\u62E9",
    symbolism: ["\u8499\u773C", "\u80F8\u524D\u4EA4\u5251", "\u65B0\u6708\u6D77\u5CB8"],
    imagery: "\u8499\u773C\u5973\u5B50\u5750\u5728\u6D77\u8FB9\u77F3\u51F3\u4E0A\uFF0C\u53CC\u624B\u4EA4\u53C9\u7D27\u63E1\u4E24\u628A\u5B9D\u5251\uFF0C\u80CC\u540E\u662F\u591C\u6708\u3002",
    upright: "\u8499\u773C\u4EA4\u5251\u63D0\u793A\u4FE1\u606F\u4E0D\u8DB3\u4E0B\u7684\u50F5\u6301\u3002\u4FDD\u62A4\u51B3\u7B56\u7A7A\u95F4\uFF0C\u540C\u65F6\u627E\u51FA\u7F3A\u5931\u7684\u4E8B\u5B9E\u3002",
    reversed: "\u62D6\u5EF6\u53EF\u80FD\u8BA9\u9009\u62E9\u53D8\u7A84\uFF0C\u4E5F\u53EF\u80FD\u662F\u4FE1\u606F\u7EC8\u4E8E\u6D6E\u73B0\u3002\u7528\u660E\u786E\u671F\u9650\u6253\u7834\u50F5\u6301\u3002"
  },
  "swords-03": {
    element: "\u98CE",
    numerology: "3 \xB7 \u53D1\u5C55\u4E0E\u534F\u4F5C",
    symbolism: ["\u4E09\u5251\u523A\u5FC3", "\u96E8\u5E55", "\u6697\u4E91"],
    imagery: "\u4E4C\u4E91\u5BC6\u5E03\u7684\u96E8\u5929\u91CC\uFF0C\u4E09\u628A\u5B9D\u5251\u523A\u7A7F\u4E86\u4E00\u9897\u60AC\u5728\u534A\u7A7A\u7684\u7EA2\u5FC3\u3002",
    upright: "\u4E09\u5251\u523A\u5FC3\u63ED\u793A\u5DF2\u88AB\u8BF4\u51FA\u6216\u4E0D\u5F97\u4E0D\u627F\u8BA4\u7684\u75DB\u70B9\u3002\u5148\u627F\u8BA4\u4F24\u5BB3\uFF0C\u518D\u8FA8\u522B\u4E8B\u5B9E\u4E0E\u63A8\u65AD\u3002",
    reversed: "\u75BC\u75DB\u53EF\u80FD\u9010\u6E10\u91CA\u653E\uFF0C\u4E5F\u53EF\u80FD\u56E0\u907F\u8C08\u800C\u7559\u5B58\u3002\u7559\u610F\u54EA\u4E9B\u4FEE\u590D\u5DF2\u7ECF\u5B9E\u9645\u53D1\u751F\u3002"
  },
  "swords-04": {
    element: "\u98CE",
    numerology: "4 \xB7 \u7ED3\u6784\u4E0E\u7A33\u5B9A",
    symbolism: ["\u7948\u7977\u5367\u50CF", "\u4E09\u628A\u58C1\u5251", "\u5F69\u7A97"],
    imagery: "\u9A91\u58EB\u5E73\u8EBA\u5728\u6559\u5802\u77F3\u68FA\u4E0A\u4F11\u606F\uFF0C\u5899\u4E0A\u6302\u7740\u4E09\u628A\u5251\uFF0C\u5F69\u7A97\u6D12\u4E0B\u5B81\u9759\u7684\u5149\u3002",
    upright: "\u7948\u7977\u5367\u50CF\u63D0\u793A\u4E3B\u52A8\u6682\u505C\u4EE5\u6062\u590D\u8BA4\u77E5\u548C\u4F53\u529B\u3002\u4E3A\u91CD\u65B0\u8FDB\u5165\u884C\u52A8\u505A\u597D\u51C6\u5907\u3002",
    reversed: "\u4F11\u606F\u4E0D\u8DB3\u4F1A\u8F6C\u4E3A\u8E81\u52A8\uFF0C\u4E5F\u53EF\u80FD\u662F\u6062\u590D\u671F\u5DF2\u591F\u957F\u3002\u89C2\u5BDF\u80FD\u5426\u4EE5\u8F83\u4F4E\u8D1F\u62C5\u91CD\u65B0\u53C2\u4E0E\u3002"
  },
  "swords-05": {
    element: "\u98CE",
    numerology: "5 \xB7 \u51B2\u7A81\u4E0E\u91CD\u65B0\u8C03\u6574",
    symbolism: ["\u6361\u5251\u8005", "\u79BB\u53BB\u7684\u4EBA", "\u7834\u788E\u4E91\u5C42"],
    imagery: "\u7537\u5B50\u62B1\u7740\u51E0\u628A\u5B9D\u5251\u9732\u51FA\u5F97\u610F\u7684\u795E\u60C5\uFF0C\u8FDC\u5904\u4E24\u4EBA\u6CAE\u4E27\u5730\u8F6C\u8EAB\u79BB\u53BB\u3002",
    upright: "\u6361\u5251\u8005\u4E0E\u9000\u573A\u8005\u63D0\u793A\u5373\u4F7F\u83B7\u80DC\u4E5F\u53EF\u80FD\u4ED8\u51FA\u5173\u7CFB\u4EE3\u4EF7\u3002\u91CD\u65B0\u8861\u91CF\u4E89\u593A\u662F\u5426\u503C\u5F97\u3002",
    reversed: "\u53EF\u80FD\u5E0C\u671B\u548C\u89E3\uFF0C\u4E5F\u53EF\u80FD\u53EA\u662F\u64A4\u79BB\u51B2\u7A81\u3002\u770B\u53CC\u65B9\u662F\u5426\u613F\u610F\u5904\u7406\u9057\u7559\u4F24\u5BB3\u3002"
  },
  "swords-06": {
    element: "\u98CE",
    numerology: "6 \xB7 \u4FEE\u590D\u4E0E\u4EA4\u6362",
    symbolism: ["\u6E21\u8239", "\u516D\u5251", "\u62AB\u6597\u7BF7\u7684\u4E58\u5BA2"],
    imagery: "\u8239\u592B\u6491\u7BD9\u8F7D\u7740\u6BCD\u5B50\u6E21\u8FC7\u6C34\u9762\uFF0C\u8239\u5934\u63D2\u7740\u516D\u628A\u5251\uFF0C\u4ECE\u6CE2\u6D9B\u9A76\u5411\u5E73\u9759\u5F7C\u5CB8\u3002",
    upright: "\u8F7D\u5251\u6E21\u8239\u63D0\u793A\u5E26\u7740\u5C1A\u672A\u89E3\u51B3\u7684\u601D\u8651\u6E21\u8FC7\u53D8\u5316\u3002\u5141\u8BB8\u8FC7\u7A0B\u7F13\u6162\uFF0C\u5E76\u5584\u7528\u534F\u52A9\u3002",
    reversed: "\u53EF\u80FD\u9009\u62E9\u7559\u5728\u719F\u6089\u56F0\u5883\uFF0C\u6216\u56E0\u9057\u7559\u95EE\u9898\u4F7F\u8FC7\u6E21\u53CD\u590D\u3002\u660E\u786E\u54EA\u4E00\u9879\u8D1F\u62C5\u4ECD\u9700\u5904\u7406\u3002"
  },
  "swords-07": {
    element: "\u98CE",
    numerology: "7 \xB7 \u8BC4\u4F30\u4E0E\u8BD5\u70BC",
    symbolism: ["\u62B1\u8D70\u4E94\u5251", "\u8425\u5E10", "\u4F59\u4E0B\u4E24\u5251"],
    imagery: "\u7537\u5B50\u8E51\u624B\u8E51\u811A\u62B1\u7740\u4E94\u628A\u5251\u79BB\u5F00\u519B\u8425\uFF0C\u56DE\u5934\u5F20\u671B\uFF0C\u5730\u4E0A\u8FD8\u7559\u7740\u4E24\u628A\u5251\u3002",
    upright: "\u5E26\u8D70\u4E94\u5251\u63D0\u793A\u7B56\u7565\u3001\u9690\u79C1\u4E0E\u907F\u5F00\u6B63\u9762\u5BF9\u6297\u3002\u8981\u6838\u5BF9\u65B9\u6CD5\u662F\u5426\u635F\u5BB3\u4FE1\u4EFB\u3002",
    reversed: "\u9690\u533F\u7684\u505A\u6CD5\u53EF\u80FD\u66B4\u9732\uFF0C\u4E5F\u53EF\u80FD\u5F00\u59CB\u5766\u8BDA\u4EA4\u4EE3\u3002\u6BD4\u8F83\u8865\u6551\u884C\u52A8\u4E0E\u53E3\u5934\u89E3\u91CA\u3002"
  },
  "swords-08": {
    element: "\u98CE",
    numerology: "8 \xB7 \u63A8\u8FDB\u4E0E\u7EC3\u4E60",
    symbolism: ["\u8499\u773C\u675F\u7F1A", "\u516B\u5251", "\u6CE5\u6E7F\u5730\u9762"],
    imagery: "\u88AB\u8499\u4F4F\u53CC\u773C\u7684\u5973\u5B50\u7AD9\u5728\u6CE5\u6CDE\u4E2D\uFF0C\u56DB\u5468\u63D2\u7740\u516B\u628A\u5251\uFF0C\u4F46\u811A\u4E0B\u5176\u5B9E\u6709\u8DEF\u53EF\u8D70\u3002",
    upright: "\u677E\u7ED1\u4E0E\u8499\u773C\u540C\u73B0\uFF0C\u63D0\u793A\u53D7\u9650\u611F\u4E0E\u4ECD\u53EF\u8BD5\u63A2\u7684\u7A7A\u95F4\u3002\u627E\u51FA\u5B9E\u9645\u675F\u7F1A\u548C\u9884\u8BBE\u9650\u5236\u3002",
    reversed: "\u53EF\u80FD\u770B\u89C1\u53EF\u884C\u51FA\u53E3\uFF0C\u4E5F\u53EF\u80FD\u4ECD\u628A\u5916\u5728\u9650\u5236\u5F52\u548E\u4E8E\u81EA\u5DF1\u3002\u68C0\u9A8C\u80FD\u5B89\u5168\u5C1D\u8BD5\u7684\u4E00\u6B65\u3002"
  },
  "swords-09": {
    element: "\u98CE",
    numerology: "9 \xB7 \u7D2F\u79EF\u4E0E\u6574\u5408",
    symbolism: ["\u591C\u5750\u5E8A\u6CBF", "\u4E5D\u5251", "\u7EE3\u82B1\u88AB"],
    imagery: "\u5973\u5B50\u6DF1\u591C\u4ECE\u5E8A\u4E0A\u60CA\u9192\uFF0C\u53CC\u624B\u6342\u8138\u5750\u5728\u9ED1\u6697\u4E2D\uFF0C\u5899\u4E0A\u6A2A\u60AC\u7740\u4E5D\u628A\u5B9D\u5251\u3002",
    upright: "\u591C\u5750\u5E8A\u6CBF\u63D0\u793A\u5FE7\u8651\u3001\u7F9E\u6127\u6216\u53CD\u520D\u653E\u5927\u5A01\u80C1\u611F\u3002\u7528\u767D\u5929\u53EF\u6838\u5B9E\u7684\u4FE1\u606F\u6821\u6B63\u3002",
    reversed: "\u5FE7\u8651\u53EF\u80FD\u5F00\u59CB\u7F13\u89E3\uFF0C\u4E5F\u53EF\u80FD\u56E0\u9690\u85CF\u800C\u52A0\u6DF1\u3002\u8003\u8651\u628A\u56F0\u96BE\u8BF4\u7ED9\u53EF\u4FE1\u4EFB\u7684\u4EBA\u3002"
  },
  "swords-10": {
    element: "\u98CE",
    numerology: "10 \xB7 \u5B8C\u6210\u4E0E\u8F6C\u4EA4",
    symbolism: ["\u5012\u5730\u4E4B\u4EBA", "\u5341\u5251", "\u5929\u9645\u5FAE\u5149"],
    imagery: "\u9ECE\u660E\u524D\u7684\u6D77\u8FB9\uFF0C\u7537\u5B50\u5012\u5728\u5730\u4E0A\u80CC\u63D2\u5341\u628A\u5B9D\u5251\uFF0C\u4F46\u8FDC\u65B9\u5929\u9645\u5DF2\u6CDB\u8D77\u91D1\u5149\u3002",
    upright: "\u5341\u5251\u4E0E\u5730\u5E73\u7EBF\u5FAE\u5149\u4F53\u73B0\u4E00\u4E2A\u5DF2\u65E0\u6CD5\u7EF4\u6301\u7684\u9636\u6BB5\u7ED3\u675F\u3002\u5148\u505C\u6B62\u8FFD\u52A0\u6D88\u8017\uFF0C\u518D\u8003\u8651\u6062\u590D\u3002",
    reversed: "\u53EF\u80FD\u5DF2\u7ECF\u5EA6\u8FC7\u6700\u5C16\u9510\u5904\uFF0C\u4E5F\u53EF\u80FD\u8BD5\u56FE\u5EF6\u957F\u5DF2\u7ECF\u7ED3\u675F\u7684\u5C40\u9762\u3002\u627F\u8BA4\u54EA\u4E9B\u4E0D\u80FD\u6062\u590D\u3002"
  },
  "swords-11": {
    element: "\u98CE",
    numerology: "\u4F8D\u4ECE\uFF1A\u5B66\u4E60\u3001\u6D88\u606F\u4E0E\u8BD5\u63A2",
    symbolism: ["\u98CE\u5439\u4E91\u52A8", "\u53CC\u624B\u4E3E\u5251", "\u8FDC\u9E1F"],
    imagery: "\u5E74\u8F7B\u4F8D\u4ECE\u7AD9\u5728\u98CE\u8D77\u4E91\u6D8C\u7684\u9AD8\u5730\u4E0A\u53CC\u624B\u6301\u5251\uFF0C\u8B66\u89C9\u5730\u73AF\u987E\u56DB\u5468\u3002",
    upright: "\u53CC\u624B\u4E3E\u5251\u7684\u5C11\u5E74\u63D0\u793A\u4E3B\u52A8\u89C2\u5BDF\u3001\u63D0\u95EE\u4E0E\u9A8C\u8BC1\u6D88\u606F\u3002\u4FDD\u7559\u597D\u5947\uFF0C\u907F\u514D\u4ED3\u4FC3\u4E0B\u7ED3\u8BBA\u3002",
    reversed: "\u5FEB\u901F\u4F20\u64AD\u6D88\u606F\u53EF\u80FD\u9020\u6210\u8BEF\u8BFB\uFF0C\u8B66\u89C9\u4E5F\u53EF\u80FD\u6ED1\u6210\u731C\u5FCC\u3002\u5148\u67E5\u8BC1\u518D\u4F20\u8FBE\u3002"
  },
  "swords-12": {
    element: "\u98CE",
    numerology: "\u9A91\u58EB\uFF1A\u52A8\u5458\u3001\u63A8\u8FDB\u4E0E\u5B9E\u8DF5",
    symbolism: ["\u51B2\u950B\u9A6C", "\u9006\u98CE\u6811", "\u76F4\u6307\u7684\u5251"],
    imagery: "\u5B9D\u5251\u9A91\u58EB\u4F0F\u4F4E\u8EAB\u4F53\u7B56\u9A6C\u72C2\u5954\uFF0C\u9AD8\u4E3E\u5B9D\u5251\u8FCE\u98CE\u51B2\u950B\uFF0C\u6C14\u52BF\u51CC\u5389\u3002",
    upright: "\u51B2\u950B\u9A91\u58EB\u63D0\u793A\u5F3A\u70C8\u4E3B\u5F20\u548C\u901F\u5EA6\u3002\u628A\u52C7\u6C14\u7528\u4E8E\u5FC5\u8981\u884C\u52A8\uFF0C\u540C\u65F6\u9884\u4F30\u963B\u529B\u4E0E\u540E\u679C\u3002",
    reversed: "\u76F4\u8FDB\u53EF\u80FD\u6210\u4E86\u62A2\u7B54\u6216\u51B2\u649E\u3002\u653E\u6162\u8282\u594F\uFF0C\u7ED9\u7ED3\u679C\u4E0E\u4ED6\u4EBA\u53CD\u9988\u7559\u51FA\u4F59\u5730\u3002"
  },
  "swords-13": {
    element: "\u98CE",
    numerology: "\u738B\u540E\uFF1A\u5185\u5316\u3001\u7167\u6599\u4E0E\u57F9\u80B2",
    symbolism: ["\u9AD8\u4E3E\u5B9D\u5251", "\u4F38\u51FA\u7684\u4E00\u624B", "\u4E91\u5C42"],
    imagery: "\u5B9D\u5251\u738B\u540E\u7AEF\u5750\u4E91\u7AEF\u738B\u5EA7\uFF0C\u53F3\u624B\u4E3E\u5251\u3001\u5DE6\u624B\u5FAE\u62AC\uFF0C\u795E\u60C5\u6E05\u9192\u800C\u72EC\u7ACB\u3002",
    upright: "\u76F4\u5251\u4E0E\u4F38\u51FA\u7684\u624B\u63D0\u793A\u6E05\u695A\u5730\u8868\u8FBE\u8FB9\u754C\uFF0C\u4E5F\u8BA9\u5BF9\u65B9\u6709\u9648\u8FF0\u7684\u7A7A\u95F4\u3002",
    reversed: "\u6E05\u6670\u53EF\u80FD\u53D8\u6210\u523B\u8584\uFF0C\u60C5\u7EEA\u7ECF\u5386\u4E5F\u53EF\u80FD\u8BA9\u5224\u65AD\u8FC7\u5EA6\u9632\u5907\u3002\u628A\u6807\u51C6\u548C\u6028\u6C14\u5206\u5F00\u3002"
  },
  "swords-14": {
    element: "\u98CE",
    numerology: "\u56FD\u738B\uFF1A\u7EDF\u7B79\u3001\u8D23\u4EFB\u4E0E\u5916\u5728\u6267\u884C",
    symbolism: ["\u76F4\u5251", "\u8776\u7EB9\u738B\u5EA7", "\u4FA7\u5411\u98DE\u9E1F"],
    imagery: "\u5B9D\u5251\u56FD\u738B\u6B63\u5750\u738B\u5EA7\uFF0C\u53F3\u624B\u7AD6\u6301\u5B9D\u5251\uFF0C\u76EE\u5149\u51B7\u9759\u777F\u667A\u5730\u76F4\u89C6\u524D\u65B9\u3002",
    upright: "\u8776\u7EB9\u738B\u5EA7\u4E0E\u7AD6\u5251\u63D0\u793A\u6309\u539F\u5219\u6743\u8861\u8D44\u6599\u5E76\u627F\u62C5\u51B3\u7B56\u8D23\u4EFB\u3002",
    reversed: "\u4E13\u4E1A\u8BDD\u8BED\u53EF\u80FD\u88AB\u7528\u6765\u64CD\u63A7\uFF0C\u6216\u601D\u7EF4\u50F5\u5316\u5230\u542C\u4E0D\u89C1\u53CD\u8BC1\u3002\u8BA9\u7406\u7531\u4FDD\u6301\u53EF\u5BA1\u67E5\u3002"
  },
  // 星币 Pentacles (1-14)
  "pentacles-01": {
    element: "\u571F",
    numerology: "1 \xB7 \u79CD\u5B50\u4E0E\u6F5C\u80FD",
    symbolism: ["\u624B\u6258\u661F\u5E01", "\u82B1\u56ED\u62F1\u95E8", "\u8FDC\u5C71"],
    imagery: "\u4E91\u4E2D\u4F38\u51FA\u7684\u624B\u7A33\u7A33\u6258\u7740\u4E00\u679A\u91D1\u8272\u661F\u5E01\uFF0C\u4E0B\u65B9\u662F\u7E41\u82B1\u4F3C\u9526\u7684\u5EAD\u9662\u4E0E\u62F1\u95E8\u3002",
    upright: "\u624B\u4E2D\u661F\u5E01\u4E0E\u82B1\u56ED\u62F1\u95E8\u63D0\u793A\u4E00\u9879\u53EF\u7528\u8D44\u6E90\u6216\u5177\u4F53\u673A\u4F1A\u3002\u5148\u786E\u5B9A\u5982\u4F55\u63A5\u4F4F\u5E76\u7EF4\u62A4\u3002",
    reversed: "\u673A\u4F1A\u53EF\u80FD\u7F3A\u5C11\u73B0\u5B9E\u652F\u6301\uFF0C\u6216\u56E0\u8BA1\u5212\u4E0D\u5468\u800C\u6D41\u5931\u3002\u6838\u5BF9\u6210\u672C\u3001\u65F6\u95F4\u548C\u5B9E\u9645\u9700\u6C42\u3002"
  },
  "pentacles-02": {
    element: "\u571F",
    numerology: "2 \xB7 \u4E24\u6781\u4E0E\u9009\u62E9",
    symbolism: ["\u65E0\u9650\u5F62\u7EF3\u73AF", "\u53CC\u5E01", "\u6CE2\u6D6A\u4E2D\u7684\u8239"],
    imagery: "\u9752\u5E74\u7AD9\u5728\u6CE2\u6D9B\u8D77\u4F0F\u7684\u6D77\u8FB9\uFF0C\u7528\u65E0\u9650\u7B26\u53F7\u7684\u4E1D\u5E26\u7075\u6D3B\u629B\u63A5\u7740\u4E24\u679A\u661F\u5E01\u3002",
    upright: "\u65E0\u9650\u5F62\u7EF3\u73AF\u4E0E\u8D77\u4F0F\u6D77\u9762\u63D0\u793A\u5728\u53D8\u5316\u4E2D\u534F\u8C03\u591A\u9879\u4E8B\u52A1\u3002\u5EFA\u7ACB\u53EF\u6301\u7EED\u7684\u4F18\u5148\u987A\u4F4D\u3002",
    reversed: "\u4E8B\u52A1\u53EF\u80FD\u8D85\u8FC7\u5904\u7406\u80FD\u529B\uFF0C\u6216\u9891\u7E41\u5207\u6362\u63A9\u76D6\u7F3A\u5C11\u53D6\u820D\u3002\u51CF\u5C11\u540C\u65F6\u627F\u8BFA\u3002"
  },
  "pentacles-03": {
    element: "\u571F",
    numerology: "3 \xB7 \u53D1\u5C55\u4E0E\u534F\u4F5C",
    symbolism: ["\u77F3\u5320", "\u62F1\u9876", "\u56FE\u7EB8\u4E0E\u5408\u4F5C\u8005"],
    imagery: "\u5E74\u8F7B\u5DE5\u5320\u7AD9\u5728\u68AF\u5B50\u4E0A\u96D5\u7422\u77F3\u67F1\uFF0C\u5EFA\u7B51\u5E08\u4E0E\u4FEE\u58EB\u5728\u4E00\u65C1\u62FF\u7740\u56FE\u7EB8\u8BA8\u8BBA\u3002",
    upright: "\u77F3\u5320\u4E0E\u5408\u4F5C\u8005\u63D0\u793A\u6280\u827A\u3001\u5206\u5DE5\u548C\u53CD\u9988\u5171\u540C\u5851\u9020\u6210\u679C\u3002\u660E\u786E\u8D28\u91CF\u6807\u51C6\u3002",
    reversed: "\u80FD\u529B\u53EF\u80FD\u672A\u83B7\u627F\u8BA4\uFF0C\u6216\u534F\u4F5C\u56E0\u6807\u51C6\u4E0D\u4E00\u81F4\u800C\u505C\u6EDE\u3002\u91CD\u65B0\u6821\u51C6\u89D2\u8272\u4E0E\u4EA4\u4ED8\u3002"
  },
  "pentacles-04": {
    element: "\u571F",
    numerology: "4 \xB7 \u7ED3\u6784\u4E0E\u7A33\u5B9A",
    symbolism: ["\u6000\u62B1\u661F\u5E01", "\u5934\u9876\u4E0E\u53CC\u8DB3\u7684\u5E01", "\u8FDC\u57CE"],
    imagery: "\u7537\u5B50\u7D27\u7D27\u62B1\u7740\u4E00\u679A\u661F\u5E01\uFF0C\u5934\u9876\u4E0E\u811A\u4E0B\u5404\u538B\u7740\u4E00\u679A\uFF0C\u80CC\u540E\u662F\u7A33\u56FA\u7684\u57CE\u5E02\u3002",
    upright: "\u56DB\u5468\u661F\u5E01\u4F53\u73B0\u4FDD\u62A4\u8D44\u6E90\u3001\u8FB9\u754C\u548C\u5DF2\u7D2F\u79EF\u6210\u679C\u3002\u8861\u91CF\u7A33\u5B9A\u4E0E\u6D41\u52A8\u5982\u4F55\u517C\u987E\u3002",
    reversed: "\u53EF\u80FD\u5F00\u59CB\u653E\u677E\u63A7\u5236\uFF0C\u4E5F\u53EF\u80FD\u66F4\u5BB3\u6015\u5931\u53BB\u3002\u5224\u65AD\u4FDD\u7559\u3001\u5206\u4EAB\u4E0E\u652F\u51FA\u7684\u771F\u5B9E\u6210\u672C\u3002"
  },
  "pentacles-05": {
    element: "\u571F",
    numerology: "5 \xB7 \u51B2\u7A81\u4E0E\u91CD\u65B0\u8C03\u6574",
    symbolism: ["\u96EA\u4E2D\u4E24\u4EBA", "\u4E94\u5E01\u5F69\u7A97", "\u62D0\u6756"],
    imagery: "\u5BD2\u51AC\u96EA\u591C\u91CC\uFF0C\u4E24\u4E2A\u8863\u886B\u5355\u8584\u7684\u4EBA\u8D70\u8FC7\u660E\u4EAE\u7684\u6559\u5802\u5F69\u7A97\u524D\u5374\u672A\u62AC\u5934\u6C42\u52A9\u3002",
    upright: "\u96EA\u4E2D\u884C\u4EBA\u548C\u4EAE\u7A97\u63D0\u793A\u532E\u4E4F\u3001\u88AB\u6392\u9664\u6216\u4E0D\u77E5\u9053\u63F4\u52A9\u5728\u54EA\u91CC\u3002\u6CBF\u53EF\u63A5\u8FD1\u7684\u6E20\u9053\u5BFB\u627E\u652F\u6301\u3002",
    reversed: "\u652F\u6301\u53EF\u80FD\u5F00\u59CB\u53EF\u5F97\uFF0C\u4E5F\u53EF\u80FD\u4ECD\u56E0\u7F9E\u803B\u611F\u800C\u6CA1\u6709\u7533\u8BF7\u3002\u786E\u8BA4\u6700\u73B0\u5B9E\u7684\u6C42\u52A9\u5165\u53E3\u3002"
  },
  "pentacles-06": {
    element: "\u571F",
    numerology: "6 \xB7 \u4FEE\u590D\u4E0E\u4EA4\u6362",
    symbolism: ["\u5929\u5E73", "\u65BD\u4E88\u7684\u624B", "\u8DEA\u7740\u7684\u4EBA"],
    imagery: "\u5BCC\u5546\u4E00\u624B\u6258\u7740\u5929\u5E73\uFF0C\u4E00\u624B\u5411\u4E24\u4F4D\u8DEA\u5750\u7684\u7A77\u4EBA\u516C\u5E73\u5206\u53D1\u91D1\u5E01\u3002",
    upright: "\u5929\u5E73\u63D0\u793A\u5206\u914D\u4E0E\u4E92\u60E0\u3002\u6CE8\u610F\u7ED9\u4E88\u8005\u3001\u63A5\u53D7\u8005\u53CA\u5176\u6743\u529B\u5DEE\u5F02\u3002",
    reversed: "\u63F4\u52A9\u53EF\u80FD\u9644\u5E26\u9690\u5F62\u6761\u4EF6\uFF0C\u6216\u4E92\u60E0\u957F\u671F\u4E0D\u5BF9\u7B49\u3002\u660E\u786E\u6536\u652F\u548C\u5404\u65B9\u8FB9\u754C\u3002"
  },
  "pentacles-07": {
    element: "\u571F",
    numerology: "7 \xB7 \u8BC4\u4F30\u4E0E\u8BD5\u70BC",
    symbolism: ["\u501A\u9504\u89C2\u5BDF", "\u4E03\u679A\u661F\u5E01", "\u690D\u682A"],
    imagery: "\u519C\u592B\u501A\u7740\u9504\u5934\u51DD\u89C6\u957F\u6EE1\u661F\u5E01\u7684\u704C\u6728\u4E1B\uFF0C\u601D\u8003\u7740\u8015\u8018\u4E0E\u6536\u83B7\u7684\u6BD4\u4F8B\u3002",
    upright: "\u501A\u9504\u505C\u770B\u610F\u5473\u7740\u7D2F\u79EF\u5DF2\u6709\u8FF9\u8C61\uFF0C\u4F46\u8FD8\u9700\u8981\u8BC4\u4F30\u65F6\u95F4\u3001\u56DE\u62A5\u4E0E\u7EE7\u7EED\u6295\u5165\u7684\u6761\u4EF6\u3002",
    reversed: "\u6295\u5165\u4E0E\u4EA7\u51FA\u53EF\u80FD\u4E0D\u6210\u6BD4\u4F8B\uFF0C\u4E5F\u53EF\u80FD\u53EA\u56E0\u6025\u4E8E\u6536\u6210\u800C\u6539\u53D8\u8BA1\u5212\u3002\u7528\u9636\u6BB5\u6307\u6807\u5224\u65AD\u3002"
  },
  "pentacles-08": {
    element: "\u571F",
    numerology: "8 \xB7 \u63A8\u8FDB\u4E0E\u7EC3\u4E60",
    symbolism: ["\u5DE5\u5320", "\u51FF\u5B50", "\u4F9D\u6B21\u60AC\u6302\u7684\u661F\u5E01"],
    imagery: "\u5DE5\u5320\u5750\u5728\u957F\u51F3\u4E0A\u4E13\u5FC3\u81F4\u5FD7\u5730\u96D5\u523B\u4E00\u679A\u53C8\u4E00\u679A\u661F\u5E01\uFF0C\u65C1\u8FB9\u5DF2\u6446\u597D\u6210\u54C1\u3002",
    upright: "\u51FF\u523B\u4E0E\u60AC\u6302\u661F\u5E01\u4F53\u73B0\u53CD\u590D\u7EC3\u4E60\u3001\u8D28\u91CF\u79EF\u7D2F\u4E0E\u6301\u7EED\u6253\u78E8\u3002\u7528\u53CD\u9988\u7EA0\u6B63\u52A8\u4F5C\u3002",
    reversed: "\u91CD\u590D\u53EF\u80FD\u8BA9\u6280\u80FD\u505C\u6EDE\uFF0C\u5B8C\u7F8E\u4E3B\u4E49\u4E5F\u53EF\u80FD\u59A8\u788D\u4EA4\u4ED8\u3002\u533A\u5206\u5FC5\u8981\u7EC3\u4E60\u4E0E\u65E0\u6548\u6D88\u8017\u3002"
  },
  "pentacles-09": {
    element: "\u571F",
    numerology: "9 \xB7 \u7D2F\u79EF\u4E0E\u6574\u5408",
    symbolism: ["\u8461\u8404\u56ED", "\u515C\u5E3D\u730E\u9E70", "\u8717\u725B"],
    imagery: "\u8863\u7740\u534E\u8D35\u7684\u5973\u5B50\u6F2B\u6B65\u5728\u4E30\u7855\u7684\u8461\u8404\u56ED\u4E2D\uFF0C\u624B\u81C2\u4E0A\u505C\u7740\u4E00\u53EA\u6234\u773C\u7F69\u7684\u730E\u9E70\u3002",
    upright: "\u8461\u8404\u56ED\u4E0E\u730E\u9E70\u63D0\u793A\u6280\u80FD\u3001\u8D44\u6E90\u548C\u81EA\u6211\u7BA1\u7406\u5E26\u6765\u7684\u81EA\u4E3B\u3002\u7559\u51FA\u4EAB\u7528\u6210\u679C\u7684\u7A7A\u95F4\u3002",
    reversed: "\u4F53\u9762\u7684\u751F\u6D3B\u53EF\u80FD\u4F9D\u8D56\u770B\u4E0D\u89C1\u7684\u652F\u6491\uFF0C\u6216\u72EC\u7ACB\u53D8\u6210\u5B64\u7ACB\u3002\u91CD\u65B0\u6838\u5BF9\u6210\u672C\u4E0E\u9700\u6C42\u3002"
  },
  "pentacles-10": {
    element: "\u571F",
    numerology: "10 \xB7 \u5B8C\u6210\u4E0E\u8F6C\u4EA4",
    symbolism: ["\u5BB6\u65CF\u95E8\u5ECA", "\u4E24\u6761\u72D7", "\u5341\u679A\u661F\u5E01"],
    imagery: "\u957F\u8005\u5750\u5728\u77F3\u62F1\u95E8\u524D\uFF0C\u8EAB\u8FB9\u662F\u5BB6\u4EBA\u4E0E\u730E\u72AC\uFF0C\u5341\u679A\u661F\u5E01\u6309\u751F\u547D\u4E4B\u6811\u6392\u5217\u3002",
    upright: "\u5BB6\u65CF\u95E8\u5ECA\u63D0\u793A\u957F\u671F\u8D44\u6E90\u3001\u5236\u5EA6\u4E0E\u8DE8\u9636\u6BB5\u4F20\u627F\u3002\u68C0\u67E5\u79EF\u7D2F\u80FD\u5426\u88AB\u4E0B\u4E00\u9636\u6BB5\u63A5\u624B\u3002",
    reversed: "\u5B58\u91CF\u8D44\u6E90\u53EF\u80FD\u56E0\u6CBB\u7406\u3001\u7EE7\u627F\u6216\u4EF7\u503C\u51B2\u7A81\u53D8\u5F97\u8106\u5F31\u3002\u67E5\u6E05\u8D23\u4EFB\u3001\u5F52\u5C5E\u4E0E\u671F\u9650\u3002"
  },
  "pentacles-11": {
    element: "\u571F",
    numerology: "\u4F8D\u4ECE\uFF1A\u5B66\u4E60\u3001\u6D88\u606F\u4E0E\u8BD5\u63A2",
    symbolism: ["\u51DD\u89C6\u661F\u5E01", "\u7281\u8FC7\u7684\u7530\u5730", "\u8FDC\u5C71"],
    imagery: "\u5E74\u8F7B\u4F8D\u4ECE\u7AD9\u5728\u5F00\u9614\u7530\u91CE\u4E0A\uFF0C\u53CC\u624B\u5C0F\u5FC3\u7FFC\u7FFC\u5730\u6367\u7740\u4E00\u679A\u661F\u5E01\u7AEF\u8BE6\u3002",
    upright: "\u4F8D\u4ECE\u7AEF\u8BE6\u661F\u5E01\uFF0C\u63D0\u793A\u4ECE\u5177\u4F53\u673A\u4F1A\u5B66\u4E60\u3002\u9002\u5408\u628A\u76EE\u6807\u8F6C\u6362\u6210\u4E00\u4E2A\u53EF\u7EC3\u4E60\u7684\u6280\u80FD\u3002",
    reversed: "\u8BA1\u5212\u53EF\u80FD\u505C\u5728\u5174\u8DA3\u6216\u9884\u7B97\u4E0A\uFF0C\u7F3A\u5C11\u91CD\u590D\u884C\u52A8\u3002\u4EE5\u5C0F\u989D\u6295\u5165\u68C0\u9A8C\u53EF\u6301\u7EED\u6027\u3002"
  },
  "pentacles-12": {
    element: "\u571F",
    numerology: "\u9A91\u58EB\uFF1A\u52A8\u5458\u3001\u63A8\u8FDB\u4E0E\u5B9E\u8DF5",
    symbolism: ["\u9759\u7ACB\u9ED1\u9A6C", "\u624B\u6258\u661F\u5E01", "\u8015\u5730"],
    imagery: "\u8EAB\u62AB\u91CD\u7532\u7684\u9A91\u58EB\u9A91\u5728\u9ED1\u9A6C\u4E0A\u7A33\u7A33\u505C\u9A7B\uFF0C\u624B\u6367\u661F\u5E01\u51DD\u89C6\u7740\u524D\u65B9\u7684\u8015\u5730\u3002",
    upright: "\u9759\u7ACB\u9ED1\u9A6C\u63D0\u793A\u7A33\u5065\u6267\u884C\u3001\u8D1F\u8D23\u7684\u8282\u594F\u4E0E\u843D\u5B9E\u7EC6\u8282\u3002\u7528\u53EF\u9760\u6027\u79EF\u7D2F\u6210\u679C\u3002",
    reversed: "\u8C28\u614E\u53EF\u80FD\u53D8\u6210\u505C\u6EDE\uFF0C\u6216\u4F8B\u884C\u4E8B\u52A1\u5DF2\u5931\u53BB\u610F\u4E49\u3002\u68C0\u67E5\u6D41\u7A0B\u8BE5\u7EE7\u7EED\u8FD8\u662F\u7B80\u5316\u3002"
  },
  "pentacles-13": {
    element: "\u571F",
    numerology: "\u738B\u540E\uFF1A\u5185\u5316\u3001\u7167\u6599\u4E0E\u57F9\u80B2",
    symbolism: ["\u819D\u4E0A\u661F\u5E01", "\u91CE\u5154", "\u7E41\u82B1"],
    imagery: "\u661F\u5E01\u738B\u540E\u5750\u5728\u7E41\u82B1\u56F4\u7ED5\u7684\u738B\u5EA7\u4E0A\uFF0C\u6000\u62B1\u661F\u5E01\u6E29\u67D4\u4F4E\u5934\u6CE8\u89C6\uFF0C\u811A\u8FB9\u6709\u767D\u5154\u5954\u8DD1\u3002",
    upright: "\u661F\u5E01\u3001\u7E41\u82B1\u4E0E\u91CE\u5154\u63D0\u793A\u52A1\u5B9E\u7167\u6599\uFF0C\u4F7F\u751F\u6D3B\u3001\u8EAB\u4F53\u4E0E\u8D44\u6E90\u5F7C\u6B64\u652F\u6491\u3002",
    reversed: "\u7167\u6599\u4ED6\u4EBA\u53EF\u80FD\u6324\u538B\u81EA\u6211\u8D44\u6E90\uFF0C\u4E5F\u53EF\u80FD\u7531\u7269\u8D28\u7126\u8651\u4E3B\u5BFC\u3002\u91CD\u65B0\u8861\u91CF\u53EF\u63D0\u4F9B\u7684\u4EFD\u91CF\u3002"
  },
  "pentacles-14": {
    element: "\u571F",
    numerology: "\u56FD\u738B\uFF1A\u7EDF\u7B79\u3001\u8D23\u4EFB\u4E0E\u5916\u5728\u6267\u884C",
    symbolism: ["\u725B\u9996\u738B\u5EA7", "\u8461\u8404\u85E4", "\u661F\u5E01\u4E0E\u6743\u6756"],
    imagery: "\u661F\u5E01\u56FD\u738B\u62AB\u7740\u8461\u8404\u85E4\u957F\u888D\u7A33\u5750\u516C\u725B\u5B9D\u5EA7\uFF0C\u4E00\u624B\u6301\u6743\u6756\u3001\u4E00\u624B\u6276\u7740\u661F\u5E01\u3002",
    upright: "\u725B\u9996\u738B\u5EA7\u4E0E\u8461\u8404\u85E4\u4F53\u73B0\u79EF\u7D2F\u3001\u6CBB\u7406\u4E0E\u5BF9\u73B0\u5B9E\u6210\u679C\u7684\u8D23\u4EFB\u3002\u8BA9\u8D44\u6E90\u80FD\u6301\u7EED\u5E76\u60E0\u53CA\u53C2\u4E0E\u8005\u3002",
    reversed: "\u7BA1\u7406\u53EF\u80FD\u6ED1\u5411\u56E4\u79EF\u3001\u5730\u4F4D\u6267\u7740\u6216\u77ED\u671F\u9010\u5229\u3002\u68C0\u67E5\u6536\u76CA\u662F\u5426\u4EE5\u957F\u671F\u97E7\u6027\u4E3A\u4EE3\u4EF7\u3002"
  }
};

// src/fieldwork.ts
function lens(look, resource, obstacle) {
  return { look, resource, obstacle };
}
var FIELDWORK = {
  "major-00": lens(
    "\u4ED6\u7684\u773C\u775B\u671B\u5411\u54EA\u91CC\uFF1F\u811A\u4E0B\u548C\u89C6\u7EBF\u91CC\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F",
    "\u628A\u76EE\u5149\u653E\u8FDC\uFF0C\u7ED9\u964C\u751F\u7684\u4E8B\u7559\u4E00\u6B21\u5C0F\u8BD5\u7684\u673A\u4F1A\u3002",
    "\u4E00\u76F4\u4EF0\u671B\u8FDC\u5904\uFF0C\u53EF\u80FD\u6F0F\u770B\u811A\u8FB9\u7684\u843D\u5DEE\u3002"
  ),
  "major-01": lens(
    "\u6CBF\u7740\u4E24\u53EA\u624B\u7684\u65B9\u5411\u753B\u4E00\u6761\u7EBF\u3002\u684C\u4E0A\u7684\u4E1C\u897F\u5728\u8FD9\u6761\u7EBF\u7684\u54EA\u4E00\u6BB5\uFF1F",
    "\u6311\u4E00\u4EF6\u73B0\u6210\u7684\u5DE5\u5177\uFF0C\u628A\u60F3\u6CD5\u843D\u5230\u684C\u9762\u4E0A\u3002",
    "\u684C\u4E0A\u6837\u6837\u9F50\u5168\uFF0C\u4E5F\u53EF\u80FD\u8BA9\u6211\u5FD9\u7740\u5C55\u793A\uFF0C\u8FDF\u8FDF\u6CA1\u6709\u5F00\u5DE5\u3002"
  ),
  "major-02": lens(
    "\u5E37\u5E55\u6321\u4F4F\u4E86\u4EC0\u4E48\uFF1F\u624B\u91CC\u7684\u5377\u8F74\u9732\u51FA\u4E86\u591A\u5C11\uFF1F",
    "\u5148\u5206\u6E05\u5DF2\u77E5\u548C\u906E\u4F4F\u7684\u90E8\u5206\uFF0C\u7ED9\u672A\u51B3\u7684\u95EE\u9898\u7559\u767D\u3002",
    "\u82E5\u53EA\u9694\u7740\u5E37\u5E55\u731C\u6D4B\uFF0C\u6211\u4F1A\u9519\u8FC7\u53EF\u4EE5\u76F4\u63A5\u8BE2\u95EE\u7684\u4E8B\u5B9E\u3002"
  ),
  "major-03": lens(
    "\u4ECE\u9EA6\u7A57\u770B\u5230\u5750\u57AB\u3002\u54EA\u4E9B\u5730\u65B9\u50CF\u88AB\u7167\u6599\u8FC7\uFF1F",
    "\u8BA9\u73AF\u5883\u8212\u670D\u4E00\u70B9\uFF0C\u7ED9\u6B63\u5728\u751F\u957F\u7684\u4E8B\u7269\u4E00\u4E9B\u65F6\u95F4\u3002",
    "\u7167\u987E\u6BCF\u4E00\u682A\u9EA6\u5B50\uFF0C\u53EF\u80FD\u8BA9\u6211\u5FD8\u8BB0\u81EA\u5DF1\u7684\u4F59\u529B\u3002"
  ),
  "major-04": lens(
    "\u770B\u770B\u5EA7\u6905\u8FB9\u89D2\u548C\u4EBA\u7269\u7684\u817F\u3002\u4EC0\u4E48\u80FD\u79FB\u52A8\uFF0C\u4EC0\u4E48\u5F88\u575A\u56FA\uFF1F",
    "\u7ED9\u6DF7\u4E71\u7684\u6D41\u7A0B\u6DFB\u4E00\u6761\u6E05\u695A\u7684\u89C4\u5219\u3002",
    "\u89C4\u5219\u4E5F\u4F1A\u50CF\u77F3\u5EA7\u4E00\u6837\u6C89\uFF0C\u632A\u52A8\u65F6\u8981\u82B1\u529B\u6C14\u3002"
  ),
  "major-05": lens(
    "\u94A5\u5319\u3001\u624B\u52BF\u4E0E\u4E0B\u65B9\u4E24\u4E2A\u4EBA\uFF0C\u54EA\u4E00\u5904\u5148\u5438\u5F15\u4F60\uFF1F",
    "\u8BF7\u6709\u7ECF\u9A8C\u7684\u4EBA\u6F14\u793A\u4E00\u904D\uFF0C\u501F\u73B0\u6210\u7684\u529E\u6CD5\u5165\u95E8\u3002",
    "\u82E5\u53EA\u8BA4\u4E00\u79CD\u4F20\u6388\u65B9\u5F0F\uFF0C\u624B\u91CC\u7684\u94A5\u5319\u4E5F\u53EF\u80FD\u7528\u4E0D\u4E0A\u3002"
  ),
  "major-06": lens(
    "\u5206\u522B\u8FFD\u8E2A\u4E24\u4EBA\u7684\u89C6\u7EBF\u3002\u8C01\u770B\u5411\u8C01\uFF0C\u8C01\u770B\u5411\u4E0A\u65B9\uFF1F",
    "\u5148\u8BF4\u6E05\u5404\u81EA\u770B\u91CD\u4EC0\u4E48\uFF0C\u518D\u4E00\u8D77\u9009\u62E9\u3002",
    "\u7AD9\u5728\u4E00\u8D77\u4E5F\u53EF\u80FD\u770B\u5411\u4E0D\u540C\u5730\u65B9\uFF0C\u6211\u6709\u6CA1\u6709\u6F0F\u95EE\u5BF9\u65B9\uFF1F"
  ),
  "major-07": lens(
    "\u4E24\u53EA\u65AF\u82AC\u514B\u65AF\u9762\u5411\u54EA\u91CC\uFF1F\u8F66\u4E0A\u7684\u4EBA\u9760\u4EC0\u4E48\u534F\u8C03\u5B83\u4EEC\uFF1F",
    "\u5148\u7ED9\u4E0D\u540C\u7684\u529B\u91CF\u7EA6\u5B9A\u4E00\u4E2A\u5171\u540C\u65B9\u5411\u3002",
    "\u592A\u60F3\u8BA9\u8F66\u5F80\u524D\uFF0C\u53EF\u80FD\u6CA1\u5F04\u6E05\u4E24\u8FB9\u7684\u8282\u594F\u3002"
  ),
  "major-08": lens(
    "\u624B\u548C\u72EE\u5B50\u7684\u5634\u600E\u6837\u63A5\u89E6\uFF1F\u753B\u91CC\u8FD8\u6709\u54EA\u4E9B\u67D4\u8F6F\u7684\u7EBF\u6761\uFF1F",
    "\u6E29\u548C\u3001\u6301\u7EED\u5730\u63A5\u8FD1\u4E00\u4EF6\u8BA9\u6211\u5BB3\u6015\u7684\u4E8B\u3002",
    "\u5982\u679C\u4E00\u76F4\u8981\u6C42\u81EA\u5DF1\u4FDD\u6301\u6E29\u548C\uFF0C\u6211\u4F1A\u4E0D\u4F1A\u5FFD\u7565\u4E86\u9700\u8981\u9000\u5F00\u7684\u4FE1\u53F7\uFF1F"
  ),
  "major-09": lens(
    "\u706F\u79BB\u5730\u9762\u6709\u591A\u9AD8\uFF1F\u5149\u80FD\u8BA9\u4F60\u770B\u6E05\u591A\u957F\u7684\u4E00\u6BB5\u8DEF\uFF1F",
    "\u7559\u4E00\u6BB5\u5B89\u9759\u65F6\u95F4\uFF0C\u5148\u770B\u6E05\u811A\u4E0B\u7684\u4E00\u6B65\u3002",
    "\u4E60\u60EF\u72EC\u81EA\u627E\u8DEF\uFF0C\u53EF\u80FD\u9519\u8FC7\u4E86\u540C\u884C\u7684\u4EBA\u3002"
  ),
  "major-10": lens(
    "\u770B\u8F6E\u7F18\u4E0E\u56DB\u89D2\u3002\u5982\u679C\u8F6E\u5B50\u8F6C\u8D77\u6765\uFF0C\u54EA\u4E9B\u4F4D\u7F6E\u770B\u8D77\u6765\u4E0D\u52A8\uFF1F",
    "\u627E\u51FA\u77ED\u671F\u53D8\u5316\u91CC\u4ECD\u7136\u53EF\u7528\u7684\u652F\u70B9\u3002",
    "\u53EA\u7B49\u8F6E\u5B50\u8F6C\u5230\u5408\u9002\u7684\u4F4D\u7F6E\uFF0C\u5BB9\u6613\u9519\u8FC7\u80FD\u4E3B\u52A8\u505A\u7684\u4E8B\u3002"
  ),
  "major-11": lens(
    "\u5929\u5E73\u548C\u5251\u5206\u522B\u5728\u54EA\u53EA\u624B\uFF1F\u5B83\u4EEC\u505A\u7684\u4E8B\u6709\u4F55\u4E0D\u540C\uFF1F",
    "\u5148\u6BD4\u8F83\u4E24\u8FB9\u7684\u8BC1\u636E\uFF0C\u518D\u505A\u6E05\u695A\u7684\u53D6\u820D\u3002",
    "\u6025\u7740\u4E00\u5200\u5207\uFF0C\u53EF\u80FD\u8BA9\u5929\u5E73\u6CA1\u6765\u5F97\u53CA\u7AD9\u7A33\u3002"
  ),
  "major-12": lens(
    "\u5012\u8FC7\u6765\u770B\u8FD9\u5F20\u753B\uFF0C\u5934\u90E8\u7684\u5149\u5708\u4E0E\u817F\u7684\u59FF\u52BF\u6709\u4F55\u53D8\u5316\uFF1F",
    "\u505C\u4E00\u505C\uFF0C\u8BD5\u7740\u4ECE\u53E6\u4E00\u4E2A\u65B9\u5411\u770B\u96BE\u9898\u3002",
    "\u82E5\u6CA1\u6709\u7EA6\u5B9A\u91CD\u542F\u65F6\u95F4\uFF0C\u6682\u505C\u5BB9\u6613\u53D8\u6210\u6401\u7F6E\u3002"
  ),
  "major-13": lens(
    "\u4ECE\u767D\u9A6C\u770B\u5230\u8FDC\u5904\u7684\u4E24\u5EA7\u5854\u3002\u54EA\u91CC\u8FD8\u7559\u7740\u5149\uFF1F",
    "\u7ED9\u8FC7\u53BB\u7684\u4E00\u6BB5\u7ECF\u5386\u6536\u5C3E\uFF0C\u817E\u51FA\u4E00\u4E2A\u4F4D\u7F6E\u3002",
    "\u5982\u679C\u6025\u7740\u544A\u522B\u65E7\u9636\u6BB5\uFF0C\u6211\u53EF\u80FD\u5FD8\u4E86\u54EA\u4E9B\u7ECF\u9A8C\u8FD8\u60F3\u5E26\u8D70\u3002"
  ),
  "major-14": lens(
    "\u770B\u4E24\u53EA\u811A\u3001\u4E24\u53EA\u676F\u5B50\u3002\u54EA\u5904\u63A5\u89E6\u7740\u6C34\uFF0C\u54EA\u5904\u9760\u7740\u5730\u9762\uFF1F",
    "\u7528\u5C11\u91CF\u3001\u591A\u6B21\u7684\u8C03\u6574\u627E\u5230\u5408\u9002\u8282\u594F\u3002",
    "\u4E0D\u505C\u5730\u8C03\u6574\uFF0C\u53EF\u80FD\u8BA9\u521A\u5F00\u59CB\u7684\u5C1D\u8BD5\u6765\u4E0D\u53CA\u663E\u51FA\u6548\u679C\u3002"
  ),
  "major-15": lens(
    "\u770B\u4E24\u4E2A\u4EBA\u9888\u8FB9\u7684\u94FE\u73AF\u3002\u5B83\u548C\u8116\u5B50\u4E4B\u95F4\u8FD8\u6709\u591A\u5C11\u7A7A\u95F4\uFF1F",
    "\u5148\u8FA8\u8BA4\u7275\u5236\u81EA\u5DF1\u7684\u4E60\u60EF\uFF0C\u518D\u627E\u4E00\u70B9\u53EF\u9009\u62E9\u7684\u7A7A\u95F4\u3002",
    "\u770B\u89C1\u7A7A\u9699\u4E5F\u8981\u6838\u5B9E\u5B9E\u9645\u9650\u5236\uFF0C\u4E0D\u80FD\u628A\u56F0\u96BE\u90FD\u5F52\u7ED9\u81EA\u5DF1\u3002"
  ),
  "major-16": lens(
    "\u6700\u5148\u6CE8\u610F\u5230\u7684\u662F\u5854\u9876\u3001\u95EA\u7535\u8FD8\u662F\u5854\u5916\u7684\u4EBA\uFF1F\u7B2C\u4E8C\u773C\u5462\uFF1F",
    "\u7A81\u53D8\u8BA9\u539F\u6765\u4E0D\u7262\u9760\u7684\u90E8\u5206\u5BB9\u6613\u88AB\u770B\u89C1\u3002",
    "\u53EA\u76EF\u7740\u5854\u9876\u7684\u53D8\u5316\uFF0C\u53EF\u80FD\u6CA1\u987E\u5230\u773C\u4E0B\u9700\u8981\u5B89\u987F\u7684\u4E8B\u3002"
  ),
  "major-17": lens(
    "\u4E24\u53EA\u7F50\u5B50\u7684\u6C34\u5206\u522B\u6D41\u5411\u54EA\u91CC\uFF1F\u843D\u5730\u540E\u5206\u51FA\u4E86\u51E0\u6761\u6C34\u6D41\uFF1F",
    "\u628A\u4E00\u70B9\u7167\u6599\u7559\u7ED9\u811A\u8FB9\uFF0C\u53E6\u4E00\u70B9\u7559\u7ED9\u8FDC\u5904\u3002",
    "\u6C34\u6D41\u5411\u592A\u591A\u5730\u65B9\uFF0C\u53EF\u80FD\u5206\u6563\u6709\u9650\u7684\u7CBE\u529B\u3002"
  ),
  "major-18": lens(
    "\u4ECE\u6C34\u4E2D\u6CBF\u5C0F\u8DEF\u8D70\u5411\u53CC\u5854\uFF0C\u7ECF\u8FC7\u54EA\u4E9B\u751F\u7269\uFF1F\u8FDC\u5904\u8FD8\u80FD\u770B\u6E05\u5417\uFF1F",
    "\u628A\u770B\u4E0D\u6E05\u7684\u5730\u65B9\u5217\u51FA\u6765\uFF0C\u9010\u6BB5\u67E5\u8BC1\u3002",
    "\u5149\u7EBF\u4E0D\u8DB3\u65F6\uFF0C\u6211\u4F1A\u4E0D\u4F1A\u628A\u8FDC\u5904\u7684\u5F71\u5B50\u5F53\u6210\u5DF2\u77E5\u7684\u4E8B\uFF1F"
  ),
  "major-19": lens(
    "\u5899\u3001\u767D\u9A6C\u4E0E\u5B69\u5B50\uFF0C\u8C01\u5728\u5899\u524D\uFF1F\u7EA2\u65D7\u5F80\u54EA\u91CC\u5C55\u5F00\uFF1F",
    "\u7528\u76F4\u767D\u7684\u65B9\u5F0F\u5206\u4EAB\u4E00\u4EF6\u8BA9\u4EBA\u9AD8\u5174\u7684\u5C0F\u4E8B\u3002",
    "\u592A\u5E0C\u671B\u4EBA\u4EBA\u5F00\u5FC3\uFF0C\u53EF\u80FD\u6F0F\u542C\u4E86\u4E0D\u540C\u7684\u611F\u53D7\u3002"
  ),
  "major-20": lens(
    "\u53F7\u89D2\u548C\u4EBA\u7FA4\u662F\u600E\u6837\u6392\u5E03\u7684\uFF1F\u6BCF\u4E2A\u4EBA\u7684\u624B\u52BF\u76F8\u540C\u5417\uFF1F",
    "\u542C\u5230\u53CD\u9988\u540E\uFF0C\u5141\u8BB8\u81EA\u5DF1\u91CD\u65B0\u56DE\u5E94\u65E7\u95EE\u9898\u3002",
    "\u628A\u6BCF\u4E2A\u58F0\u97F3\u90FD\u542C\u6210\u53F7\u4EE4\uFF0C\u53EF\u80FD\u5FD8\u8BB0\u7B5B\u9009\u3002"
  ),
  "major-21": lens(
    "\u82B1\u73AF\u5185\u5916\u5206\u522B\u6709\u4EC0\u4E48\uFF1F\u4EBA\u7269\u7684\u53CC\u811A\u50CF\u5728\u505C\u7559\u8FD8\u662F\u79FB\u52A8\uFF1F",
    "\u4E3A\u4E00\u6BB5\u7ECF\u5386\u753B\u4E0A\u53E5\u53F7\uFF0C\u5E26\u8D70\u5DF2\u7ECF\u5B66\u4F1A\u7684\u4E1C\u897F\u3002",
    "\u592A\u60F3\u628A\u5706\u753B\u5F97\u5B8C\u7F8E\uFF0C\u53CD\u800C\u8FDF\u8FDF\u4E0D\u80AF\u6536\u5C3E\u3002"
  ),
  "wands-01": lens(
    "\u770B\u6728\u6756\u4E0A\u7684\u5AE9\u82BD\uFF0C\u518D\u770B\u7A7A\u4E2D\u98D8\u7740\u7684\u53F6\u7247\u3002\u54EA\u4E9B\u8FD8\u8FDE\u7740\u679D\u6761\uFF1F",
    "\u8D81\u597D\u5947\u5FC3\u8FD8\u5728\uFF0C\u5148\u505A\u4E00\u4E2A\u5C0F\u6837\u3002",
    "\u4E00\u65F6\u7684\u51B2\u52B2\u8FD8\u6CA1\u6709\u8BF4\u660E\u80FD\u6301\u7EED\u591A\u4E45\u3002"
  ),
  "wands-02": lens(
    "\u6709\u4E00\u6839\u6756\u88AB\u56FA\u5B9A\u7740\uFF0C\u53E6\u4E00\u6839\u5728\u54EA\u91CC\uFF1F\u4EBA\u624B\u4E2D\u7684\u7403\u6709\u591A\u5927\uFF1F",
    "\u7AD9\u7A33\u5DF2\u6709\u7684\u4F4D\u7F6E\uFF0C\u518D\u628A\u53EF\u80FD\u7684\u8DEF\u7EBF\u653E\u5230\u4E00\u8D77\u770B\u3002",
    "\u7AD9\u5728\u9AD8\u5904\u770B\u5730\u56FE\u592A\u4E45\uFF0C\u4E5F\u4F1A\u63A8\u8FDF\u771F\u6B63\u7684\u51FA\u53D1\u3002"
  ),
  "wands-03": lens(
    "\u6CBF\u7740\u4EBA\u7269\u7684\u76EE\u5149\uFF0C\u8FDC\u5904\u6C34\u9762\u4E0A\u6709\u54EA\u4E9B\u5C0F\u5F62\u72B6\uFF1F",
    "\u628A\u89C6\u7EBF\u653E\u5230\u5DF2\u7ECF\u51FA\u53D1\u7684\u4E8B\u4E0A\uFF0C\u7559\u610F\u56DE\u97F3\u3002",
    "\u53EA\u671B\u7740\u8FDC\u65B9\uFF0C\u53EF\u80FD\u5FFD\u7565\u8FD1\u5904\u9700\u8981\u7EE7\u7EED\u7167\u7BA1\u7684\u90E8\u5206\u3002"
  ),
  "wands-04": lens(
    "\u679D\u53F6\u642D\u6210\u7684\u6846\u91CC\uFF0C\u54EA\u4E9B\u4EBA\u4E3E\u8D77\u4E86\u624B\uFF1F",
    "\u8BA9\u4E00\u6B21\u9636\u6BB5\u6027\u5E86\u795D\u628A\u540C\u884C\u7684\u4EBA\u805A\u8D77\u6765\u3002",
    "\u5982\u679C\u53EA\u8FFD\u6C42\u573A\u9762\u70ED\u95F9\uFF0C\u8C01\u7684\u4ED8\u51FA\u8FD8\u6CA1\u88AB\u770B\u89C1\uFF1F"
  ),
  "wands-05": lens(
    "\u4E94\u6839\u6728\u6756\u5728\u54EA\u4E9B\u5730\u65B9\u4EA4\u53C9\uFF1F\u4EBA\u4EEC\u7684\u52A8\u4F5C\u65B9\u5411\u4E00\u81F4\u5417\uFF1F",
    "\u8BA9\u4E0D\u540C\u505A\u6CD5\u540C\u53F0\u8BD5\u4E00\u6B21\uFF0C\u770B\u770B\u5DEE\u522B\u3002",
    "\u6BCF\u4E2A\u4EBA\u90FD\u5728\u52A8\uFF0C\u82E5\u6CA1\u6709\u89C4\u5219\u5C31\u5F88\u96BE\u914D\u5408\u3002"
  ),
  "wands-06": lens(
    "\u82B1\u73AF\u5728\u51E0\u5904\u51FA\u73B0\uFF1F\u9A6C\u4E0A\u7684\u4EBA\u548C\u4EBA\u7FA4\u5904\u5728\u4EC0\u4E48\u9AD8\u5EA6\uFF1F",
    "\u8BF4\u51FA\u8FDB\u5C55\uFF0C\u4E5F\u7ED9\u652F\u6301\u6211\u7684\u4EBA\u7559\u4E2A\u4F4D\u7F6E\u3002",
    "\u6CE8\u610F\u529B\u90FD\u7ED9\u4E86\u7AD9\u5728\u524D\u9762\u7684\u4EBA\uFF0C\u5E55\u540E\u8D21\u732E\u5BB9\u6613\u88AB\u6F0F\u6389\u3002"
  ),
  "wands-07": lens(
    "\u9AD8\u5904\u7684\u4EBA\u770B\u5411\u54EA\u91CC\uFF1F\u4E0B\u9762\u90A3\u4E9B\u6728\u6756\u7684\u6301\u6709\u4EBA\u80FD\u770B\u6E05\u5417\uFF1F",
    "\u5148\u5B88\u4F4F\u6700\u503C\u5F97\u575A\u6301\u7684\u4E00\u6761\u8FB9\u754C\u3002",
    "\u770B\u4E0D\u6E05\u6765\u8005\u65F6\uFF0C\u6211\u4F1A\u4E0D\u4F1A\u9884\u5148\u628A\u6BCF\u4E2A\u4EBA\u90FD\u5F53\u6210\u963B\u529B\uFF1F"
  ),
  "wands-08": lens(
    "\u987A\u7740\u516B\u6839\u6756\u7684\u65B9\u5411\u5F80\u524D\u770B\u3002\u753B\u4E2D\u80FD\u627E\u5230\u6295\u51FA\u5B83\u4EEC\u7684\u4EBA\u5417\uFF1F",
    "\u628A\u5206\u6563\u7684\u52A8\u4F5C\u671D\u540C\u4E00\u4E2A\u76EE\u6807\u63A8\u8FDB\u3002",
    "\u901F\u5EA6\u5FEB\u7684\u65F6\u5019\uFF0C\u53EF\u80FD\u6CA1\u6709\u4EBA\u786E\u8BA4\u843D\u70B9\u3002"
  ),
  "wands-09": lens(
    "\u4ED6\u624B\u4E2D\u7684\u6756\u548C\u80CC\u540E\u7684\u4E00\u6392\u6756\u6709\u4F55\u4E0D\u540C\uFF1F\u4ED6\u7684\u989D\u5934\u5305\u7740\u4EC0\u4E48\uFF1F",
    "\u8FC7\u53BB\u7684\u7ECF\u9A8C\u53EF\u4EE5\u63D0\u9192\u6211\u63D0\u524D\u51C6\u5907\u3002",
    "\u4EFB\u52A1\u7ED3\u675F\u4E86\uFF0C\u8B66\u89C9\u4E5F\u53EF\u80FD\u8FD8\u6CA1\u6709\u677E\u4E0B\u6765\u3002"
  ),
  "wands-10": lens(
    "\u6728\u6756\u6321\u4F4F\u4E86\u54EA\u90E8\u5206\u89C6\u7EBF\uFF1F\u7EC8\u70B9\u9644\u8FD1\u8FD8\u6709\u591A\u8FDC\uFF1F",
    "\u628A\u96F6\u6563\u4EFB\u52A1\u6536\u5728\u4E00\u8D77\uFF0C\u96C6\u4E2D\u505A\u4E00\u6B21\u4EA4\u63A5\u3002",
    "\u62B1\u6EE1\u53CC\u624B\uFF0C\u53EF\u80FD\u8FDE\u524D\u9762\u7684\u8DEF\u4E5F\u770B\u4E0D\u6E05\u3002"
  ),
  "wands-11": lens(
    "\u4EBA\u7269\u5728\u770B\u6728\u6756\u7684\u54EA\u4E00\u6BB5\uFF1F\u8FDC\u666F\u91CC\u6709\u54EA\u4E9B\u989C\u8272\uFF1F",
    "\u8BA4\u771F\u89C2\u5BDF\u521A\u5192\u5934\u7684\u5174\u8DA3\uFF0C\u95EE\u4E00\u4E2A\u5177\u4F53\u95EE\u9898\u3002",
    "\u5982\u679C\u53EA\u987E\u6B23\u8D4F\u65B0\u70B9\u5B50\uFF0C\u53EF\u80FD\u8FDF\u8FDF\u6CA1\u6709\u8BD5\u8FC7\u5B83\u3002"
  ),
  "wands-12": lens(
    "\u770B\u9A6C\u7684\u524D\u8E44\uFF0C\u518D\u770B\u4EBA\u7684\u8EAB\u4F53\u3002\u54EA\u4E9B\u7EBF\u6761\u8BA9\u4F60\u611F\u5230\u901F\u5EA6\uFF1F",
    "\u501F\u8D77\u6B65\u65F6\u7684\u51B2\u52B2\u5148\u9A8C\u8BC1\u4E00\u4E2A\u5927\u80C6\u60F3\u6CD5\u3002",
    "\u4E00\u9F13\u4F5C\u6C14\u51B2\u51FA\u53BB\uFF0C\u53EF\u80FD\u8FD8\u6CA1\u6838\u5B9E\u65B9\u5411\u3002"
  ),
  "wands-13": lens(
    "\u5411\u65E5\u8475\u548C\u9ED1\u732B\u5206\u522B\u5728\u54EA\u91CC\uFF1F\u5B83\u4EEC\u628A\u76EE\u5149\u5E26\u5411\u54EA\u91CC\uFF1F",
    "\u7ED9\u8EAB\u8FB9\u7684\u4EBA\u4E00\u70B9\u70ED\u60C5\uFF0C\u4E5F\u5BB9\u5F97\u4E0B\u72EC\u5904\u7684\u7A7A\u95F4\u3002",
    "\u4E60\u60EF\u4E3A\u5927\u5BB6\u5E26\u52A8\u6C14\u6C1B\uFF0C\u53EF\u80FD\u5F88\u5C11\u7559\u610F\u81EA\u5DF1\u7D2F\u4E0D\u7D2F\u3002"
  ),
  "wands-14": lens(
    "\u738B\u5EA7\u4E0A\u7684\u7EB9\u6837\u548C\u811A\u8FB9\u7684\u5C0F\u751F\u7269\u6709\u54EA\u4E9B\u76F8\u50CF\u4E4B\u5904\uFF1F",
    "\u628A\u4E00\u4E2A\u60F3\u6CD5\u53D8\u6210\u5927\u5BB6\u53EF\u4EE5\u8DDF\u968F\u7684\u65B9\u5411\u3002",
    "\u592A\u65E9\u786E\u5B9A\u65B9\u5411\uFF0C\u53EF\u80FD\u538B\u4F4F\u5176\u4ED6\u4EBA\u7684\u597D\u70B9\u5B50\u3002"
  ),
  "cups-01": lens(
    "\u4ECE\u676F\u53E3\u8FFD\u4E00\u6761\u6C34\u6D41\uFF0C\u5B83\u6700\u540E\u843D\u5728\u54EA\u91CC\uFF1F",
    "\u7ED9\u521A\u51FA\u73B0\u7684\u611F\u53D7\u4E00\u4E2A\u53EF\u4EE5\u8868\u8FBE\u7684\u51FA\u53E3\u3002",
    "\u60C5\u7EEA\u6D8C\u4E0A\u6765\u65F6\uFF0C\u6211\u5BB9\u6613\u4E00\u6B21\u8BF4\u5F97\u592A\u6EE1\u3002"
  ),
  "cups-02": lens(
    "\u4E24\u53EA\u676F\u5B50\u9760\u5F97\u591A\u8FD1\uFF1F\u4E24\u4E2A\u4EBA\u7684\u624B\u5206\u522B\u4F38\u5411\u54EA\u91CC\uFF1F",
    "\u628A\u5F7C\u6B64\u613F\u610F\u4EA4\u6362\u7684\u4E8B\u8BF4\u5177\u4F53\u3002",
    "\u6211\u9012\u51FA\u4E86\u676F\u5B50\uFF0C\u4E5F\u53EF\u80FD\u8FD8\u6CA1\u786E\u8BA4\u5BF9\u65B9\u613F\u4E0D\u613F\u63A5\u3002"
  ),
  "cups-03": lens(
    "\u770B\u4E09\u53CC\u624B\u4E0E\u4E09\u53CC\u811A\u3002\u4F60\u80FD\u6CBF\u52A8\u4F5C\u753B\u51FA\u4E00\u4E2A\u5708\u5417\uFF1F",
    "\u8BF7\u670B\u53CB\u4E00\u8D77\u5E86\u795D\uFF0C\u8BA9\u559C\u60A6\u88AB\u542C\u89C1\u3002",
    "\u592A\u60F3\u878D\u5165\u8FD9\u4E2A\u5708\uFF0C\u53EF\u80FD\u6F0F\u6389\u81EA\u5DF1\u771F\u6B63\u7684\u611F\u53D7\u3002"
  ),
  "cups-04": lens(
    "\u5148\u6570\u5730\u9762\u4E0A\u7684\u676F\u5B50\uFF0C\u518D\u6CBF\u4EBA\u7269\u53CC\u81C2\u5411\u65C1\u8FB9\u770B\u3002\u8FD8\u53D1\u73B0\u4E86\u4EC0\u4E48\uFF1F",
    "\u7559\u65F6\u95F4\u5206\u8FA8\u81EA\u5DF1\u662F\u5426\u771F\u7684\u60F3\u63A5\u53D7\u3002",
    "\u628A\u6CE8\u610F\u529B\u653E\u5728\u5DF2\u6709\u9009\u62E9\u4E0A\uFF0C\u5BB9\u6613\u9519\u8FC7\u521A\u9012\u6765\u7684\u63D0\u8BAE\u3002"
  ),
  "cups-05": lens(
    "\u4E0D\u770B\u4EBA\u7269\uFF0C\u53EA\u6570\u676F\u5B50\u3002\u753B\u4E2D\u5012\u4E0B\u51E0\u53EA\uFF0C\u8FD8\u7AD9\u7740\u51E0\u53EA\uFF1F",
    "\u5141\u8BB8\u5931\u843D\u5B58\u5728\uFF0C\u4E5F\u770B\u4E00\u773C\u8FD8\u7ACB\u7740\u7684\u4E24\u53EA\u676F\u3002",
    "\u5982\u679C\u89C6\u7EBF\u4E00\u76F4\u671D\u4E0B\uFF0C\u53EF\u80FD\u5FD8\u8BB0\u8EAB\u540E\u8FD8\u6709\u53EF\u4EE5\u7528\u7684\u4E1C\u897F\u3002"
  ),
  "cups-06": lens(
    "\u770B\u82B1\u6735\u548C\u676F\u5B50\u5728\u8C01\u7684\u624B\u91CC\u3002\u4E24\u4E2A\u4EBA\u7684\u8EAB\u9AD8\u5DEE\u4E86\u591A\u5C11\uFF1F",
    "\u628A\u4EE5\u524D\u5F97\u5230\u8FC7\u7684\u7167\u6599\u6362\u6210\u4ECA\u5929\u80FD\u505A\u7684\u5C0F\u4E8B\u3002",
    "\u719F\u6089\u7684\u597D\u610F\uFF0C\u4E5F\u8981\u95EE\u73B0\u5728\u7684\u5BF9\u65B9\u662F\u5426\u60F3\u8981\u3002"
  ),
  "cups-07": lens(
    "\u54EA\u53EA\u676F\u91CC\u7684\u4E1C\u897F\u6700\u5148\u6293\u4F4F\u4F60\uFF1F\u5B83\u548C\u4E91\u5C42\u63A5\u5728\u4EC0\u4E48\u5730\u65B9\uFF1F",
    "\u8BA9\u51E0\u79CD\u60F3\u8C61\u5E76\u6392\u51FA\u73B0\uFF0C\u6682\u65F6\u4E0D\u6025\u7740\u5220\u53BB\u3002",
    "\u88AB\u6700\u8000\u773C\u7684\u753B\u9762\u5438\u5F15\u65F6\uFF0C\u6211\u8FD8\u6CA1\u770B\u8FC7\u5B9E\u73B0\u7684\u4EE3\u4EF7\u3002"
  ),
  "cups-08": lens(
    "\u7559\u4E0B\u7684\u676F\u5B50\u600E\u6837\u6392\u5217\uFF1F\u6CBF\u4EBA\u7269\u7684\u811A\u6B65\u80FD\u8D70\u5411\u54EA\u91CC\uFF1F",
    "\u6682\u65F6\u79BB\u5F00\u719F\u6089\u7684\u5B89\u6392\uFF0C\u770B\u770B\u8FD8\u6709\u4EC0\u4E48\u60F3\u63A2\u7D22\u3002",
    "\u8D70\u5F00\u4E5F\u53EF\u80FD\u63A8\u8FDF\u4E86\u4E00\u573A\u9700\u8981\u7684\u8C08\u8BDD\u3002"
  ),
  "cups-09": lens(
    "\u4EBA\u7269\u53CC\u81C2\u662F\u4EC0\u4E48\u59FF\u52BF\uFF1F\u676F\u5B50\u6CBF\u4EC0\u4E48\u5F62\u72B6\u6392\u5F00\uFF1F",
    "\u505C\u4E00\u4F1A\u513F\uFF0C\u8BF4\u51FA\u5DF2\u7ECF\u89C9\u5F97\u6EE1\u8DB3\u7684\u90E8\u5206\u3002",
    "\u4E60\u60EF\u5C55\u793A\u6EE1\u610F\u7684\u4E00\u9762\uFF0C\u53EF\u80FD\u5F88\u96BE\u627F\u8BA4\u4ECD\u6709\u7F3A\u53E3\u3002"
  ),
  "cups-10": lens(
    "\u770B\u5927\u4EBA\u548C\u5B69\u5B50\u7684\u624B\u81C2\uFF0C\u8C01\u62AC\u5934\uFF0C\u8C01\u671D\u5411\u5F7C\u6B64\uFF1F",
    "\u4ECE\u5171\u540C\u7684\u613F\u666F\u91CC\u627E\u5230\u53EF\u4E00\u8D77\u4EAB\u53D7\u7684\u65E5\u5E38\u3002",
    "\u82E5\u628A\u4E00\u5E45\u7406\u60F3\u56FE\u666F\u5F53\u4F5C\u6807\u51C6\uFF0C\u771F\u5B9E\u7684\u5DEE\u5F02\u5BB9\u6613\u88AB\u76D6\u4F4F\u3002"
  ),
  "cups-11": lens(
    "\u676F\u53E3\u51FA\u73B0\u4E86\u4EC0\u4E48\uFF1F\u4EBA\u7269\u548C\u5B83\u7684\u89C6\u7EBF\u600E\u6837\u76F8\u9047\uFF1F",
    "\u4E3A\u610F\u5916\u7684\u5C0F\u53D1\u73B0\u7559\u4E00\u70B9\u597D\u5947\u3002",
    "\u6BCF\u4E2A\u5C0F\u4FE1\u53F7\u90FD\u5F53\u6210\u7279\u522B\u7684\u6697\u793A\uFF0C\u4F1A\u8BA9\u6211\u5FFD\u7565\u522B\u7684\u53EF\u80FD\u3002"
  ),
  "cups-12": lens(
    "\u676F\u5B50\u5728\u8EAB\u524D\u8FD8\u662F\u8EAB\u540E\uFF1F\u9A6C\u7684\u6B65\u5B50\u80FD\u8BA9\u676F\u5B50\u4FDD\u6301\u5E73\u7A33\u5417\uFF1F",
    "\u7528\u6E29\u548C\u7684\u901F\u5EA6\u8868\u8FBE\u4E00\u4EFD\u9080\u8BF7\u3002",
    "\u53EA\u987E\u8BA9\u9080\u8BF7\u542C\u8D77\u6765\u52A8\u4EBA\uFF0C\u53EF\u80FD\u6CA1\u60F3\u6E05\u5982\u4F55\u5151\u73B0\u3002"
  ),
  "cups-13": lens(
    "\u8FD9\u53EA\u676F\u5B50\u7684\u76D6\u548C\u628A\u624B\u957F\u4EC0\u4E48\u6837\uFF1F\u6C34\u9762\u79BB\u5979\u591A\u8FDC\uFF1F",
    "\u5B89\u9759\u5730\u7167\u770B\u611F\u53D7\uFF0C\u7ED9\u81EA\u5DF1\u7559\u4E00\u70B9\u79C1\u5BC6\u7A7A\u95F4\u3002",
    "\u4E00\u76F4\u76EF\u7740\u81EA\u5DF1\u7684\u676F\u5B50\uFF0C\u53EF\u80FD\u6F0F\u542C\u4E86\u8EAB\u65C1\u7684\u56DE\u5E94\u3002"
  ),
  "cups-14": lens(
    "\u738B\u5EA7\u4E0B\u9762\u662F\u4EC0\u4E48\uFF1F\u8FDC\u5904\u7684\u8239\u548C\u8FD1\u5904\u7684\u4EBA\u6709\u4F55\u52A8\u9759\u4E4B\u522B\uFF1F",
    "\u5468\u56F4\u8D77\u4F0F\u65F6\uFF0C\u5148\u7A33\u4F4F\u81EA\u5DF1\u518D\u5F00\u53E3\u3002",
    "\u53EA\u987E\u8868\u73B0\u5F97\u5E73\u7A33\uFF0C\u53EF\u80FD\u6CA1\u6709\u8BF4\u51FA\u81EA\u5DF1\u7684\u771F\u5B9E\u9700\u8981\u3002"
  ),
  "swords-01": lens(
    "\u4ECE\u63E1\u67C4\u6CBF\u5251\u8EAB\u770B\u5230\u9876\u7AEF\uFF0C\u6700\u4E0A\u65B9\u6302\u7740\u4EC0\u4E48\uFF1F",
    "\u5148\u7528\u4E00\u53E5\u6E05\u695A\u7684\u8BDD\u70B9\u51FA\u8981\u89E3\u51B3\u7684\u95EE\u9898\u3002",
    "\u592A\u559C\u6B22\u4E00\u53E5\u8BDD\u5B9A\u8BBA\uFF0C\u53EF\u80FD\u5207\u6389\u5FC5\u8981\u7684\u80CC\u666F\u3002"
  ),
  "swords-02": lens(
    "\u5251\u5C16\u5411\u54EA\u91CC\u4F38\uFF1F\u4EBA\u7269\u5982\u679C\u60F3\u770B\u89C1\u6D77\u9762\uFF0C\u9700\u8981\u5148\u505A\u4EC0\u4E48\uFF1F",
    "\u6682\u7F13\u8868\u6001\uFF0C\u7ED9\u4E24\u79CD\u8BF4\u6CD5\u540C\u6837\u7684\u6838\u5B9E\u673A\u4F1A\u3002",
    "\u9632\u5907\u4E24\u8FB9\u7684\u540C\u65F6\uFF0C\u4E5F\u53EF\u80FD\u6321\u4F4F\u65B0\u4FE1\u606F\u3002"
  ),
  "swords-03": lens(
    "\u5148\u770B\u5FC3\u5F62\uFF0C\u518D\u770B\u80CC\u666F\u7684\u4E91\u548C\u96E8\u3002\u54EA\u4E9B\u7EBF\u6761\u7A7F\u8FC7\u4E86\u8F6E\u5ED3\uFF1F",
    "\u7ED9\u96BE\u53D7\u7684\u5730\u65B9\u4E00\u4E2A\u5177\u4F53\u540D\u5B57\uFF0C\u65B9\u4FBF\u6C9F\u901A\u3002",
    "\u4E00\u904D\u904D\u91CD\u590D\u4F24\u4EBA\u7684\u90A3\u53E5\u8BDD\uFF0C\u53EF\u80FD\u8BA9\u5176\u4ED6\u611F\u53D7\u6D88\u5931\u5728\u89C6\u91CE\u91CC\u3002"
  ),
  "swords-04": lens(
    "\u6BD4\u8F83\u5899\u4E0A\u4E09\u628A\u5251\u548C\u4E0B\u65B9\u4E00\u628A\u7684\u65B9\u5411\u3002\u5367\u50CF\u7684\u53CC\u624B\u5728\u54EA\u91CC\uFF1F",
    "\u6682\u65F6\u628A\u4E89\u8BBA\u653E\u4E0B\uFF0C\u7ED9\u81EA\u5DF1\u4E00\u6BB5\u4F11\u6574\u3002",
    "\u5982\u679C\u6CA1\u6709\u7EA6\u597D\u56DE\u6765\u8C08\u7684\u65F6\u95F4\uFF0C\u4F11\u6574\u53EF\u80FD\u62D6\u6210\u56DE\u907F\u3002"
  ),
  "swords-05": lens(
    "\u8FD1\u5904\u548C\u8FDC\u5904\u7684\u4EBA\u5206\u522B\u9762\u5411\u54EA\u91CC\uFF1F\u5730\u4E0A\u8FD8\u7559\u4E0B\u4E86\u4EC0\u4E48\uFF1F",
    "\u628A\u89C6\u7EBF\u4ECE\u624B\u91CC\u7684\u6536\u83B7\u79FB\u5411\u79BB\u573A\u7684\u4EBA\uFF0C\u68C0\u67E5\u4EE3\u4EF7\u3002",
    "\u53EA\u8BA1\u7B97\u81EA\u5DF1\u8D62\u4E86\u591A\u5C11\uFF0C\u53EF\u80FD\u6CA1\u7559\u610F\u5408\u4F5C\u5173\u7CFB\u7684\u53D8\u5316\u3002"
  ),
  "swords-06": lens(
    "\u6BD4\u8F83\u8239\u4E24\u8FB9\u6C34\u9762\u7684\u7EB9\u8DEF\uFF0C\u8239\u4E0A\u6709\u54EA\u4E9B\u4E0D\u540C\u59FF\u52BF\uFF1F",
    "\u8FC7\u6E21\u671F\u53EF\u4EE5\u501F\u52A9\u540C\u4F34\uFF0C\u4E5F\u5E26\u4E0A\u8FC7\u53BB\u7684\u7ECF\u9A8C\u3002",
    "\u82E5\u4E0D\u6574\u7406\uFF0C\u65E7\u95EE\u9898\u4E5F\u4F1A\u8DDF\u7740\u8239\u4E00\u8D77\u8D70\u3002"
  ),
  "swords-07": lens(
    "\u811A\u5C16\u548C\u8138\u671D\u540C\u4E00\u65B9\u5411\u5417\uFF1F\u5E26\u8D70\u4E0E\u7559\u4E0B\u7684\u5404\u6709\u51E0\u628A\uFF1F",
    "\u56DE\u5934\u68C0\u67E5\u9057\u6F0F\uFF0C\u6311\u51FA\u80FD\u5E26\u8D70\u7684\u90E8\u5206\u3002",
    "\u82E5\u53EA\u987E\u81EA\u5DF1\u7684\u5B89\u6392\uFF0C\u522B\u4EBA\u53EF\u80FD\u8FD8\u4E0D\u6E05\u695A\u6211\u6539\u4E86\u4EC0\u4E48\u3002"
  ),
  "swords-08": lens(
    "\u6CBF\u7740\u811A\u8FB9\u7684\u5730\u9762\u770B\u4E00\u5708\uFF0C\u5251\u4E0E\u5251\u4E4B\u95F4\u6709\u54EA\u4E9B\u7A7A\u9699\uFF1F",
    "\u5148\u627E\u4E00\u5904\u53EF\u4EE5\u6838\u5B9E\u7684\u5C0F\u7A7A\u95F4\uFF0C\u5FC5\u8981\u65F6\u8BF7\u4EBA\u5E2E\u5FD9\u3002",
    "\u628A\u6240\u6709\u9650\u5236\u90FD\u5F52\u7ED9\u60F3\u6CD5\uFF0C\u5BB9\u6613\u5FFD\u7565\u771F\u5B9E\u7684\u969C\u788D\u3002"
  ),
  "swords-09": lens(
    "\u5E8A\u6CBF\u7684\u4EBA\u5728\u505A\u4EC0\u4E48\uFF1F\u5251\u4E0E\u4EBA\u7269\u4E4B\u95F4\u9694\u7740\u4EC0\u4E48\u7A7A\u95F4\uFF1F",
    "\u628A\u8111\u6D77\u91CC\u76D8\u65CB\u7684\u62C5\u5FC3\u4E00\u6761\u6761\u5199\u6E05\u3002",
    "\u53CD\u590D\u5728\u5FC3\u91CC\u6392\u6F14\u6700\u574F\u7684\u7ED3\u679C\uFF0C\u53EF\u80FD\u6324\u6389\u4F11\u606F\u3002"
  ),
  "swords-10": lens(
    "\u4ECE\u6700\u6697\u7684\u5929\u7A7A\u5F80\u4E0B\u770B\uFF0C\u8FDC\u65B9\u6C34\u9762\u4E0A\u65B9\u6709\u4EC0\u4E48\u989C\u8272\uFF1F",
    "\u627F\u8BA4\u4E00\u6BB5\u7ECF\u5386\u5230\u4E86\u5C3D\u5934\uFF0C\u5141\u8BB8\u81EA\u5DF1\u5148\u4F11\u606F\u3002",
    "\u82E5\u628A\u8FD9\u4E00\u5E55\u5F53\u6210\u5168\u90E8\u672A\u6765\uFF0C\u8FDC\u5904\u7684\u4EAE\u8272\u5C31\u770B\u4E0D\u89C1\u4E86\u3002"
  ),
  "swords-11": lens(
    "\u770B\u770B\u8863\u6446\u3001\u5934\u53D1\u548C\u8FDC\u5904\u7684\u4E91\u3002\u5B83\u4EEC\u8BA9\u4F60\u89C9\u5F97\u98CE\u4ECE\u54EA\u91CC\u6765\uFF1F",
    "\u5BF9\u4E00\u4E2A\u65B0\u8BF4\u6CD5\u4FDD\u6301\u597D\u5947\uFF0C\u5148\u95EE\u6E05\u6765\u6E90\u3002",
    "\u56DB\u5904\u6536\u96C6\u6D88\u606F\uFF0C\u53EF\u80FD\u8BA9\u5C1A\u672A\u6838\u5B9E\u7684\u4E8B\u4F20\u5F97\u5F88\u5FEB\u3002"
  ),
  "swords-12": lens(
    "\u9A6C\u5934\u3001\u5251\u5C16\u4E0E\u6811\u68A2\uFF0C\u54EA\u4E9B\u6307\u5411\u76F8\u540C\uFF0C\u54EA\u4E9B\u4E0D\u540C\uFF1F",
    "\u6293\u4F4F\u5173\u952E\u95EE\u9898\uFF0C\u53CA\u65F6\u8BF4\u51FA\u81EA\u5DF1\u7684\u5224\u65AD\u3002",
    "\u6025\u4E8E\u56DE\u5E94\u65F6\uFF0C\u6211\u53EF\u80FD\u8FD8\u6CA1\u542C\u5B8C\u5BF9\u65B9\u7684\u8BDD\u3002"
  ),
  "swords-13": lens(
    "\u60F3\u8C61\u6709\u4EBA\u4ECE\u753B\u5916\u8D70\u6765\u3002\u4E00\u53EA\u624B\u6301\u5251\uFF0C\u53E6\u4E00\u53EA\u624B\u5728\u505A\u4EC0\u4E48\uFF1F",
    "\u5148\u9080\u8BF7\u5BF9\u65B9\u5F00\u53E3\uFF0C\u540C\u65F6\u8BB2\u6E05\u81EA\u5DF1\u7684\u8FB9\u754C\u3002",
    "\u82E5\u53EA\u5269\u4E0B\u6301\u5251\u7684\u59FF\u6001\uFF0C\u522B\u4EBA\u53EF\u80FD\u770B\u4E0D\u89C1\u9080\u8BF7\u3002"
  ),
  "swords-14": lens(
    "\u627E\u4E00\u627E\u738B\u5EA7\u4E0A\u7684\u7EB9\u6837\u3002\u4EBA\u7269\u7684\u8138\u548C\u5251\u5404\u671D\u54EA\u91CC\uFF1F",
    "\u7528\u516C\u5F00\u3001\u4E00\u81F4\u7684\u6807\u51C6\u5224\u65AD\u773C\u524D\u7684\u5206\u6B67\u3002",
    "\u592A\u4F9D\u8D56\u65E2\u5B9A\u7684\u5224\u65AD\u6807\u51C6\uFF0C\u53EF\u80FD\u6F0F\u6389\u4E2A\u522B\u5904\u5883\u3002"
  ),
  "pentacles-01": lens(
    "\u4ECE\u624B\u91CC\u7684\u661F\u5E01\u7A7F\u8FC7\u82B1\u56ED\u62F1\u95E8\uFF0C\u89C6\u7EBF\u6700\u540E\u843D\u5728\u54EA\u91CC\uFF1F",
    "\u628A\u773C\u524D\u5DF2\u6709\u7684\u8D44\u6E90\u7528\u5728\u4E00\u4E2A\u5177\u4F53\u8D77\u70B9\u3002",
    "\u63E1\u7740\u673A\u4F1A\u4E5F\u53EF\u80FD\u8FD8\u6CA1\u8FC8\u51FA\u8D70\u8FC7\u82B1\u56ED\u7684\u7B2C\u4E00\u6B65\u3002"
  ),
  "pentacles-02": lens(
    "\u7528\u773C\u775B\u6CBF\u7EF3\u73AF\u8D70\u4E00\u5708\u3002\u8FDC\u5904\u7684\u8239\u600E\u6837\u547C\u5E94\u8FD9\u4E2A\u5F62\u72B6\uFF1F",
    "\u5728\u4E24\u4EF6\u4E8B\u4E4B\u95F4\u7559\u51FA\u8C03\u6574\u7684\u4F59\u5730\u3002",
    "\u5982\u679C\u4E00\u76F4\u6765\u56DE\u5207\u6362\uFF0C\u624B\u4E0A\u5C31\u5F88\u96BE\u518D\u63A5\u4F4F\u522B\u7684\u4E8B\u3002"
  ),
  "pentacles-03": lens(
    "\u770B\u4E09\u4E2A\u4EBA\u7AD9\u7ACB\u7684\u9AD8\u5EA6\u548C\u624B\u91CC\u7684\u7269\u4EF6\uFF0C\u8C01\u80FD\u770B\u6E05\u54EA\u4E2A\u90E8\u5206\uFF1F",
    "\u8BA9\u719F\u6089\u4E0D\u540C\u73AF\u8282\u7684\u4EBA\u4E00\u8D77\u5BF9\u7167\u56FE\u7EB8\u3002",
    "\u5404\u81EA\u53EA\u77E5\u9053\u4E00\u90E8\u5206\uFF0C\u7F3A\u5C11\u6C9F\u901A\u5C31\u5BB9\u6613\u8FD4\u5DE5\u3002"
  ),
  "pentacles-04": lens(
    "\u6570\u4E00\u4E0B\u4ECE\u5934\u5230\u811A\u63A5\u89E6\u661F\u5E01\u7684\u4F4D\u7F6E\uFF0C\u53CC\u624B\u8FD8\u80FD\u505A\u4EC0\u4E48\uFF1F",
    "\u5148\u5B88\u4F4F\u6700\u9700\u8981\u7684\u90A3\u4EFD\u50A8\u5907\u3002",
    "\u6293\u7D27\u6BCF\u6837\u4E1C\u897F\u65F6\uFF0C\u53CC\u624B\u5F88\u96BE\u817E\u51FA\u6765\u3002"
  ),
  "pentacles-05": lens(
    "\u7A97\u5185\u7684\u989C\u8272\u548C\u7A97\u5916\u7684\u5730\u9762\u600E\u6837\u5F62\u6210\u5BF9\u6BD4\uFF1F\u4E24\u4EBA\u671D\u54EA\u8D70\uFF1F",
    "\u4E00\u8D77\u786E\u8BA4\u9644\u8FD1\u6709\u54EA\u4E9B\u53EF\u4EE5\u5B9E\u9645\u53D6\u5F97\u7684\u5E2E\u52A9\u3002",
    "\u770B\u89C1\u7A97\u91CC\u7684\u5149\u4E0D\u4EE3\u8868\u77E5\u9053\u5165\u53E3\uFF0C\u522B\u628A\u53EF\u89C1\u5F53\u4F5C\u53EF\u53CA\u3002"
  ),
  "pentacles-06": lens(
    "\u62FF\u5929\u5E73\u7684\u624B\u548C\u9012\u51FA\u4E1C\u897F\u7684\u624B\u5404\u5728\u5FD9\u4EC0\u4E48\uFF1F",
    "\u628A\u5206\u914D\u6807\u51C6\u8BF4\u51FA\u6765\uFF0C\u518D\u95EE\u5404\u81EA\u7684\u9700\u8981\u3002",
    "\u62FF\u7740\u5929\u5E73\u7684\u4EBA\u4E5F\u53EF\u80FD\u72EC\u81EA\u51B3\u5B9A\u4E86\u4EC0\u4E48\u7B97\u516C\u5E73\u3002"
  ),
  "pentacles-07": lens(
    "\u4EBA\u7269\u9760\u5728\u54EA\u91CC\uFF0C\u76EE\u5149\u505C\u5728\u4EC0\u4E48\u5730\u65B9\uFF1F\u811A\u8FB9\u90A3\u679A\u5E01\u79BB\u5176\u4ED6\u5E01\u591A\u8FDC\uFF1F",
    "\u505C\u4E0B\u6765\u770B\u770B\u524D\u9762\u7684\u6295\u5165\u957F\u51FA\u4E86\u4EC0\u4E48\u3002",
    "\u5982\u679C\u4E0D\u505C\u5730\u68C0\u67E5\u957F\u52BF\uFF0C\u53EF\u80FD\u6324\u6389\u7EE7\u7EED\u7167\u6599\u7684\u65F6\u95F4\u3002"
  ),
  "pentacles-08": lens(
    "\u5206\u5F00\u6570\u624B\u8FB9\u3001\u5730\u4E0A\u548C\u5DF2\u7ECF\u6302\u597D\u7684\u661F\u5E01\u3002\u54EA\u4E00\u679A\u6B63\u5728\u5236\u4F5C\uFF1F",
    "\u96C6\u4E2D\u7EC3\u4E00\u4E2A\u53EF\u4EE5\u91CD\u590D\u7684\u5C0F\u52A8\u4F5C\u3002",
    "\u82E5\u53EA\u6570\u505A\u5B8C\u4E86\u591A\u5C11\uFF0C\u5C31\u5BB9\u6613\u5FFD\u7565\u624B\u6CD5\u6709\u6CA1\u6709\u6539\u53D8\u3002"
  ),
  "pentacles-09": lens(
    "\u4ECE\u624B\u4E0A\u7684\u9E1F\u5F80\u811A\u8FB9\u627E\uFF0C\u8FD8\u6709\u54EA\u4E00\u79CD\u5C0F\u52A8\u7269\uFF1F",
    "\u6162\u4E0B\u6765\u4EAB\u53D7\u4EB2\u624B\u7167\u6599\u51FA\u6765\u7684\u6210\u679C\u3002",
    "\u4E60\u60EF\u81EA\u5DF1\u6253\u7406\u4E00\u5207\uFF0C\u53EF\u80FD\u4E0D\u5BB9\u6613\u5F00\u53E3\u6C42\u52A9\u3002"
  ),
  "pentacles-10": lens(
    "\u6CBF\u95E8\u5ECA\u89C2\u5BDF\u4E0D\u540C\u5E74\u9F84\u7684\u4EBA\u548C\u4E24\u53EA\u72D7\uFF0C\u8C01\u548C\u8C01\u9760\u5F97\u6700\u8FD1\uFF1F",
    "\u95EE\u4E00\u95EE\u54EA\u4E9B\u7ECF\u9A8C\u503C\u5F97\u5728\u4E0D\u540C\u4EBA\u4E4B\u95F4\u4F20\u4E0B\u53BB\u3002",
    "\u4E00\u5473\u6CBF\u7528\u65E7\u529E\u6CD5\uFF0C\u53EF\u80FD\u6CA1\u6709\u95EE\u65B0\u6210\u5458\u662F\u5426\u9002\u5408\u3002"
  ),
  "pentacles-11": lens(
    "\u661F\u5E01\u79BB\u773C\u775B\u6709\u591A\u8FDC\uFF1F\u4F4E\u5904\u7684\u7530\u5730\u5360\u4E86\u591A\u5C11\u753B\u9762\uFF1F",
    "\u6311\u4E00\u4E2A\u6837\u54C1\uFF0C\u4ED4\u7EC6\u7814\u7A76\u5B83\u5982\u4F55\u505A\u6210\u3002",
    "\u7814\u7A76\u6837\u54C1\u592A\u4E45\uFF0C\u4E5F\u53EF\u80FD\u5FD8\u4E86\u53BB\u7530\u91CC\u4EB2\u624B\u8BD5\u3002"
  ),
  "pentacles-12": lens(
    "\u89C2\u5BDF\u9A6C\u7684\u56DB\u8E44\u4E0E\u8FDC\u5904\u7684\u7530\u5784\u3002\u54EA\u91CC\u7ED9\u4F60\u7A33\u5B9A\u7684\u611F\u89C9\uFF1F",
    "\u9009\u4E00\u4E2A\u80FD\u6309\u65F6\u91CD\u590D\u7684\u52A8\u4F5C\uFF0C\u6162\u6162\u79EF\u7D2F\u3002",
    "\u60EF\u4F8B\u592A\u7A33\u56FA\uFF0C\u53EF\u80FD\u9700\u8981\u7279\u610F\u68C0\u67E5\u65B9\u5411\u6709\u6CA1\u6709\u53D8\u3002"
  ),
  "pentacles-13": lens(
    "\u770B\u819D\u4E0A\u7684\u661F\u5E01\uFF0C\u518D\u5230\u524D\u666F\u5BFB\u627E\u4E00\u53EA\u5C0F\u52A8\u7269\u3002\u8C01\u5728\u52A8\uFF1F",
    "\u628A\u7167\u6599\u53D8\u6210\u80FD\u6478\u5230\u7684\u4E00\u987F\u996D\u6216\u4E00\u6BB5\u7A7A\u95F2\u3002",
    "\u603B\u5728\u7167\u987E\u624B\u91CC\u7684\u4E8B\uFF0C\u53EF\u80FD\u6CA1\u53D1\u73B0\u5468\u56F4\u7684\u65B0\u53D8\u5316\u3002"
  ),
  "pentacles-14": lens(
    "\u738B\u5EA7\u548C\u957F\u888D\u4E0A\u5206\u522B\u6709\u54EA\u4E9B\u52A8\u7269\u6216\u690D\u7269\u7EB9\u6837\uFF1F",
    "\u7ED9\u5DF2\u6709\u7684\u6210\u679C\u5EFA\u7ACB\u80FD\u957F\u671F\u7EF4\u62A4\u7684\u529E\u6CD5\u3002",
    "\u53EA\u5B88\u7740\u719F\u6089\u7684\u6210\u679C\uFF0C\u53EF\u80FD\u6324\u6389\u63A2\u7D22\u65B0\u65B9\u6CD5\u7684\u4F4D\u7F6E\u3002"
  )
};

// src/lessons.ts
var check = (card, opening, hint, ask, a, b, c, because) => ({
  card,
  opening,
  hint,
  ask,
  options: [a, b, c],
  because
});
var CHAPTERS = ["\u5148\u770B\u89C1\uFF0C\u518D\u89E3\u91CA", "\u8BFB\u61C2\u4E00\u526F\u724C", "\u628A\u724C\u653E\u56DE\u95EE\u9898\u91CC", "\u7EC3\u4E60\u72EC\u7ACB\u5224\u65AD"];
var LESSONS = [
  {
    id: "see",
    chapter: 0,
    title: "\u60AC\u5D16\u8FB9\u7684\u90A3\u4E00\u6B65",
    focus: "\u5206\u6E05\u89C2\u5BDF\u4E0E\u5224\u65AD",
    idea: "\u60F3\u8C61\u4F60\u8981\u7ED9\u770B\u4E0D\u89C1\u8FD9\u5E45\u753B\u7684\u4EBA\u8BB2\u89E3\u3002\u5148\u62A5\u51FA\u4EBA\u7269\u3001\u52A8\u4F5C\u548C\u4F4D\u7F6E\uFF0C\u518D\u8BF4\u4F60\u7531\u6B64\u60F3\u5230\u4E86\u4EC0\u4E48\u3002\u628A\u300C\u6211\u770B\u5230\u300D\u548C\u300C\u6211\u731C\u300D\u5206\u4E24\u53E5\u8BF4\u3002",
    example: "\u6211\u770B\u5230\u611A\u8005\u4EF0\u7740\u5934\uFF0C\u811A\u4E0B\u662F\u5D16\u8FB9\u3002\u6211\u731C\u4ED6\u5BF9\u8FDC\u65B9\u5F88\u597D\u5947\uFF0C\u4E5F\u53EF\u80FD\u8FD8\u6CA1\u987E\u4E0A\u770B\u8DEF\u3002\u53EA\u51ED\u8FD9\u5E45\u753B\uFF0C\u731C\u4E0D\u51FA\u4E0B\u4E00\u79D2\u3002",
    practice: "\u76EF\u4F4F\u5C0F\u767D\u72D7\u4E94\u79D2\u3002\u5B83\u7684\u524D\u722A\u5728\u54EA\u91CC\uFF1F\u5148\u63CF\u5199\u59FF\u52BF\uFF0C\u518D\u8BD5\u7740\u7ED9\u8FD9\u4E2A\u52A8\u4F5C\u914D\u4E24\u53E5\u4E0D\u540C\u7684\u53F0\u8BCD\u3002",
    transfer: "\u628A\u5BF9\u676F\u5B50\u4F4D\u7F6E\u7684\u63CF\u8FF0\u548C\u4F60\u731C\u7684\u5FC3\u60C5\u5206\u6210\u4E24\u884C\u3002\u906E\u4F4F\u7B2C\u4E8C\u884C\uFF0C\u7B2C\u4E00\u884C\u8FD8\u6210\u7ACB\u5417\uFF1F",
    spread: "lens",
    checks: [
      check(
        "major-00",
        "\u4ED6\u7684\u773C\u775B\u671B\u5411\u54EA\u91CC\uFF1F\u811A\u4E0B\u548C\u89C6\u7EBF\u91CC\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F",
        "\u5982\u679C\u60F3\u5199\u300C\u9C81\u83BD\u300D\uFF0C\u5148\u627E\u4E00\u4E2A\u80FD\u7528\u624B\u6307\u6307\u51FA\u6765\u7684\u7EC6\u8282\u3002\u770B\u770B\u4ED6\u7684\u4E0B\u5DF4\uFF0C\u518D\u770B\u770B\u978B\u5C16\u3002",
        "\u54EA\u4E00\u53E5\u53EF\u4EE5\u8BF7\u522B\u4EBA\u76F4\u63A5\u5BF9\u7740\u753B\u9762\u6838\u5BF9\uFF1F",
        "\u4ED6\u7AD9\u5728\u5D16\u8FB9\uFF0C\u62AC\u5934\u671B\u5411\u8FDC\u5904\u3002",
        "\u4ED6\u592A\u9C81\u83BD\uFF0C\u6839\u672C\u4E0D\u77E5\u9053\u5371\u9669\u3002",
        "\u4ED6\u6B63\u548C\u767D\u72D7\u544A\u522B\u3002",
        "\u5D16\u8FB9\u4E0E\u5934\u7684\u671D\u5411\u53EF\u4EE5\u6307\u51FA\u6765\u3002\u9C81\u83BD\u662F\u8BC4\u4EF7\uFF0C\u544A\u522B\u662F\u6211\u4EEC\u7ED9\u8FD9\u4E00\u5E55\u8865\u7684\u6545\u4E8B\u3002"
      ),
      check(
        "cups-05",
        "\u5148\u4E0D\u731C\u4EBA\u7269\u7684\u5FC3\u60C5\u3002\u676F\u5B50\u5404\u5728\u4EC0\u4E48\u4F4D\u7F6E\uFF0C\u5206\u522B\u662F\u4EC0\u4E48\u59FF\u6001\uFF1F",
        "\u7528\u624B\u906E\u4F4F\u9ED1\u8863\u4EBA\uFF0C\u53EA\u770B\u5730\u9762\u3002\u4ECE\u5DE6\u5F80\u53F3\u6570\u4E00\u904D\uFF0C\u518D\u8BF4\u54EA\u4E00\u53E5\u80FD\u8BA9\u522B\u4EBA\u6838\u5BF9\u3002",
        "\u6362\u4E00\u5E45\u753B\u3002\u54EA\u53E5\u8BDD\u91CC\u6CA1\u6709\u66FF\u4EBA\u7269\u89E3\u91CA\u5FC3\u60C5\uFF1F",
        "\u5730\u4E0A\u6709\u4E09\u53EA\u5012\u4E0B\u7684\u676F\uFF0C\u8EAB\u540E\u4E24\u53EA\u8FD8\u7ACB\u7740\u3002",
        "\u4ED6\u540E\u6094\u6253\u7FFB\u4E86\u670B\u53CB\u9001\u7684\u676F\u5B50\u3002",
        "\u4ED6\u4E0D\u80AF\u56DE\u5934\uFF0C\u6240\u4EE5\u9519\u8FC7\u4E86\u673A\u4F1A\u3002",
        "\u53EF\u4EE5\u6570\u676F\u5B50\u3001\u8BA4\u65B9\u5411\u3002\u8C01\u6253\u7FFB\u4E86\u5B83\u4EEC\u3001\u4EBA\u7269\u613F\u4E0D\u613F\u56DE\u5934\uFF0C\u753B\u91CC\u6CA1\u6709\u4EA4\u4EE3\u3002"
      )
    ]
  },
  {
    id: "attention",
    chapter: 0,
    title: "\u89C6\u7EBF\u4E4B\u5916",
    focus: "\u4ECE\u524D\u666F\u627E\u5230\u53CD\u8BC1",
    idea: "\u5148\u6CBF\u4EBA\u7269\u7684\u89C6\u7EBF\u770B\uFF0C\u518D\u6545\u610F\u770B\u4ED6\u80CC\u540E\u3001\u811A\u4E0B\u548C\u8FDC\u666F\u3002\u7B2C\u4E8C\u4E2A\u7EC6\u8282\u5982\u679C\u548C\u7B2C\u4E00\u5370\u8C61\u4E0D\u5408\uFF0C\u7559\u4F4F\u8FD9\u70B9\u4E0D\u5408\u3002",
    example: "\u5723\u676F\u4E94\u7684\u9ED1\u8863\u4EBA\u671D\u7740\u5012\u4E0B\u7684\u676F\u5B50\u3002\u628A\u89C6\u7EBF\u79FB\u5230\u80CC\u540E\uFF0C\u8FD8\u80FD\u770B\u5230\u7ACB\u7740\u7684\u4E24\u676F\u3002\u753B\u9762\u5BB9\u5F97\u4E0B\u5931\u843D\uFF0C\u4E5F\u7559\u7740\u53EF\u4EE5\u7167\u770B\u7684\u4E1C\u897F\u3002",
    practice: "\u6362\u5230\u6865\u7684\u53E6\u4E00\u5934\u63CF\u8FF0\u8FD9\u5E45\u753B\u3002\u8FD8\u770B\u5F97\u5230\u4EC0\u4E48\uFF1F\u4EC0\u4E48\u7EC6\u8282\u4F1A\u8BA9\u4F60\u653E\u5F03\u539F\u5148\u7684\u731C\u60F3\uFF1F",
    transfer: "\u53EA\u770B\u5730\u4E0A\u7684\u676F\u5B50\u5199\u4E00\u53E5\u8BDD\uFF0C\u518D\u628A\u4E91\u91CC\u7684\u624B\u653E\u56DE\u753B\u9762\u3002\u4F60\u4F1A\u5220\u6389\u54EA\u4E00\u4E2A\u8BCD\uFF1F",
    spread: "mirror",
    checks: [
      check(
        "cups-05",
        "\u6CBF\u9ED1\u8863\u4EBA\u7684\u76EE\u5149\u8D70\u4E00\u904D\uFF0C\u518D\u770B\u4ED6\u80CC\u540E\u3002\u4F60\u7684\u7B2C\u4E00\u53E5\u8BDD\u9700\u8981\u6539\u5417\uFF1F",
        "\u5982\u679C\u7B2C\u4E00\u773C\u60F3\u5230\u300C\u5168\u90E8\u300D\uFF0C\u8BD5\u7740\u627E\u4E00\u4EF6\u4F8B\u5916\u3002\u4EBA\u7269\u6CA1\u6709\u770B\u5411\u54EA\u4E9B\u5730\u65B9\uFF1F",
        "\u82E5\u7B2C\u4E00\u5370\u8C61\u662F\u300C\u5168\u6CA1\u4E86\u300D\uFF0C\u54EA\u4E2A\u7EC6\u8282\u6700\u80FD\u4FEE\u6B63\u5B83\uFF1F",
        "\u4EBA\u7269\u8EAB\u540E\u4ECD\u7ACB\u7740\u4E24\u53EA\u676F\u5B50\u3002",
        "\u5927\u8863\u989C\u8272\u5F88\u6DF1\u3002",
        "\u524D\u9762\u5012\u4E0B\u4E09\u53EA\u676F\u5B50\u3002",
        "\u4E24\u53EA\u7ACB\u676F\u76F4\u63A5\u6311\u6218\u4E86\u300C\u5168\u300D\u5B57\u3002\u5927\u8863\u548C\u5012\u676F\u53EF\u4EE5\u52A0\u5F3A\u5931\u843D\u7684\u611F\u53D7\uFF0C\u5374\u65E0\u6CD5\u8BF4\u660E\u8FD8\u6709\u591A\u5C11\u7559\u4E0B\u3002"
      ),
      check(
        "cups-04",
        "\u6811\u4E0B\u7684\u4EBA\u9762\u524D\u6709\u51E0\u53EA\u676F\uFF1F\u753B\u9762\u8FD8\u6709\u8C01\u6B63\u9012\u51FA\u4EC0\u4E48\uFF1F",
        "\u76EE\u5149\u5148\u505C\u5728\u8349\u5730\uFF0C\u518D\u4ECE\u6811\u5E72\u79FB\u5230\u753B\u9762\u7684\u5DE6\u8FB9\u7F18\u3002\u770B\u4E00\u770B\u90A3\u56E2\u4E91\u3002",
        "\u4F60\u6570\u5230\u5730\u9762\u4E09\u676F\u3002\u54EA\u5904\u7EBF\u7D22\u8981\u6C42\u4F60\u91CD\u65B0\u6570\u4E00\u904D\uFF1F",
        "\u4ECE\u4E91\u91CC\u4F38\u51FA\u7684\u624B\u8FD8\u6258\u7740\u4E00\u676F\u3002",
        "\u4EBA\u7269\u4EA4\u53E0\u7740\u624B\u81C2\u3002",
        "\u4EBA\u7269\u80CC\u540E\u6709\u4E00\u68F5\u6811\u3002",
        "\u6811\u548C\u624B\u81C2\u80FD\u5F15\u51FA\u6001\u5EA6\u7684\u8054\u60F3\u3002\u8981\u6838\u5B9E\u6570\u91CF\uFF0C\u5148\u8BA9\u76EE\u5149\u79BB\u5F00\u5730\u9762\uFF0C\u627E\u5230\u7B2C\u56DB\u676F\u3002"
      )
    ]
  },
  {
    id: "symbol",
    chapter: 0,
    title: "\u4E00\u76CF\u706F\uFF0C\u51E0\u79CD\u8BFB\u6CD5",
    focus: "\u8BA9\u8C61\u5F81\u6709\u753B\u9762\u4F9D\u636E",
    idea: "\u5148\u8BF4\u7269\u4EF6\u5728\u753B\u91CC\u600E\u4E48\u7528\uFF0C\u518D\u4E3A\u5B83\u53D6\u4E00\u4E2A\u62BD\u8C61\u8BCD\u3002\u8BD5\u7740\u6362\u4E2A\u8BCD\uFF0C\u770B\u770B\u54EA\u4E00\u79CD\u66F4\u8D34\u8FD1\u753B\u9762\u548C\u95EE\u9898\u3002\u8C61\u5F81\u7684\u542B\u4E49\u4F1A\u968F\u8BED\u5883\u53D8\u5316\u3002",
    example: "\u9690\u8005\u63D0\u706F\u7AD9\u5728\u9AD8\u5904\u3002\u706F\u80FD\u7167\u4EAE\u811A\u8FB9\uFF0C\u4E5F\u80FD\u7ED9\u522B\u4EBA\u6307\u8DEF\u3002\u95EE\u300C\u5982\u4F55\u5F00\u59CB\u300D\u65F6\uFF0C\u6211\u4F1A\u5148\u60F3\u5230\u7167\u4EAE\u4E0B\u4E00\u6B65\u3002",
    practice: "\u5982\u679C\u628A\u706F\u62FF\u6389\uFF0C\u53EA\u5269\u624B\u6756\uFF0C\u4F60\u4F1A\u600E\u6837\u6539\u5199\u8FD9\u53E5\u8BDD\uFF1F",
    transfer: "\u7ED9\u6C34\u6D41\u627E\u4E24\u79CD\u6BD4\u55BB\u3002\u54EA\u79CD\u66F4\u9002\u5408\u5F62\u5BB9\u8FD9\u5468\u7684\u8282\u594F\uFF1F\u54EA\u4EF6\u5C0F\u4E8B\u8BA9\u4F60\u8FD9\u6837\u60F3\uFF1F",
    spread: "mirror",
    checks: [
      check(
        "major-09",
        "\u706F\u7167\u5230\u54EA\u91CC\uFF0C\u54EA\u91CC\u4ECD\u7136\u5F88\u6697\uFF1F\u8FD9\u8BA9\u4F60\u60F3\u5230\u4E86\u54EA\u4EF6\u5C0F\u4E8B\uFF1F",
        "\u5148\u8BF4\u51FA\u706F\u5728\u65E5\u5E38\u751F\u6D3B\u4E2D\u7684\u7528\u9014\uFF0C\u518D\u60F3\u4E00\u4E2A\u4F60\u6700\u8FD1\u4E5F\u9700\u8981\u5B83\u7684\u65F6\u523B\u3002",
        "\u54EA\u79CD\u8BFB\u6CD5\u80FD\u8BF4\u6E05\u300C\u706F\u300D\u548C\u300C\u4E0B\u4E00\u6B65\u300D\u7684\u5173\u7CFB\uFF1F",
        "\u706F\u80FD\u7167\u4EAE\u4E00\u5C0F\u6BB5\u8DEF\uFF0C\u6211\u53EF\u4EE5\u5148\u5F04\u6E05\u773C\u524D\u4E00\u4EF6\u4E8B\u3002",
        "\u706F\u5728\u9AD8\u5904\uFF0C\u8BF4\u660E\u6700\u540E\u4E00\u5B9A\u80FD\u5230\u8FBE\u3002",
        "\u706F\u6709\u56FA\u5B9A\u7B54\u6848\uFF0C\u770B\u5230\u5B83\u5C31\u5E94\u8BE5\u72EC\u5904\u3002",
        "\u7167\u4EAE\u4E00\u5C0F\u6BB5\u8DEF\u89E3\u91CA\u4E86\u8054\u60F3\u7684\u6765\u7531\u3002\u80FD\u770B\u6E05\u4E00\u6B65\uFF0C\u5E76\u4E0D\u80FD\u4FDD\u8BC1\u62B5\u8FBE\uFF0C\u4E5F\u6CA1\u6709\u89C4\u5B9A\u540C\u884C\u7684\u4EBA\u6570\u3002"
      ),
      check(
        "major-14",
        "\u4E24\u53EA\u676F\u5B50\u4E4B\u95F4\u6B63\u5728\u53D1\u751F\u4EC0\u4E48\uFF1F\u8FD9\u4E2A\u52A8\u4F5C\u8BA9\u4F60\u60F3\u8D77\u4EC0\u4E48\uFF1F",
        "\u8DDF\u7740\u6C34\u6D41\u7528\u624B\u6307\u753B\u4E00\u904D\u3002\u7528\u4E00\u4E2A\u52A8\u8BCD\uFF0C\u8BD5\u7740\u63CF\u8FF0\u4E24\u53EA\u676F\u5B50\u4E4B\u95F4\u7684\u5173\u7CFB\u3002",
        "\u8BF7\u7528\u4E24\u4E2A\u676F\u5B50\u7684\u52A8\u4F5C\u8BF4\u660E\u300C\u8C03\u8282\u300D\u3002",
        "\u6DB2\u4F53\u5728\u4E24\u53EA\u676F\u5B50\u4E4B\u95F4\u6D41\u52A8\uFF0C\u50CF\u5728\u53CD\u590D\u8C03\u914D\u3002",
        "\u753B\u9762\u91CC\u6709\u5929\u4F7F\uFF0C\u6240\u4EE5\u8FD9\u662F\u552F\u4E00\u6B63\u786E\u7684\u6BD4\u4F8B\u3002",
        "\u9053\u8DEF\u901A\u5411\u8FDC\u65B9\uFF0C\u610F\u5473\u7740\u8D8A\u5FEB\u8D8A\u597D\u3002",
        "\u676F\u95F4\u6D41\u52A8\u662F\u53EF\u89C1\u7684\u4F9D\u636E\u3002\u5929\u4F7F\u4E0E\u8FDC\u8DEF\u80FD\u5E26\u6765\u522B\u7684\u8054\u60F3\uFF0C\u5374\u6CA1\u6709\u8BF4\u660E\u8C03\u8282\u7684\u8FC7\u7A0B\u3002"
      )
    ]
  },
  {
    id: "question",
    chapter: 0,
    title: "\u628A\u95EE\u9898\u62FF\u56DE\u624B\u91CC",
    focus: "\u628A\u731C\u6D4B\u6539\u6210\u53EF\u89C2\u5BDF\u7684\u95EE\u9898",
    idea: "\u7559\u610F\u95EE\u9898\u4E2D\u7684\u4E3B\u8BED\u548C\u65F6\u95F4\u3002\u628A\u300C\u4ED6\u4F1A\u600E\u6837\u300D\u6362\u6210\u300C\u6211\u80FD\u89C2\u5BDF\u4EC0\u4E48\u3001\u95EE\u4EC0\u4E48\u300D\uFF0C\u518D\u52A0\u4E0A\u4E00\u4E2A\u53EF\u56DE\u770B\u7684\u65F6\u95F4\u8303\u56F4\u3002",
    example: "\u5723\u676F\u4E8C\u91CC\uFF0C\u4E24\u4E2A\u4EBA\u5404\u81EA\u4E3E\u676F\u3002\u6211\u53EF\u4EE5\u95EE\u300C\u4E0B\u6B21\u4EA4\u8C08\uFF0C\u6211\u60F3\u786E\u8BA4\u54EA\u4E00\u4EF6\u5F7C\u6B64\u90FD\u613F\u610F\u505A\u7684\u4E8B\uFF1F\u300D",
    practice: "\u6311\u4E00\u53E5\u6700\u8FD1\u53CD\u590D\u51FA\u73B0\u7684\u300C\u4F1A\u4E0D\u4F1A\u300D\uFF0C\u5199\u6210\u4F60\u53EF\u4EE5\u4EB2\u81EA\u9A8C\u8BC1\u7684\u95EE\u9898\u3002",
    transfer: "\u5199\u4E0B\u672C\u5468\u613F\u610F\u91CD\u590D\u4E09\u6B21\u7684\u4E00\u4E2A\u52A8\u4F5C\u3002\u7B2C\u4E09\u6B21\u7ED3\u675F\uFF0C\u62FF\u4EC0\u4E48\u548C\u7B2C\u4E00\u6B21\u5BF9\u7167\uFF1F",
    spread: "boundary",
    checks: [
      check(
        "cups-02",
        "\u770B\u4E24\u4E2A\u4EBA\u5404\u81EA\u4E3E\u8D77\u7684\u676F\u5B50\u3002\u5982\u679C\u8FD9\u662F\u4E00\u6B21\u78B0\u9762\uFF0C\u6709\u4EC0\u4E48\u53EF\u4EE5\u4EB2\u53E3\u95EE\uFF1F",
        "\u628A\u60F3\u95EE\u7684\u8BDD\u4ECE\u300C\u5BF9\u65B9\u4F1A\u4E0D\u4F1A\u300D\u6539\u6210\u300C\u4E0B\u6B21\u89C1\u9762\u6211\u60F3\u5F04\u6E05\u4EC0\u4E48\u300D\u3002",
        "\u5728\u610F\u4E00\u6BB5\u5173\u7CFB\u65F6\uFF0C\u54EA\u79CD\u63D0\u95EE\u53EF\u4EE5\u9760\u771F\u5B9E\u4E92\u52A8\u6838\u5B9E\uFF1F",
        "\u4E0B\u6B21\u89C1\u9762\u6211\u60F3\u95EE\u6E05\u54EA\u4E00\u9879\u5171\u540C\u5B89\u6392\uFF1F",
        "\u5BF9\u65B9\u5185\u5FC3\u7A76\u7ADF\u85CF\u7740\u54EA\u4E00\u4E2A\u79D8\u5BC6\uFF1F",
        "\u6211\u4EEC\u6CE8\u5B9A\u4F1A\u4E00\u76F4\u540C\u884C\u5417\uFF1F",
        "\u5171\u540C\u5B89\u6392\u53EF\u4EE5\u8BE2\u95EE\u3001\u786E\u8BA4\u548C\u8C03\u6574\u3002\u753B\u91CC\u6709\u4E92\u76F8\u4E3E\u676F\u7684\u52A8\u4F5C\uFF0C\u63A8\u4E0D\u51FA\u4ED6\u4EBA\u7684\u9690\u79D8\u60F3\u6CD5\u6216\u627F\u8BFA\u3002"
      ),
      check(
        "pentacles-08",
        "\u56FE\u91CC\u7684\u4EBA\u6B63\u5728\u91CD\u590D\u54EA\u4E2A\u52A8\u4F5C\uFF1F\u7EC3\u51E0\u6B21\u4EE5\u540E\uFF0C\u4F60\u80FD\u68C0\u67E5\u4EC0\u4E48\uFF1F",
        "\u628A\u300C\u6709\u6CA1\u6709\u5929\u5206\u300D\u6682\u65F6\u6401\u5728\u4E00\u8FB9\u3002\u4E24\u6B21\u7EC3\u4E60\u4E4B\u95F4\uFF0C\u6709\u54EA\u4E9B\u53D8\u5316\u662F\u770B\u5F97\u89C1\u7684\uFF1F",
        "\u4F60\u60F3\u5B66\u4E00\u9879\u624B\u827A\u3002\u54EA\u53E5\u8BDD\u7ED9\u4E0B\u4E00\u6B21\u590D\u76D8\u7559\u4E0B\u4E86\u8BC1\u636E\uFF1F",
        "\u8FD9\u5468\u7EC3\u4E09\u6B21\u540E\uFF0C\u54EA\u4E00\u6B65\u7684\u5931\u8BEF\u53D8\u5C11\u4E86\uFF1F",
        "\u6211\u5929\u751F\u6709\u8FD9\u65B9\u9762\u7684\u624D\u80FD\u5417\uFF1F",
        "\u522B\u4EBA\u5FC3\u91CC\u7ED9\u6211\u7684\u4F5C\u54C1\u6253\u4E86\u591A\u5C11\u5206\uFF1F",
        "\u6B21\u6570\u4E0E\u5931\u8BEF\u90FD\u80FD\u8BB0\u5F55\u3002\u5148\u628A\u300C\u6709\u5929\u5206\u300D\u62C6\u6210\u5177\u4F53\u52A8\u4F5C\uFF0C\u731C\u60F3\u5C31\u6709\u4E86\u68C0\u9A8C\u65B9\u6CD5\u3002"
      )
    ]
  },
  {
    id: "structure",
    chapter: 1,
    title: "\u4E03\u5341\u516B\u5F20\u7684\u5730\u56FE",
    focus: "\u533A\u5206\u5927\u724C\u3001\u5C0F\u724C\u4E0E\u5BAB\u5EF7\u724C",
    idea: "\u97E6\u7279\u4F53\u7CFB\u6709 22 \u5F20\u5927\u963F\u5361\u7EB3\u548C 56 \u5F20\u5C0F\u963F\u5361\u7EB3\u3002\u5C0F\u724C\u5206\u56DB\u7EC4\uFF0C\u6BCF\u7EC4\u6709\u738B\u724C\u81F3\u5341\u548C\u56DB\u5F20\u5BAB\u5EF7\u724C\u3002\u7EC3\u4E60\u65F6\u53EF\u4EE5\u7528\u5927\u724C\u770B\u4E3B\u9898\uFF0C\u7528\u5C0F\u724C\u627E\u751F\u6D3B\u4E2D\u7684\u5177\u4F53\u52A8\u4F5C\u3002",
    example: "\u611A\u8005\u7F16\u53F7 0\uFF0C\u5C5E\u4E8E\u5927\u963F\u5361\u7EB3\u3002\u6743\u6756\u4F8D\u4ECE\u6709\u82B1\u8272\uFF0C\u4E5F\u6709\u4EBA\u7269\u8EAB\u4EFD\uFF0C\u5C5E\u4E8E\u5C0F\u963F\u5361\u7EB3\u3002\u5206\u7C7B\u5E2E\u52A9\u627E\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u7ED9\u4E8B\u60C5\u6392\u8F7B\u91CD\u3002",
    practice: "\u4ECE\u56FE\u9274\u5404\u627E\u4E00\u5F20\u5927\u724C\u3001\u6570\u5B57\u724C\u548C\u5BAB\u5EF7\u724C\uFF0C\u90FD\u7528\u6765\u56DE\u7B54\u300C\u6211\u600E\u6837\u5F00\u59CB\uFF1F\u300D",
    transfer: "\u5728\u56FE\u9274\u4E2D\u518D\u6311\u4E00\u5F20\u540C\u82B1\u8272\u7684\u6570\u5B57\u724C\u3002\u8BF4\u51FA\u5B83\u548C\u8FD9\u4F4D\u738B\u540E\u5171\u4EAB\u7684\u7269\u4EF6\uFF0C\u4EE5\u53CA\u8FA8\u8BA4\u8EAB\u4EFD\u7684\u7EBF\u7D22\u3002",
    spread: "situation_action",
    checks: [
      check(
        "major-00",
        "\u5148\u770B\u9876\u7AEF\u7684\u7F16\u53F7\uFF0C\u518D\u770B\u5E95\u90E8\u7684\u724C\u540D\u3002\u4F60\u4F1A\u628A\u8FD9\u5F20\u724C\u653E\u5728\u54EA\u4E00\u7EC4\uFF1F",
        "\u5C1D\u8BD5\u627E\u5230\u4E00\u7EC4\u53CD\u590D\u51FA\u73B0\u7684\u82B1\u8272\u7269\u4EF6\u3002\u627E\u4E0D\u5230\u65F6\uFF0C\u518D\u770B\u770B\u7F16\u53F7\u6709\u6CA1\u6709\u7279\u6B8A\u4E4B\u5904\u3002",
        "\u600E\u6837\u628A\u773C\u524D\u8FD9\u5F20 0 \u53F7\u724C\u653E\u56DE\u724C\u5E93\uFF1F",
        "\u653E\u5728 22 \u5F20\u5927\u963F\u5361\u7EB3\u91CC\u3002",
        "\u653E\u5728\u6743\u6756\u4E00\u4E4B\u524D\uFF0C\u5F53\u4F5C\u6743\u6756\u96F6\u3002",
        "\u653E\u5728\u56DB\u7EC4\u5404\u81EA\u7684\u7B2C\u5341\u4E94\u5F20\u3002",
        "\u611A\u8005\u5C5E\u4E8E\u4ECE 0 \u5230 21 \u7684\u5927\u963F\u5361\u7EB3\u3002\u56DB\u4E2A\u82B1\u8272\u5404 14 \u5F20\uFF0C\u5408\u8BA1 56 \u5F20\u3002"
      ),
      check(
        "swords-13",
        "\u5979\u624B\u91CC\u62FF\u7740\u4EC0\u4E48\uFF1F\u628A\u82B1\u8272\u548C\u5979\u7684\u8EAB\u4EFD\u653E\u5728\u4E00\u8D77\uFF0C\u600E\u6837\u79F0\u547C\u8FD9\u5F20\u724C\uFF1F",
        "\u5148\u627E\u4E00\u4EF6\u62FF\u5728\u624B\u91CC\u7684\u7269\u54C1\uFF0C\u518D\u8FA8\u8BA4\u5934\u9970\u548C\u5EA7\u6905\u3002\u4EBA\u7269\u7684\u5927\u5C0F\u4E0D\u80FD\u51B3\u5B9A\u7C7B\u522B\u3002",
        "\u5B9D\u5251\u738B\u540E\u6709\u4E00\u4F4D\u4E3B\u89D2\uFF0C\u5979\u5728\u724C\u5E93\u91CC\u5C5E\u4E8E\u54EA\u7EC4\uFF1F",
        "\u5C0F\u963F\u5361\u7EB3\u4E2D\u5B9D\u5251\u7EC4\u7684\u5BAB\u5EF7\u724C\u3002",
        "\u5927\u963F\u5361\u7EB3\u4E2D\u5E26\u5251\u7684\u4EBA\u7269\u724C\u3002",
        "\u5B9D\u5251\u7EC4\u7684\u7B2C\u5341\u4E09\u5F20\u6570\u5B57\u724C\u3002",
        "\u5B9D\u5251\u662F\u82B1\u8272\uFF0C\u738B\u540E\u662F\u5BAB\u5EF7\u8EAB\u4EFD\u3002\u6BCF\u7EC4\u6570\u5B57\u5230\u5341\u4E3A\u6B62\uFF0C\u518D\u52A0\u4F8D\u4ECE\u3001\u9A91\u58EB\u3001\u738B\u540E\u548C\u56FD\u738B\u3002"
      )
    ]
  },
  {
    id: "suits",
    chapter: 1,
    title: "\u56DB\u79CD\u82B1\u8272\uFF0C\u56DB\u4E2A\u95EE\u9898",
    focus: "\u4ECE\u5143\u7D20\u8FA8\u8BA4\u5173\u6CE8\u70B9",
    idea: "\u8FD9\u5957\u7EC3\u4E60\u7528\u5E38\u89C1\u7684\u56DB\u5143\u7D20\u8054\u60F3\u3002\u6743\u6756\u4E0E\u706B\u770B\u884C\u52A8\uFF0C\u5723\u676F\u4E0E\u6C34\u770B\u611F\u53D7\uFF0C\u5B9D\u5251\u4E0E\u98CE\u770B\u5224\u65AD\u548C\u8868\u8FBE\uFF0C\u661F\u5E01\u4E0E\u571F\u770B\u8D44\u6E90\u4E0E\u65E5\u5E38\u79EF\u7D2F\u3002\u628A\u5B83\u4EEC\u5F53\u4F5C\u56DB\u4E2A\u89C2\u5BDF\u89D2\u5EA6\u3002",
    example: "\u540C\u6837\u662F\u300C\u5F00\u59CB\u300D\uFF0C\u5723\u676F\u738B\u724C\u7684\u6C34\u8BA9\u4EBA\u60F3\u5230\u611F\u53D7\u6D8C\u73B0\uFF0C\u6743\u6756\u738B\u724C\u7684\u5AE9\u82BD\u8BA9\u4EBA\u60F3\u5230\u60F3\u53BB\u505A\u7684\u51B2\u52A8\u3002",
    practice: "\u60F3\u4E00\u4EF6\u521A\u5F00\u59CB\u7684\u4E8B\u3002\u5206\u522B\u95EE\u81EA\u5DF1\u300C\u6211\u60F3\u505A\u4EC0\u4E48\u3001\u6709\u4EC0\u4E48\u611F\u53D7\u3001\u8981\u8BF4\u6E05\u4EC0\u4E48\u3001\u624B\u91CC\u6709\u4EC0\u4E48\u300D\u3002",
    transfer: "\u540C\u4E00\u4EF6\u5408\u4F5C\uFF0C\u7528\u5723\u676F\u95EE\u611F\u53D7\uFF0C\u7528\u661F\u5E01\u95EE\u6761\u4EF6\u3002\u4F60\u4F1A\u5411\u540C\u4F34\u63D0\u51FA\u54EA\u4E24\u4E2A\u4E0D\u540C\u7684\u95EE\u9898\uFF1F",
    spread: "creative",
    checks: [
      check(
        "cups-01",
        "\u4EC0\u4E48\u4ECE\u676F\u91CC\u6D41\u4E0B\u6765\uFF1F\u628A\u8FD9\u80A1\u6D41\u52A8\u653E\u56DE\u8FD1\u51B5\uFF0C\u4F60\u5148\u60F3\u95EE\u81EA\u5DF1\u4EC0\u4E48\uFF1F",
        "\u676F\u5B50\u80FD\u76DB\u4E1C\u897F\uFF0C\u4E5F\u53EF\u80FD\u6EE1\u51FA\u6765\u3002\u7528\u4E00\u79CD\u611F\u53D7\u5F62\u5BB9\u6700\u8FD1\u4E00\u6B21\u300C\u88C5\u4E0D\u4E0B\u4E86\u300D\u3002",
        "\u6CBF\u7740\u8FD9\u5F20\u724C\u7684\u82B1\u8272\uFF0C\u6700\u76F4\u63A5\u7684\u8D77\u70B9\u662F\u4EC0\u4E48\uFF1F",
        "\u8FD9\u4EF6\u4E8B\u5728\u6211\u5FC3\u91CC\u6FC0\u8D77\u4E86\u4EC0\u4E48\u611F\u53D7\uFF1F",
        "\u6240\u9700\u6750\u6599\u82B1\u4E86\u591A\u5C11\u9884\u7B97\uFF1F",
        "\u6211\u5199\u7684\u8BBA\u70B9\u4E25\u5BC6\u5417\uFF1F",
        "\u676F\u4E0E\u6C34\u8BA9\u6211\u4EEC\u5148\u7559\u610F\u611F\u53D7\u3002\u9884\u7B97\u548C\u8BBA\u70B9\u4E5F\u53EF\u4EE5\u8C08\uFF0C\u5206\u522B\u66F4\u63A5\u8FD1\u661F\u5E01\u4E0E\u5B9D\u5251\u7684\u7EC3\u4E60\u89D2\u5EA6\u3002"
      ),
      check(
        "pentacles-03",
        "\u51E0\u4E2A\u4EBA\u56F4\u5728\u5EFA\u7B51\u91CC\u3002\u9664\u4E86\u5F7C\u6B64\u7684\u5173\u7CFB\uFF0C\u5B8C\u6210\u773C\u524D\u7684\u5DE5\u4F5C\u8FD8\u9700\u8981\u4EC0\u4E48\uFF1F",
        "\u5148\u627E\u661F\u5E01\u51FA\u73B0\u5728\u54EA\u91CC\uFF0C\u518D\u770B\u4EBA\u7269\u62FF\u7740\u4EC0\u4E48\u3001\u7AD9\u5728\u54EA\u91CC\u3002\u54EA\u4E9B\u4E1C\u897F\u53EF\u4EE5\u771F\u7684\u62FF\u6765\u7528\uFF1F",
        "\u8FD9\u5F20\u724C\u51FA\u73B0\u4E86\u5408\u4F5C\u3002\u6309\u82B1\u8272\u8FD8\u80FD\u8FFD\u95EE\u4EC0\u4E48\uFF1F",
        "\u8C01\u638C\u63E1\u54EA\u9879\u624B\u827A\uFF0C\u624B\u8FB9\u6709\u4EC0\u4E48\u6750\u6599\uFF1F",
        "\u6211\u6700\u5F3A\u70C8\u7684\u60C5\u7EEA\u662F\u4EC0\u4E48\uFF1F",
        "\u6211\u7684\u8BBA\u8BC1\u4E2D\u54EA\u6761\u524D\u63D0\u6700\u5F31\uFF1F",
        "\u661F\u5E01\u8BA9\u534F\u4F5C\u843D\u5728\u6280\u80FD\u548C\u53EF\u7528\u8D44\u6E90\u4E0A\u3002\u518D\u770B\u5DE5\u5320\u3001\u56FE\u7EB8\u548C\u5EFA\u7B51\uFF0C\u95EE\u9898\u5C31\u5177\u4F53\u4E86\u3002"
      )
    ]
  },
  {
    id: "numbers",
    chapter: 1,
    title: "\u540C\u4E00\u4E2A\u6570\u5B57\u4F1A\u53D8\u594F",
    focus: "\u7528\u6570\u5B57\u8D77\u95EE\uFF0C\u518D\u56DE\u5230\u753B\u91CC",
    idea: "\u4E00\u79CD\u8BB0\u5FC6\u65B9\u6CD5\u662F\u628A\u4E00\u770B\u6210\u840C\u82BD\uFF0C\u4E8C\u770B\u6210\u5E76\u7F6E\uFF0C\u4E09\u770B\u6210\u5C55\u5F00\uFF0C\u56DB\u770B\u6210\u7ED3\u6784\uFF0C\u4E94\u770B\u6210\u6469\u64E6\uFF0C\u516D\u770B\u6210\u8C03\u6574\uFF0C\u4E03\u770B\u6210\u8BC4\u4F30\uFF0C\u516B\u770B\u6210\u8FC7\u7A0B\uFF0C\u4E5D\u770B\u6210\u79EF\u7D2F\uFF0C\u5341\u770B\u6210\u9636\u6BB5\u6536\u5C3E\u3002\u6BCF\u6B21\u90FD\u7528\u753B\u9762\u4FEE\u6B63\u8FD9\u4E2A\u8D77\u70B9\u3002",
    example: "\u661F\u5E01\u4E8C\u7684\u4E24\u679A\u5E01\u5728\u7EF3\u73AF\u91CC\u6765\u56DE\uFF0C\u50CF\u5728\u8C03\u914D\u3002\u5B9D\u5251\u4E8C\u4E5F\u6709\u4E24\u4EF6\u7269\u54C1\uFF0C\u4EA4\u53C9\u5728\u8EAB\u524D\uFF0C\u5374\u50CF\u628A\u9009\u62E9\u6682\u65F6\u6309\u4F4F\u3002",
    practice: "\u518D\u627E\u4E00\u5F20\u6570\u5B57\u4E8C\u3002\u5B83\u8BA9\u4E24\u6837\u4E1C\u897F\u9760\u8FD1\uFF0C\u8FD8\u662F\u8BA9\u5B83\u4EEC\u4FDD\u6301\u8DDD\u79BB\uFF1F",
    transfer: "\u628A\u300C\u4E24\u628A\u5251\u300D\u548C\u300C\u4E24\u679A\u5E01\u300D\u5404\u914D\u4E00\u4E2A\u52A8\u8BCD\u3002\u4E0D\u540C\u8BFB\u6CD5\u5206\u522B\u6765\u81EA\u753B\u9762\u91CC\u7684\u54EA\u4E00\u6761\u7EBF\uFF1F",
    spread: "choice",
    checks: [
      check(
        "pentacles-02",
        "\u4E24\u679A\u661F\u5E01\u600E\u4E48\u8FDE\u5728\u4E00\u8D77\uFF1F\u5982\u679C\u53EA\u8BF4\u300C\u4E8C\u4EE3\u8868\u5E73\u8861\u300D\uFF0C\u4F1A\u6F0F\u6389\u54EA\u79CD\u52A8\u4F5C\uFF1F",
        "\u770B\u770B\u7EF3\u73AF\u7684\u5F62\u72B6\u548C\u4EBA\u7269\u7AD9\u7ACB\u7684\u59FF\u52BF\u3002\u4E24\u4E2A\u4E1C\u897F\u662F\u505C\u7740\uFF0C\u8FD8\u662F\u9700\u8981\u6301\u7EED\u7167\u770B\uFF1F",
        "\u54EA\u4E00\u6761\u63A8\u7406\u540C\u65F6\u7528\u4E86\u6570\u5B57\u548C\u753B\u9762\uFF1F",
        "\u4E24\u679A\u5E01\u88AB\u7EF3\u73AF\u8FDE\u7740\uFF0C\u6211\u60F3\u5230\u5728\u4E24\u4EF6\u4E8B\u4E4B\u95F4\u8C03\u914D\u3002",
        "\u53EA\u8981\u662F\u4E8C\uFF0C\u5C31\u8868\u793A\u4E24\u4E2A\u4EBA\u5173\u7CFB\u878D\u6D3D\u3002",
        "\u53EA\u8981\u662F\u661F\u5E01\uFF0C\u6570\u5B57\u4E0E\u52A8\u4F5C\u90FD\u65E0\u5173\u3002",
        "\u300C\u4E8C\u300D\u7ED9\u51FA\u5E76\u7F6E\u7684\u8D77\u70B9\uFF0C\u7EF3\u73AF\u548C\u53CC\u624B\u8865\u5145\u4E86\u52A8\u6001\u3002\u4E0D\u540C\u82B1\u8272\u7684\u4E8C\u53EF\u4EE5\u622A\u7136\u4E0D\u540C\u3002"
      ),
      check(
        "swords-02",
        "\u540C\u6837\u662F\u4E8C\u3002\u53CC\u5251\u7684\u65B9\u5411\u3001\u4EBA\u7269\u7684\u53CC\u624B\u548C\u773C\u775B\uFF0C\u600E\u6837\u6539\u53D8\u4F60\u7684\u8BFB\u6CD5\uFF1F",
        "\u628A\u624B\u81C2\u4EA4\u53C9\u7684\u59FF\u52BF\u4E0E\u524D\u4E00\u5F20\u7684\u7EF3\u73AF\u6BD4\u8F83\u3002\u8BD5\u7740\u60F3\u8C61\u4E24\u4E2A\u4EBA\u4E0B\u4E00\u79D2\u80FD\u600E\u4E48\u52A8\u3002",
        "\u540C\u6837\u662F\u4E8C\uFF0C\u4E3A\u4EC0\u4E48\u8FD9\u91CC\u53EF\u80FD\u8BFB\u6210\u300C\u6682\u7F13\u300D\uFF1F",
        "\u4E24\u5251\u4EA4\u53C9\u5728\u80F8\u524D\uFF0C\u773C\u775B\u4E5F\u88AB\u8499\u4F4F\u4E86\u3002",
        "\u4E8C\u8FD9\u4E2A\u6570\u5B57\u53EA\u8868\u793A\u7B49\u5F85\u3002",
        "\u6D77\u4E0A\u6709\u5CA9\u77F3\uFF0C\u6240\u4EE5\u9009\u62E9\u5DF2\u7ECF\u5B8C\u6210\u3002",
        "\u4EA4\u5251\u548C\u8499\u773C\u4E3A\u6682\u7F13\u63D0\u4F9B\u4E86\u4F9D\u636E\u3002\u62FF\u5B83\u4E0E\u661F\u5E01\u4E8C\u5BF9\u7167\uFF0C\u5C31\u4F1A\u53D1\u73B0\u6570\u5B57\u65E0\u6CD5\u72EC\u7ACB\u51B3\u5B9A\u7B54\u6848\u3002"
      )
    ]
  },
  {
    id: "court",
    chapter: 1,
    title: "\u5BAB\u5EF7\u724C\u91CC\u7684\u505A\u4E8B\u65B9\u5F0F",
    focus: "\u4ECE\u8EAB\u4EFD\u5207\u6362\u5230\u52A8\u4F5C",
    idea: "\u5148\u628A\u5BAB\u5EF7\u4EBA\u7269\u5F53\u4F5C\u56DB\u79CD\u59FF\u6001\u8BD5\u8BFB\u3002\u4F8D\u4ECE\u63A2\u7D22\uFF0C\u9A91\u58EB\u63A8\u8FDB\uFF0C\u738B\u540E\u7167\u6599\uFF0C\u56FD\u738B\u7EDF\u7B79\u3002\u518D\u770B\u8FD9\u4E2A\u82B1\u8272\u5177\u4F53\u5982\u4F55\u884C\u52A8\u3002\u4EFB\u4F55\u4EBA\u90FD\u53EF\u4EE5\u5C1D\u8BD5\u8FD9\u56DB\u79CD\u59FF\u6001\u3002",
    example: "\u661F\u5E01\u4F8D\u4ECE\u62AC\u5934\u7AEF\u8BE6\u661F\u5E01\uFF0C\u9002\u5408\u95EE\u300C\u6211\u8981\u7814\u7A76\u54EA\u4E2A\u7EC6\u8282\uFF1F\u300D\u661F\u5E01\u9A91\u58EB\u5750\u5728\u505C\u9A7B\u7684\u9A6C\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u628A\u63A8\u8FDB\u7406\u89E3\u4E3A\u7A33\u5B9A\u5730\u6267\u884C\u3002",
    practice: "\u9009\u4E00\u4EF6\u4F60\u8981\u5B8C\u6210\u7684\u4E8B\uFF0C\u4F9D\u6B21\u8BF4\u51FA\u63A2\u7D22\u3001\u63A8\u8FDB\u3001\u7167\u6599\u548C\u7EDF\u7B79\u65F6\u5404\u4F1A\u505A\u4EC0\u4E48\u3002",
    transfer: "\u9009\u4E00\u4E2A\u5341\u5206\u949F\u80FD\u5B8C\u6210\u7684\u5C0F\u4EFB\u52A1\uFF0C\u5206\u522B\u7528\u4F8D\u4ECE\u4E0E\u9A91\u58EB\u7684\u65B9\u5F0F\u5F00\u59CB\u3002\u4F60\u73B0\u5728\u66F4\u7F3A\u54EA\u4E00\u6B65\uFF1F",
    spread: "career",
    checks: [
      check(
        "pentacles-11",
        "\u8FD9\u4F4D\u4F8D\u4ECE\u628A\u6CE8\u610F\u529B\u653E\u5728\u54EA\u91CC\uFF1F\u628A\u8FD9\u4E2A\u59FF\u52BF\u501F\u6765\uFF0C\u4F60\u4F1A\u600E\u6837\u5F00\u59CB\u5B66\u4E60\uFF1F",
        "\u628A\u8EAB\u4EFD\u8BCD\u6682\u65F6\u906E\u4F4F\uFF0C\u53EA\u770B\u53CC\u624B\u548C\u76EE\u5149\u3002\u60F3\u4E00\u4EF6\u53EF\u4EE5\u7167\u7740\u505A\u7684\u5C0F\u52A8\u4F5C\u3002",
        "\u54EA\u79CD\u8BF4\u6CD5\u6700\u80FD\u501F\u7528\u4F8D\u4ECE\u7684\u59FF\u6001\uFF1F",
        "\u5148\u628A\u624B\u91CC\u7684\u6837\u54C1\u770B\u4ED4\u7EC6\uFF0C\u627E\u4E00\u4E2A\u60F3\u5B66\u7684\u95EE\u9898\u3002",
        "\u80AF\u5B9A\u4F1A\u6709\u4E00\u4F4D\u7279\u5B9A\u5E74\u9F84\u7684\u4EBA\u6765\u5E2E\u6211\u3002",
        "\u65E2\u7136\u662F\u661F\u5E01\uFF0C\u5C31\u5FC5\u987B\u5148\u505A\u9884\u7B97\u8868\u3002",
        "\u7AEF\u8BE6\u624B\u4E2D\u7269\u80FD\u652F\u6301\u5B66\u4E60\u548C\u8BD5\u63A2\u3002\u8EAB\u4EFD\u4E0E\u5E74\u9F84\u6CA1\u6709\u4E00\u4E00\u5BF9\u5E94\uFF0C\u9884\u7B97\u4E5F\u53EA\u662F\u4F17\u591A\u529E\u6CD5\u4E4B\u4E00\u3002"
      ),
      check(
        "wands-12",
        "\u9A6C\u7684\u524D\u8E44\u548C\u9A91\u58EB\u7684\u8EAB\u4F53\u671D\u5411\u54EA\u91CC\uFF1F\u9047\u5230\u540C\u4E00\u9879\u4EFB\u52A1\uFF0C\u4F60\u4F1A\u600E\u6837\u63A8\u8FDB\uFF1F",
        "\u6BD4\u8F83\u4F8D\u4ECE\u7684\u53CC\u811A\u548C\u9A6C\u7684\u524D\u8E44\u3002\u627E\u4E00\u4E2A\u80FD\u8BA9\u8BA1\u5212\u52A8\u8D77\u6765\u3001\u53C8\u53EF\u4EE5\u968F\u65F6\u505C\u4E0B\u7684\u52A8\u4F5C\u3002",
        "\u540C\u6837\u7684\u4EFB\u52A1\uFF0C\u6362\u6210\u8FD9\u4F4D\u9A91\u58EB\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u4EC0\u4E48\uFF1F",
        "\u501F\u8DC3\u8D77\u7684\u9A6C\u63D0\u9192\u81EA\u5DF1\uFF0C\u5148\u542F\u52A8\u4E00\u4E2A\u77ED\u5B9E\u9A8C\u3002",
        "\u7B49\u9A91\u58EB\u5728\u73B0\u5B9E\u91CC\u51FA\u73B0\u518D\u5F00\u59CB\u3002",
        "\u7ED9\u719F\u4EBA\u8D34\u4E0A\u4E00\u4E2A\u6C38\u8FDC\u51B2\u52A8\u7684\u6807\u7B7E\u3002",
        "\u8DC3\u9A6C\u63D0\u4F9B\u4E86\u52A8\u8D77\u6765\u7684\u7EBF\u7D22\u3002\u628A\u5B83\u8F6C\u6210\u4E00\u9879\u77ED\u5B9E\u9A8C\uFF0C\u5C31\u53EF\u4EE5\u5B9E\u9645\u89C2\u5BDF\u8FD9\u80A1\u51B2\u52B2\u7684\u6548\u679C\u3002"
      )
    ]
  },
  {
    id: "position",
    chapter: 2,
    title: "\u628A\u540C\u4E00\u5F20\u724C\u6362\u4E2A\u4F4D\u7F6E",
    focus: "\u8BA9\u724C\u4F4D\u6539\u53D8\u8BFB\u6CD5",
    idea: "\u724C\u4F4D\u76F8\u5F53\u4E8E\u7ED9\u724C\u9762\u6307\u5B9A\u4E00\u4E2A\u95EE\u9898\u3002\u5148\u5FF5\u51FA\u724C\u4F4D\uFF0C\u518D\u6311\u4E00\u5904\u753B\u9762\u7EC6\u8282\uFF0C\u6700\u540E\u628A\u5B83\u8FDE\u6210\u4E00\u53E5\u56DE\u5E94\u3002\u540C\u4E00\u5E45\u753B\u53EF\u4EE5\u540C\u65F6\u5BB9\u7EB3\u52A9\u529B\u548C\u963B\u788D\u3002",
    example: "\u9690\u8005\u5728\u300C\u52A9\u529B\u300D\u4F4D\uFF0C\u6211\u60F3\u5230\u7ED9\u81EA\u5DF1\u4E00\u6BB5\u5B89\u9759\u7684\u601D\u8003\u65F6\u95F4\u3002\u5728\u300C\u963B\u788D\u300D\u4F4D\uFF0C\u6211\u4F1A\u68C0\u67E5\u81EA\u5DF1\u6709\u6CA1\u6709\u628A\u9700\u8981\u8BA8\u8BBA\u7684\u4E8B\u4E5F\u95F7\u5728\u5FC3\u91CC\u3002",
    practice: "\u62FF\u4E00\u5F20\u4F60\u719F\u6089\u7684\u724C\uFF0C\u5206\u522B\u8865\u5168\u300C\u5B83\u80FD\u5E2E\u6211\u2026\u2026\u300D\u548C\u300C\u5982\u679C\u7528\u8FC7\u5934\uFF0C\u6211\u4F1A\u2026\u2026\u300D\u3002",
    transfer: "\u8BA9\u8FD9\u4E2A\u4EBA\u4ECD\u7136\u4FDD\u6301\u539F\u59FF\u52BF\uFF0C\u628A\u724C\u4F4D\u6362\u6210\u300C\u52A9\u529B\u300D\u3002\u540C\u4E00\u4EFD\u8C28\u614E\u53EF\u4EE5\u5B88\u4F4F\u4EC0\u4E48\uFF1F",
    spread: "resources_action",
    checks: [
      check(
        "major-09",
        "\u5982\u679C\u8FD9\u4E2A\u4F4D\u7F6E\u53EB\u300C\u52A9\u529B\u300D\uFF0C\u706F\u548C\u72EC\u5904\u80FD\u5E2E\u4F60\u505A\u4EC0\u4E48\uFF1F",
        "\u628A\u300C\u72EC\u5904\u300D\u52A0\u5230\u300C\u5B83\u53EF\u4EE5\u8BA9\u6211\u2026\u2026\u300D\u540E\u9762\u3002\u8865\u4E0A\u4E00\u4E2A\u5B9E\u9645\u7528\u9014\u3002",
        "\u5982\u679C\u724C\u4F4D\u5199\u7740\u300C\u52A9\u529B\u300D\uFF0C\u54EA\u4E00\u53E5\u76F4\u63A5\u56DE\u7B54\u4E86\u5B83\uFF1F",
        "\u6211\u53EF\u4EE5\u501F\u4E00\u6BB5\u72EC\u5904\u65F6\u95F4\u6574\u7406\u601D\u7EEA\u3002",
        "\u6211\u5DF2\u7ECF\u72EC\u81EA\u625B\u4E86\u592A\u591A\u4E8B\u3002",
        "\u6211\u4E0A\u5468\u6CA1\u6709\u53C2\u52A0\u805A\u4F1A\u3002",
        "\u6574\u7406\u601D\u7EEA\u8BF4\u51FA\u4E86\u72EC\u5904\u5982\u4F55\u5E2E\u5FD9\u3002\u5176\u4F59\u4E24\u53E5\u66F4\u9002\u5408\u653E\u5728\u963B\u788D\u4E0E\u8FC7\u53BB\u7684\u4F4D\u7F6E\u3002"
      ),
      check(
        "pentacles-04",
        "\u5982\u679C\u4F4D\u7F6E\u6362\u6210\u300C\u963B\u788D\u300D\uFF0C\u4ED6\u7D27\u7D27\u62A4\u4F4F\u7684\u4E1C\u897F\u53EF\u80FD\u600E\u6837\u9650\u5236\u884C\u52A8\uFF1F",
        "\u770B\u4ED6\u624B\u81C2\u548C\u811A\u4E0B\u7684\u4F4D\u7F6E\u3002\u5982\u679C\u8981\u8D70\u4E00\u6B65\u6216\u63A5\u8FC7\u522B\u7684\u4E1C\u897F\uFF0C\u5F97\u5148\u677E\u5F00\u54EA\u91CC\uFF1F",
        "\u628A\u7D27\u62B1\u661F\u5E01\u7684\u4EBA\u653E\u5230\u300C\u963B\u788D\u300D\u4F4D\uFF0C\u8BD5\u8BFB\u4E00\u53E5\u3002",
        "\u8FC7\u4E8E\u6015\u5931\u53BB\u624B\u91CC\u7684\u8D44\u6E90\uFF0C\u53EF\u80FD\u8BA9\u6211\u4E0D\u6562\u8BD5\u7528\u5B83\u3002",
        "\u6211\u53EF\u4EE5\u501F\u5DF2\u6709\u50A8\u5907\u505A\u4E00\u4E2A\u8BD5\u9A8C\u3002",
        "\u6211\u62E5\u6709\u56DB\u6837\u4E1C\u897F\u3002",
        "\u7D27\u62B1\u8BA9\u4EBA\u60F3\u5230\u5B88\u4F4F\u3002\u653E\u5728\u963B\u788D\u4F4D\uFF0C\u53EF\u4EE5\u8FFD\u95EE\u8FD9\u79CD\u4FDD\u62A4\u4F55\u65F6\u59A8\u788D\u884C\u52A8\u3002\u8BD5\u7528\u50A8\u5907\u66F4\u50CF\u52A9\u529B\u4F4D\u7684\u56DE\u7B54\u3002"
      )
    ]
  },
  {
    id: "reversal",
    chapter: 2,
    title: "\u628A\u9006\u4F4D\u8BFB\u51FA\u5C42\u6B21",
    focus: "\u8BD5\u8BFB\u53D7\u963B\u3001\u8FC7\u5EA6\u4E0E\u5185\u5316",
    idea: "\u672C\u7EC3\u4E60\u5148\u8BFB\u6B63\u4F4D\u4E3B\u9898\uFF0C\u518D\u8F6E\u6D41\u8BD5\u95EE\u300C\u54EA\u91CC\u5361\u4F4F\u4E86\u3001\u54EA\u91CC\u7528\u529B\u8FC7\u5934\u3001\u54EA\u91CC\u53EA\u5728\u5FC3\u91CC\u53D1\u751F\u300D\u3002\u9009\u4E00\u4E2A\u6700\u6709\u60C5\u5883\u4F9D\u636E\u7684\u89E3\u91CA\u3002\u4E5F\u53EF\u4EE5\u53EA\u7EC3\u6B63\u4F4D\u3002",
    example: "\u8282\u5236\u7684\u8C03\u914D\u611F\u653E\u5230\u9006\u4F4D\uFF0C\u53EF\u80FD\u662F\u4E00\u76F4\u8C03\u4E0D\u597D\u8282\u594F\uFF0C\u4E5F\u53EF\u80FD\u662F\u8C03\u6574\u8FC7\u5934\u3002\u8981\u5206\u6E05\u5B83\u4EEC\uFF0C\u53EF\u4EE5\u56DE\u770B\u81EA\u5DF1\u6700\u8FD1\u4E00\u6B21\u6539\u8BA1\u5212\u7684\u7406\u7531\u3002",
    practice: "\u627E\u4E00\u5F20\u5E38\u88AB\u8BFB\u5F97\u5F88\u79EF\u6781\u7684\u724C\u3002\u7ED9\u5B83\u7684\u4E3B\u9898\u52A0\u4E0A\u300C\u8FC7\u591A\u300D\u4E0E\u300C\u8FC7\u5C11\u300D\uFF0C\u5206\u522B\u4E3E\u4E2A\u65E5\u5E38\u4F8B\u5B50\u3002",
    transfer: "\u5BF9\u7167\u4E00\u6B21\u81EA\u5DF1\u5907\u9F50\u6750\u6599\u5374\u6CA1\u5F00\u5DE5\u7684\u7ECF\u5386\u3002\u7F3A\u7684\u662F\u65B9\u6CD5\u3001\u65F6\u95F4\uFF0C\u8FD8\u662F\u613F\u610F\u5148\u8BD5\u4E00\u6B21\u7684\u7A7A\u95F4\uFF1F",
    spread: "mirror",
    checks: [
      check(
        "major-14",
        "\u628A\u8C03\u914D\u8FD9\u4EF6\u4E8B\u505A\u5F97\u592A\u5C11\u3001\u592A\u591A\uFF0C\u5404\u4F1A\u662F\u4EC0\u4E48\u6837\u5B50\uFF1F",
        "\u60F3\u4E00\u6B21\u8BA1\u5212\u521A\u6539\u597D\u53C8\u88AB\u6539\u52A8\u7684\u7ECF\u5386\u3002\u65B0\u8282\u594F\u771F\u6B63\u8BD5\u8FC7\u51E0\u5929\uFF1F",
        "\u5982\u679C\u4E00\u4E2A\u8BA1\u5212\u6BCF\u5929\u88AB\u53CD\u590D\u6539\u52A8\uFF0C\u54EA\u79CD\u9006\u4F4D\u8BFB\u6CD5\u503C\u5F97\u5148\u67E5\uFF1F",
        "\u8C03\u8282\u8FC7\u591A\uFF0C\u4EE5\u81F3\u4E8E\u6CA1\u6709\u7ED9\u65B0\u8282\u594F\u7559\u4E0B\u65F6\u95F4\u3002",
        "\u9006\u4F4D\u610F\u5473\u7740\u524D\u9762\u7684\u52AA\u529B\u5168\u90E8\u767D\u8D39\u3002",
        "\u9006\u4F4D\u4F1A\u8BA9\u751F\u6D3B\u91CC\u6BCF\u4E2A\u9886\u57DF\u90FD\u5931\u8861\u3002",
        "\u53CD\u590D\u4FEE\u6539\u662F\u5177\u4F53\u6761\u4EF6\uFF0C\u80FD\u652F\u6301\u300C\u8C03\u8282\u8FC7\u591A\u300D\u3002\u9700\u8981\u7EE7\u7EED\u6838\u5B9E\u6539\u52A8\u7684\u539F\u56E0\u548C\u5B9E\u9645\u5F71\u54CD\u3002"
      ),
      check(
        "major-01",
        "\u684C\u4E0A\u7684\u7269\u4EF6\u9F50\u5168\uFF0C\u884C\u52A8\u5374\u8FDF\u8FDF\u6CA1\u6709\u5F00\u59CB\u3002\u4F60\u4F1A\u5148\u68C0\u67E5\u54EA\u4E00\u6B65\uFF1F",
        "\u5148\u5728\u6B63\u5411\u770B\u6E05\u4ED6\u7684\u624B\u548C\u684C\u9762\uFF0C\u518D\u8F6C\u56DE\u9006\u4F4D\u3002\u5217\u51FA\u4ECE\u51C6\u5907\u5230\u52A8\u624B\u4E4B\u95F4\u7684\u4E24\u4E2A\u73AF\u8282\u3002",
        "\u5DF2\u7ECF\u5907\u597D\u5DE5\u5177\uFF0C\u5374\u8FDF\u8FDF\u6CA1\u52A8\u624B\u3002\u8BD5\u8BFB\u9B54\u672F\u5E08\u9006\u4F4D\u3002",
        "\u4ECE\u610F\u56FE\u5230\u884C\u52A8\u7684\u54EA\u4E00\u6B65\u5361\u4F4F\u4E86\uFF1F",
        "\u8FD9\u8BC1\u660E\u6211\u5B8C\u5168\u6CA1\u6709\u80FD\u529B\u3002",
        "\u4E00\u5B9A\u6709\u4EBA\u6545\u610F\u963B\u62E6\u6211\u3002",
        "\u753B\u9762\u7ED9\u4E86\u5DE5\u5177\uFF0C\u60C5\u5883\u7ED9\u4E86\u5C1A\u672A\u884C\u52A8\u3002\u53EF\u4EE5\u4ECE\u4E2D\u95F4\u90A3\u4E00\u6B65\u67E5\u8D77\uFF0C\u80FD\u529B\u548C\u4ED6\u4EBA\u52A8\u673A\u4ECD\u7F3A\u4F9D\u636E\u3002"
      )
    ]
  },
  {
    id: "link",
    chapter: 2,
    title: "\u4ECE\u4E24\u5F20\u724C\u8BFB\u51FA\u4E00\u53E5\u8BDD",
    focus: "\u7528\u52A8\u4F5C\u548C\u8FDE\u63A5\u8BCD\u4E32\u724C",
    idea: "\u7ED9\u6BCF\u5F20\u724C\u6311\u4E00\u4E2A\u52A8\u8BCD\u3002\u5148\u7528\u300C\u4ECE\u2026\u2026\u5230\u2026\u2026\u300D\u5199\u51FA\u53D8\u5316\uFF0C\u518D\u8BD5\u4E00\u6B21\u300C\u867D\u7136\u2026\u2026\u4ECD\u7136\u2026\u2026\u300D\u3002\u54EA\u4E2A\u7248\u672C\u66F4\u8D34\u5408\u724C\u4F4D\u548C\u4F60\u7684\u95EE\u9898\uFF1F",
    example: "\u661F\u5E01\u4E03\u501A\u9504\u7AEF\u8BE6\uFF0C\u661F\u5E01\u516B\u4F4E\u5934\u51FF\u523B\u3002\u63A5\u5728\u4E00\u8D77\uFF0C\u6211\u60F3\u5230\u4ECE\u68C0\u67E5\u8FDB\u5EA6\uFF0C\u8F6C\u5230\u6311\u4E00\u4E2A\u624B\u6CD5\u53CD\u590D\u7EC3\u3002",
    practice: "\u628A\u4E24\u5F20\u724C\u987A\u5E8F\u8C03\u6362\u3002\u6545\u4E8B\u53D8\u6210\u300C\u7EC3\u4E86\u4E00\u9635\uFF0C\u8BE5\u505C\u4E0B\u6765\u770B\u770B\u300D\u65F6\uFF0C\u54EA\u4E00\u79CD\u987A\u5E8F\u66F4\u50CF\u4F60\u73B0\u5728\u7684\u5904\u5883\uFF1F",
    transfer: "\u5728\u4E24\u724C\u8FDE\u8BFB\u91CC\u4EA4\u6362\u5DE6\u53F3\u4E24\u5F20\u724C\u3002\u5404\u5199\u4E00\u53E5\u8BDD\uFF0C\u770B\u770B\u54EA\u53E5\u66F4\u7B26\u5408\u4F60\u73B0\u5728\u7684\u5DE5\u4F5C\u8282\u594F\u3002",
    spread: "timeline",
    checks: [
      check(
        "pentacles-07",
        "\u8FD9\u4E2A\u4EBA\u6B63\u5728\u505A\u4EC0\u4E48\uFF1F\u4E0B\u4E00\u5F20\u82E5\u662F\u5FD9\u7740\u51FF\u523B\u7684\u4EBA\uFF0C\u4E2D\u95F4\u7528\u4EC0\u4E48\u8BCD\u6765\u8FDE\u63A5\uFF1F",
        "\u5148\u5355\u72EC\u8BF4\u51FA\u6BCF\u4E2A\u4EBA\u7684\u52A8\u8BCD\u3002\u628A\u300C\u4E8E\u662F\u300D\u653E\u5728\u4E24\u4E2A\u52A8\u4F5C\u4E4B\u95F4\uFF0C\u8BFB\u4E00\u904D\u3002",
        "\u63A5\u5230\u5FD9\u7740\u51FF\u523B\u7684\u661F\u5E01\u516B\u4E4B\u524D\uFF0C\u54EA\u4E2A\u52A8\u8BCD\u6700\u80FD\u4FDD\u7559\u4E03\u7684\u52A8\u4F5C\uFF1F",
        "\u505C\u4E0B\u7AEF\u8BE6\u3002",
        "\u7EE7\u7EED\u51FF\u523B\u3002",
        "\u4EA4\u7ED9\u522B\u4EBA\u3002",
        "\u4EBA\u7269\u501A\u7740\u5DE5\u5177\u770B\u5411\u690D\u682A\u3002\u9009\u300C\u7AEF\u8BE6\u300D\uFF0C\u624D\u80FD\u548C\u4E0B\u4E00\u5F20\u7684\u53CD\u590D\u51FF\u523B\u5F62\u6210\u6709\u6839\u636E\u7684\u53D8\u5316\u3002"
      ),
      check(
        "pentacles-08",
        "\u8BA9\u51FF\u523B\u7684\u4EBA\u8D70\u5728\u524D\u9762\uFF0C\u7AEF\u8BE6\u6210\u679C\u7684\u4EBA\u8DDF\u5728\u540E\u9762\u3002\u6545\u4E8B\u4F1A\u600E\u6837\u53D8\uFF1F",
        "\u628A\u661F\u5E01\u516B\u7684\u9524\u5B50\u5F53\u4F5C\u7B2C\u4E00\u5E55\uFF0C\u518D\u8BA9\u661F\u5E01\u4E03\u7684\u4EBA\u51FA\u573A\u3002\u5148\u540E\u6B21\u5E8F\u5F71\u54CD\u54EA\u4EF6\u4E8B\uFF1F",
        "\u73B0\u5728\u628A\u516B\u653E\u5728\u4E03\u4E4B\u524D\u3002\u54EA\u53E5\u8BDD\u54CD\u5E94\u4E86\u65B0\u987A\u5E8F\uFF1F",
        "\u7EC3\u4E86\u4E00\u9635\uFF0C\u505C\u4E0B\u6765\u56DE\u770B\u6210\u6548\u3002",
        "\u5148\u89C2\u5BDF\u957F\u52BF\uFF0C\u518D\u5F00\u59CB\u53CD\u590D\u7EC3\u4E60\u3002",
        "\u4E24\u5F20\u90FD\u662F\u661F\u5E01\uFF0C\u6240\u4EE5\u987A\u5E8F\u6CA1\u6709\u7528\u3002",
        "\u516B\u7684\u51FF\u523B\u5728\u524D\uFF0C\u4E03\u7684\u505C\u9A7B\u5728\u540E\u3002\u987A\u5E8F\u548C\u52A8\u4F5C\u4E00\u8D77\u51B3\u5B9A\u4E86\u8FD9\u6B21\u7EC3\u4E60\u7684\u8FDE\u63A5\u8BCD\u3002"
      )
    ]
  },
  {
    id: "choose",
    chapter: 2,
    title: "\u5148\u5B9A\u95EE\u9898\uFF0C\u518D\u9009\u724C\u9635",
    focus: "\u63A7\u5236\u95EE\u9898\u7684\u5927\u5C0F",
    idea: "\u5148\u628A\u60F3\u77E5\u9053\u7684\u4E8B\u5199\u6210\u4E00\u4E2A\u95EE\u9898\u3002\u6BCF\u52A0\u4E00\u4E2A\u724C\u4F4D\uFF0C\u5C31\u8981\u8BF4\u6E05\u5B83\u63D0\u4F9B\u4EC0\u4E48\u65B0\u4FE1\u606F\u3002\u82E5\u4E24\u5F20\u5DF2\u7ECF\u80FD\u6BD4\u8F83\u4E24\u79CD\u89E3\u91CA\uFF0C\u5C31\u5148\u5230\u8FD9\u91CC\u3002",
    example: "\u95EE\u300C\u6211\u662F\u4E0D\u662F\u60F3\u591A\u4E86\u300D\u65F6\uFF0C\u53EF\u4EE5\u7528\u4E8B\u5B9E\u4E0E\u8054\u60F3\uFF0C\u4F9D\u6B21\u533A\u5206\u770B\u89C1\u7684\u4E8B\u3001\u6DFB\u52A0\u7684\u89E3\u91CA\u548C\u6838\u5B9E\u529E\u6CD5\u3002\u8981\u5728\u4E24\u4E2A\u5177\u4F53\u65B9\u6848\u4E4B\u95F4\u53D6\u820D\u65F6\uFF0C\u518D\u8003\u8651\u4E8C\u9009\u4E00\u3002",
    practice: "\u8BD5\u7740\u8BBE\u8BA1\u4E24\u4E2A\u4E92\u4E0D\u91CD\u590D\u7684\u724C\u4F4D\u3002\u5220\u6389\u4E00\u4E2A\u4F1A\u5931\u53BB\u54EA\u90E8\u5206\u4FE1\u606F\uFF1F",
    transfer: "\u8BA9\u6BCF\u4E2A\u724C\u4F4D\u53EA\u56DE\u7B54\u4E00\u4EF6\u4E8B\uFF0C\u6700\u540E\u7559\u4E00\u4E2A\u80FD\u5728\u73B0\u5B9E\u91CC\u6838\u5B9E\u7684\u95EE\u9898\u3002",
    spread: "lens",
    checks: [
      check(
        "major-11",
        "\u8FD9\u67B6\u5929\u5E73\u8BA9\u4F60\u60F3\u5230\u4EC0\u4E48\u6BD4\u8F83\u6807\u51C6\uFF1F\u4E24\u4EFD\u9080\u8BF7\u53EA\u80FD\u63A5\u53D7\u4E00\u4EFD\uFF0C\u9700\u8981\u54EA\u4E9B\u4F4D\u7F6E\uFF1F",
        "\u7ED9\u4E24\u4EFD\u9080\u8BF7\u5404\u7559\u4E00\u4E2A\u4F4D\u7F6E\uFF0C\u518D\u95EE\u81EA\u5DF1\u662F\u5426\u8FD8\u9700\u8981\u4E00\u4E2A\u5171\u540C\u7684\u6BD4\u8F83\u6807\u51C6\u3002",
        "\u4E24\u4EFD\u9080\u8BF7\u53EA\u80FD\u63A5\u53D7\u4E00\u4EFD\uFF0C\u60F3\u6BD4\u8F83\u5404\u81EA\u4EE3\u4EF7\u3002\u9009\u54EA\u7EC4\u724C\u4F4D\uFF1F",
        "\u8D77\u70B9\u3001\u65B9\u6848 A\u3001\u65B9\u6848 B\u3001\u6BD4\u8F83\u51C6\u5219\u3002",
        "\u8FC7\u53BB\u3001\u73B0\u5728\u3001\u672A\u6765\u3002",
        "\u8EAB\u4F53\u3001\u611F\u53D7\u3001\u4EF7\u503C\u3002",
        "\u4E24\u6761\u8DEF\u5F84\u4E0E\u540C\u4E00\u6761\u6BD4\u8F83\u51C6\u5219\u80FD\u76F4\u63A5\u670D\u52A1\u53D6\u820D\u3002\u65F6\u95F4\u6D41\u548C\u8EAB\u5FC3\u7075\u5206\u522B\u64C5\u957F\u56DE\u987E\u548C\u81EA\u6211\u76D8\u70B9\u3002"
      ),
      check(
        "swords-02",
        "\u670B\u53CB\u8FD8\u6CA1\u56DE\u4FE1\u3002\u60F3\u5206\u6E05\u77E5\u9053\u7684\u4E8B\u548C\u81EA\u5DF1\u7684\u63A8\u6D4B\uFF0C\u9700\u8981\u54EA\u4E9B\u724C\u4F4D\uFF1F",
        "\u5148\u5199\u4E0B\u624B\u673A\u5C4F\u5E55\u4E0A\u786E\u5B9E\u80FD\u786E\u8BA4\u7684\u4E8B\u3002\u8FD8\u9700\u8981\u4EC0\u4E48\u4FE1\u606F\u624D\u80FD\u68C0\u67E5\u81EA\u5DF1\u7684\u89E3\u91CA\uFF1F",
        "\u53EA\u77E5\u9053\u670B\u53CB\u6CA1\u6709\u56DE\u4FE1\uFF0C\u60F3\u5206\u6E05\u81EA\u5DF1\u662F\u5426\u60F3\u591A\u4E86\u3002\u5148\u9009\u4EC0\u4E48\uFF1F",
        "\u4E8B\u5B9E\u4E0E\u8054\u60F3\uFF0C\u6700\u540E\u7559\u4E00\u4E2A\u6838\u5B9E\u529E\u6CD5\u3002",
        "\u5E74\u5EA6\u5C55\u671B\uFF0C\u63A8\u7B97\u56DE\u4FE1\u65E5\u671F\u3002",
        "\u53CD\u590D\u62BD\u6BCF\u65E5\u724C\uFF0C\u76F4\u5230\u731C\u51FA\u539F\u56E0\u3002",
        "\u5DF2\u77E5\u7684\u662F\u6CA1\u6709\u56DE\u4FE1\u3002\u628A\u731C\u60F3\u4E0E\u53EF\u8BE2\u95EE\u7684\u4E8B\u5B9E\u5206\u5F00\uFF0C\u4F1A\u6BD4\u589E\u52A0\u62BD\u724C\u6B21\u6570\u66F4\u6709\u5E2E\u52A9\u3002"
      )
    ]
  },
  {
    id: "limits",
    chapter: 3,
    title: "\u5173\u7CFB\u91CC\uFF0C\u54EA\u4E9B\u4E8B\u6211\u80FD\u77E5\u9053",
    focus: "\u4FDD\u7559\u5BF9\u65B9\u7684\u89E3\u91CA\u6743",
    idea: "\u628A\u5173\u7CFB\u724C\u9635\u91CC\u5173\u4E8E\u5BF9\u65B9\u7684\u53E5\u5B50\u5206\u6210\u4E09\u7C7B\u3002\u5BF9\u65B9\u8BF4\u8FC7\u4EC0\u4E48\u3001\u6211\u89C2\u5BDF\u5230\u4EC0\u4E48\u3001\u6211\u731C\u4E86\u4EC0\u4E48\u3002\u53EA\u6709\u524D\u4E24\u7C7B\u80FD\u4F5C\u4E3A\u5DF2\u77E5\u80CC\u666F\uFF0C\u7B2C\u4E09\u7C7B\u7559\u7ED9\u6C9F\u901A\u3002",
    example: "\u5B9D\u5251\u516D\u91CC\u6709\u4EBA\u6491\u8239\uFF0C\u6709\u4EBA\u5750\u7740\u3002\u6709\u4EBA\u5728\u627F\u62C5\u67D0\u4E2A\u52A8\u4F5C\uFF0C\u4F46\u56FE\u91CC\u6CA1\u6709\u8BF4\u4E58\u5BA2\u662F\u5426\u6EE1\u610F\u3002\u6211\u4F1A\u5148\u95EE\u300C\u8FD9\u6BB5\u5B89\u6392\u91CC\uFF0C\u5404\u81EA\u613F\u610F\u627F\u62C5\u4EC0\u4E48\uFF1F\u300D",
    practice: "\u628A\u4E00\u53E5\u300C\u4ED6\u80AF\u5B9A\u2026\u2026\u300D\u6539\u5199\u6210\u4E00\u53E5\u4E0D\u9884\u8BBE\u5BF9\u65B9\u7B54\u6848\u7684\u9080\u8BF7\u3002",
    transfer: "\u628A\u81EA\u5DF1\u5E38\u8BF4\u7684\u4E00\u53E5\u597D\u610F\u6539\u6210\u9080\u8BF7\uFF0C\u8BFB\u4E00\u904D\uFF0C\u68C0\u67E5\u5BF9\u65B9\u662F\u5426\u6709\u62D2\u7EDD\u7684\u4F59\u5730\u3002",
    spread: "boundary",
    checks: [
      check(
        "swords-06",
        "\u8239\u4E0A\u8C01\u5728\u6491\u8239\uFF0C\u8C01\u5728\u4E58\u5750\uFF1F\u53EA\u51ED\u753B\u9762\u80FD\u77E5\u9053\u4ED6\u4EEC\u613F\u610F\u600E\u6837\u5206\u5DE5\u5417\uFF1F",
        "\u6309\u52A8\u4F5C\u3001\u8BF4\u8FC7\u7684\u8BDD\u3001\u81EA\u5DF1\u7684\u731C\u6D4B\u5206\u4E09\u680F\u3002\u5148\u770B\u770B\u54EA\u680F\u53EF\u4EE5\u5F53\u4F5C\u5DF2\u77E5\u6761\u4EF6\u3002",
        "\u5173\u7CFB\u724C\u9635\u7684\u300C\u5BF9\u65B9\u89C6\u89D2\u300D\u53EF\u4EE5\u4F9D\u636E\u4EC0\u4E48\uFF1F",
        "\u5BF9\u65B9\u660E\u786E\u8BB2\u8FC7\u7684\u8BDD\u548C\u53CC\u65B9\u5DF2\u6709\u7684\u5B89\u6392\u3002",
        "\u51ED\u4E58\u5BA2\u7684\u671D\u5411\uFF0C\u65AD\u5B9A\u5BF9\u65B9\u538C\u5026\u5173\u7CFB\u3002",
        "\u4ECE\u5251\u7684\u6570\u91CF\u7B97\u51FA\u5BF9\u65B9\u7684\u79BB\u5F00\u65E5\u671F\u3002",
        "\u5177\u4F53\u8868\u8FBE\u53EF\u4EE5\u590D\u6838\u3002\u753B\u9762\u80FD\u63D0\u9192\u6211\u4EEC\u7559\u610F\u5206\u5DE5\uFF0C\u5374\u66FF\u4EE3\u4E0D\u4E86\u5BF9\u65B9\u7684\u56DE\u7B54\u3002"
      ),
      check(
        "cups-06",
        "\u6709\u4EBA\u9012\u51FA\u4E00\u53EA\u676F\u3002\u600E\u6837\u95EE\uFF0C\u624D\u80FD\u8BA9\u63A5\u676F\u5B50\u7684\u4EBA\u4E5F\u6709\u673A\u4F1A\u8BF4\u4E0D\uFF1F",
        "\u5206\u522B\u8BF4\u4E00\u6B21\u300C\u613F\u610F\u300D\u300C\u4E0D\u613F\u610F\u300D\u300C\u6362\u4E2A\u65B9\u5F0F\u300D\u3002\u4F60\u63D0\u51FA\u7684\u95EE\u9898\u5BB9\u5F97\u4E0B\u8FD9\u4E09\u79CD\u56DE\u7B54\u5417\uFF1F",
        "\u753B\u91CC\u6709\u4EBA\u9012\u51FA\u76DB\u7740\u82B1\u7684\u676F\u5B50\u3002\u600E\u6837\u95EE\u80FD\u4FDD\u7559\u5BF9\u65B9\u9009\u62E9\uFF1F",
        "\u4E0A\u6B21\u90A3\u79CD\u5E2E\u52A9\uFF0C\u4F60\u8FD8\u5E0C\u671B\u6211\u7EE7\u7EED\u5417\uFF1F",
        "\u4F60\u4E00\u5B9A\u559C\u6B22\u6211\u66FF\u4F60\u5B89\u6392\u597D\u4E00\u5207\u5427\uFF1F",
        "\u6211\u77E5\u9053\u4F60\u9700\u8981\u4EC0\u4E48\uFF0C\u7167\u505A\u5C31\u884C\u3002",
        "\u628A\u7ED9\u4E88\u548C\u63A5\u53D7\u5206\u5F00\uFF0C\u5C31\u80FD\u7559\u51FA\u540C\u610F\u3001\u62D2\u7EDD\u6216\u66F4\u6362\u65B9\u5F0F\u7684\u7A7A\u95F4\u3002"
      )
    ]
  },
  {
    id: "alternatives",
    chapter: 3,
    title: "\u7ED9\u7B2C\u4E00\u5370\u8C61\u627E\u4E2A\u5BF9\u624B",
    focus: "\u63D0\u51FA\u4E24\u79CD\u53EF\u533A\u5206\u7684\u5047\u8BBE",
    idea: "\u4E3A\u540C\u4E00\u5E45\u753B\u5199\u4E24\u4E2A\u90FD\u8BF4\u5F97\u901A\u7684\u6545\u4E8B\u3002\u8BD5\u7740\u627E\u4E00\u6761\u73B0\u5B9E\u8BC1\u636E\uFF0C\u51FA\u73B0\u65F6\u66F4\u652F\u6301\u5176\u4E2D\u4E00\u4E2A\u3002\u9047\u5230\u53CD\u4F8B\uFF0C\u5C31\u5141\u8BB8\u81EA\u5DF1\u4FEE\u6539\u770B\u6CD5\u3002",
    example: "\u6743\u6756\u4E5D\u7684\u4EBA\u8FD8\u5728\u7AD9\u5C97\u3002\u4E5F\u8BB8\u575A\u6301\u5F88\u6709\u5FC5\u8981\uFF0C\u4E5F\u8BB8\u8EAB\u4F53\u5DF2\u7ECF\u9700\u8981\u4F11\u606F\u3002\u6211\u60F3\u5148\u770B\u6700\u8FD1\u51E0\u6B21\u505C\u4E0B\u6765\u4E4B\u540E\uFF0C\u7CBE\u529B\u548C\u5224\u65AD\u6709\u6CA1\u6709\u53D8\u5316\u3002",
    practice: "\u4ECE\u56FE\u4E2D\u6311\u4E00\u4E2A\u4F60\u521A\u624D\u6CA1\u7528\u4E0A\u7684\u7EC6\u8282\u3002\u5B83\u652F\u6301\u54EA\u4E00\u79CD\u8BF4\u6CD5\uFF0C\u4E5F\u53EF\u80FD\u540C\u65F6\u652F\u6301\u4E24\u79CD\u5417\uFF1F",
    transfer: "\u628A\u79BB\u5F00\u7684\u4E24\u79CD\u89E3\u91CA\u5404\u5199\u6210\u4E00\u53E5\u8BDD\u3002\u518D\u5199\u4E00\u4EF6\u4F1A\u8BA9\u4F60\u653E\u5F03\u5176\u4E2D\u4E00\u4E2A\u89E3\u91CA\u7684\u4E8B\u5B9E\u3002",
    spread: "mirror",
    checks: [
      check(
        "wands-09",
        "\u4F60\u8BFB\u5230\u8B66\u89C9\uFF0C\u8FD8\u662F\u7D27\u7EF7\uFF1F\u54EA\u4EF6\u5B9E\u9645\u53D1\u751F\u7684\u4E8B\u80FD\u533A\u5206\u8FD9\u4E24\u4E2A\u731C\u60F3\uFF1F",
        "\u60F3\u8C61\u4EFB\u52A1\u5DF2\u7ECF\u7ED3\u675F\u3002\u4E24\u79CD\u731C\u60F3\u6210\u7ACB\u65F6\uFF0C\u63A5\u4E0B\u6765\u7684\u884C\u4E3A\u4F1A\u6709\u4EC0\u4E48\u533A\u522B\uFF1F",
        "\u54EA\u4E00\u6B65\u80FD\u5E2E\u52A9\u533A\u5206\u300C\u4FDD\u6301\u8B66\u89C9\u300D\u548C\u300C\u8FC7\u5EA6\u7D27\u7EF7\u300D\uFF1F",
        "\u8BB0\u5F55\u4EFB\u52A1\u7ED3\u675F\u540E\uFF0C\u6211\u8FD8\u4F1A\u4E0D\u4F1A\u53CD\u590D\u68C0\u67E5\u3002",
        "\u53EA\u627E\u80FD\u8BC1\u660E\u6211\u5F88\u575A\u6301\u7684\u56DE\u5FC6\u3002",
        "\u628A\u300C\u8B66\u89C9\u300D\u6362\u6210\u300C\u7559\u5FC3\u300D\u518D\u8BFB\u4E00\u904D\u3002",
        "\u4EFB\u52A1\u7ED3\u675F\u540E\u4ECD\u53CD\u590D\u68C0\u67E5\uFF0C\u53EF\u80FD\u63D0\u793A\u7D27\u7EF7\u5EF6\u7EED\u3002\u53EA\u627E\u652F\u6301\u548C\u66FF\u6362\u8FD1\u4E49\u8BCD\u90FD\u5F88\u96BE\u6539\u53D8\u539F\u5224\u65AD\u3002"
      ),
      check(
        "cups-08",
        "\u4EBA\u7269\u79BB\u5F00\u4E86\u676F\u5B50\u3002\u4E00\u6B21\u63A2\u7D22\u548C\u4E00\u6B21\u56DE\u907F\uFF0C\u63A5\u4E0B\u6765\u5404\u4F1A\u8D70\u5411\u54EA\u91CC\uFF1F",
        "\u7ED9\u753B\u9762\u591A\u52A0\u4E00\u5929\u3002\u8FD9\u4E2A\u4EBA\u771F\u6B63\u505A\u4E86\u4EC0\u4E48\uFF0C\u4F1A\u8BA9\u4F60\u6539\u53D8\u5BF9\u79BB\u5F00\u7684\u7406\u89E3\uFF1F",
        "\u4F60\u731C\u8FD9\u6B21\u79BB\u5F00\u662F\u4E3B\u52A8\u63A2\u7D22\uFF0C\u4E5F\u53EF\u80FD\u662F\u6682\u65F6\u56DE\u907F\u3002\u53EF\u8FFD\u95EE\u4EC0\u4E48\uFF1F",
        "\u79BB\u5F00\u4EE5\u540E\uFF0C\u6211\u5B9E\u9645\u8D70\u5411\u4E86\u54EA\u9879\u8BA1\u5212\uFF1F",
        "\u600E\u6837\u8BC1\u660E\u79BB\u5F00\u6C38\u8FDC\u662F\u5BF9\u7684\uFF1F",
        "\u518D\u7FFB\u51E0\u5F20\uFF0C\u8BA9\u724C\u66FF\u6211\u51B3\u5B9A\u3002",
        "\u540E\u7EED\u884C\u52A8\u53EF\u5E2E\u52A9\u5206\u8FA8\u8FD9\u4E24\u79CD\u89E3\u91CA\uFF0C\u4ECD\u8981\u7ED9\u610F\u5916\u53D8\u5316\u548C\u5176\u4ED6\u539F\u56E0\u7559\u4F4D\u7F6E\u3002"
      )
    ]
  },
  {
    id: "small-test",
    chapter: 3,
    title: "\u628A\u8BFB\u6CD5\u53D8\u6210\u5C0F\u5B9E\u9A8C",
    focus: "\u7EA6\u5B9A\u884C\u52A8\u548C\u56DE\u770B\u4FE1\u53F7",
    idea: "\u7ED9\u8FD9\u6B21\u89E3\u8BFB\u52A0\u4E00\u4E2A\u5F88\u5C0F\u7684\u5C1D\u8BD5\u3001\u4E00\u6BB5\u671F\u9650\u548C\u4E00\u4E2A\u53EF\u89C2\u5BDF\u7684\u4FE1\u53F7\u3002\u5C1D\u8BD5\u8981\u5BB9\u6613\u505C\u4E0B\uFF0C\u7ED3\u679C\u4E0D\u7B26\u5408\u9884\u671F\u4E5F\u80FD\u5B66\u5230\u4E1C\u897F\u3002",
    example: "\u6743\u6756\u5341\u62B1\u6EE1\u4E00\u6346\u6728\u6756\u3002\u6211\u60F3\u5230\u8D1F\u62C5\u8FC7\u591A\u3002\u4ECA\u5929\u5148\u6682\u505C\u4E00\u9879\u53EF\u63A8\u8FDF\u7684\u6574\u7406\u5DE5\u4F5C\uFF0C\u665A\u4E0A\u8BB0\u4E0B\u662F\u5426\u817E\u51FA\u4E86\u4E8C\u5341\u5206\u949F\u3002",
    practice: "\u8BD5\u7740\u5199\u300C\u5982\u679C\u6211\u5728\u2026\u2026\u4E4B\u524D\u5C1D\u8BD5\u2026\u2026\uFF0C\u6211\u4F1A\u7559\u610F\u2026\u2026\u300D\u3002\u4E5F\u5199\u4E0B\u4EC0\u4E48\u65F6\u5019\u613F\u610F\u505C\u4E0B\u6765\u3002",
    transfer: "\u7ED9\u670B\u53CB\u5199\u4E09\u884C\u8BF4\u660E\u3002\u8BF7\u5BF9\u65B9\u7528\u81EA\u5DF1\u7684\u8BDD\u590D\u8FF0\uFF0C\u5708\u51FA\u548C\u539F\u610F\u504F\u5DEE\u6700\u5927\u7684\u4E00\u5904\u3002",
    spread: "situation_action",
    checks: [
      check(
        "wands-10",
        "\u62B1\u7740\u8FD9\u4E48\u591A\u4E1C\u897F\u524D\u8FDB\uFF0C\u5982\u679C\u4ECA\u5929\u53EA\u80FD\u8C03\u6574\u4E00\u4EF6\u4E8B\uFF0C\u4F60\u4F1A\u8BD5\u4EC0\u4E48\uFF1F",
        "\u7ED9\u8FD9\u6B21\u8C03\u6574\u7EA6\u5B9A\u5B8C\u6210\u65F6\u95F4\uFF0C\u518D\u60F3\u597D\u5230\u65F6\u80FD\u770B\u5230\u4EC0\u4E48\u5177\u4F53\u53D8\u5316\u3002",
        "\u54EA\u4E2A\u8BA1\u5212\u80FD\u8BA9\u4ECA\u5929\u665A\u4E0A\u7684\u4F60\u660E\u786E\u590D\u76D8\uFF1F",
        "\u628A\u4E00\u9879\u6742\u4E8B\u632A\u5230\u660E\u5929\uFF0C\u665A\u4E0A\u770B\u6709\u65E0\u4E8C\u5341\u5206\u949F\u7A7A\u6863\u3002",
        "\u4ECE\u6B64\u4EE5\u540E\u518D\u4E5F\u4E0D\u611F\u5230\u538B\u529B\u3002",
        "\u63D0\u9192\u81EA\u5DF1\u4E00\u5B9A\u8981\u8F7B\u677E\u3002",
        "\u7B2C\u4E00\u53E5\u5199\u660E\u52A8\u4F5C\u3001\u65F6\u9650\u548C\u4FE1\u53F7\u3002\u5176\u4F59\u4E24\u53E5\u8868\u8FBE\u613F\u671B\uFF0C\u8FD8\u7F3A\u5C11\u80FD\u6838\u5B9E\u7684\u4E00\u6B65\u3002"
      ),
      check(
        "wands-01",
        "\u8FD9\u6839\u53D1\u82BD\u7684\u6743\u6756\u8BA9\u4F60\u60F3\u5230\u4E00\u4E2A\u65B0\u70B9\u5B50\u3002\u4ECA\u5929\u80FD\u505A\u51FA\u591A\u5C0F\u7684\u6837\u54C1\uFF1F",
        "\u60F3\u4E00\u4E2A\u6CA1\u542C\u8FC7\u8FD9\u4E2A\u70B9\u5B50\u7684\u4EBA\u3002\u4ED6\u505A\u51FA\u4EC0\u4E48\u53CD\u5E94\uFF0C\u4F60\u5C31\u80FD\u77E5\u9053\u81EA\u5DF1\u8BF4\u6E05\u695A\u4E86\u591A\u5C11\uFF1F",
        "\u4E00\u4E2A\u65B0\u70B9\u5B50\u521A\u5192\u51FA\u6765\u3002\u600E\u6837\u8BD5\u4E00\u8BD5\u5B83\u80FD\u4E0D\u80FD\u8BB2\u6E05\u695A\uFF1F",
        "\u4ECA\u5929\u5199\u4E09\u884C\u7B80\u4ECB\uFF0C\u8BF7\u8BFB\u8005\u7528\u4E00\u53E5\u8BDD\u590D\u8FF0\u3002",
        "\u7B49\u5230\u6240\u6709\u6761\u4EF6\u5B8C\u7F8E\u518D\u8BF4\u3002",
        "\u5148\u8981\u6C42\u6BCF\u4E2A\u4EBA\u90FD\u8D5E\u540C\u3002",
        "\u7B80\u4ECB\u548C\u590D\u8FF0\u80FD\u5BF9\u7167\uFF0C\u7406\u89E3\u4E0E\u8D5E\u540C\u4E5F\u80FD\u5206\u5F00\u3002\u4E00\u6B21\u5C1D\u8BD5\u8DB3\u4EE5\u4E3A\u4E0B\u4E00\u6B21\u4FEE\u6539\u63D0\u4F9B\u4F9D\u636E\u3002"
      )
    ]
  },
  {
    id: "revisit",
    chapter: 3,
    title: "\u9694\u51E0\u5929\uFF0C\u518D\u770B\u4E00\u6B21",
    focus: "\u4FDD\u7559\u7B2C\u4E00\u6B21\u7684\u60F3\u6CD5\uFF0C\u518D\u4FEE\u8BA2",
    idea: "\u56DE\u770B\u65F6\u5148\u906E\u4F4F\u65E7\u89E3\u91CA\uFF0C\u72EC\u7ACB\u8BFB\u4E00\u6B21\u3002\u518D\u5BF9\u7167\u4E0A\u6B21\u7684\u539F\u8BDD\u3001\u5B9E\u9645\u53D1\u751F\u7684\u4E8B\u548C\u73B0\u5728\u7684\u770B\u6CD5\u3002\u53EF\u4EE5\u4FDD\u7559\u3001\u8865\u5145\uFF0C\u4E5F\u53EF\u4EE5\u660E\u786E\u6539\u5224\u3002",
    example: "\u4E0A\u5468\u770B\u5230\u661F\u661F\u7684\u6C34\u7F50\uFF0C\u6211\u5199\u300C\u591A\u4ED8\u51FA\u4E00\u70B9\u300D\u3002\u8FD9\u5468\u53D1\u73B0\u5176\u4E2D\u4E00\u7F50\u6C34\u4E5F\u6D41\u5411\u8FD1\u5904\u7684\u5730\u9762\u3002\u6211\u60F3\u52A0\u4E0A\u300C\u7ED9\u81EA\u5DF1\u7559\u4E00\u70B9\u7167\u6599\u300D\u3002",
    practice: "\u6311\u4E00\u5F20\u5B66\u8FC7\u7684\u724C\uFF0C\u4E0D\u770B\u65E7\u7B14\u8BB0\u5148\u8BB2\u4E09\u53E5\u8BDD\u3002\u518D\u6253\u5F00\u65E7\u8BB0\u5F55\uFF0C\u6807\u51FA\u8BA9\u4F60\u66F4\u65B0\u89C2\u70B9\u7684\u90A3\u4E2A\u7EC6\u8282\u3002",
    transfer: "\u4FDD\u7559\u539F\u8BDD\uFF0C\u5199\u4E0B\u4FC3\u6210\u53D8\u5316\u7684\u8BC1\u636E\u3002\u4E5F\u53EF\u4EE5\u9009\u62E9\u300C\u8FD8\u6CA1\u60F3\u6E05\u300D\uFF0C\u7559\u4E0B\u4E00\u4E2A\u4EE5\u540E\u518D\u770B\u7684\u95EE\u9898\u3002",
    spread: "week_review",
    checks: [
      check(
        "major-17",
        "\u5982\u679C\u628A\u8FD9\u5F20\u724C\u7559\u7ED9\u4E00\u5468\u540E\u7684\u81EA\u5DF1\uFF0C\u4F60\u60F3\u4FDD\u5B58\u4ECA\u5929\u7684\u54EA\u53E5\u539F\u8BDD\uFF1F",
        "\u60F3\u8C61\u4E0B\u5468\u5DF2\u7ECF\u77E5\u9053\u4E86\u7ED3\u679C\u3002\u90A3\u65F6\uFF0C\u4EC0\u4E48\u8BC1\u636E\u80FD\u63D0\u9192\u4F60\u4ECA\u5929\u5230\u5E95\u600E\u4E48\u60F3\uFF1F",
        "\u4E3A\u4EC0\u4E48\u8981\u4FDD\u7559\u4E0A\u4E00\u6B21\u7684\u539F\u8BDD\uFF1F",
        "\u80FD\u533A\u5206\u5F53\u65F6\u7684\u60F3\u6CD5\u548C\u4E8B\u540E\u8865\u4E0A\u7684\u89E3\u91CA\u3002",
        "\u4E3A\u4E86\u8BC1\u660E\u6BCF\u6B21\u8BFB\u724C\u90FD\u547D\u4E2D\u3002",
        "\u4E3A\u4E86\u4E0B\u6B21\u9010\u5B57\u80CC\u51FA\u540C\u4E00\u53E5\u8BDD\u3002",
        "\u4FDD\u7559\u539F\u8BDD\u5C31\u80FD\u770B\u89C1\u54EA\u4E9B\u5185\u5BB9\u6765\u81EA\u540E\u6765\u53D1\u751F\u7684\u4E8B\uFF0C\u5141\u8BB8\u81EA\u5DF1\u6539\u5224\u3002"
      ),
      check(
        "major-20",
        "\u518D\u770B\u4E00\u6B21\uFF0C\u4F60\u6CE8\u610F\u5230\u4E86\u54EA\u4E00\u5904\u65B0\u7EC6\u8282\uFF1F\u5982\u679C\u5B83\u4E0E\u4E0A\u6B21\u7684\u89E3\u91CA\u51B2\u7A81\u5462\uFF1F",
        "\u5148\u628A\u65B0\u7EBF\u7D22\u5355\u72EC\u5199\u4E0B\uFF0C\u518D\u6253\u5F00\u65E7\u672D\u8BB0\u3002\u627E\u51FA\u539F\u53E5\u4E2D\u9700\u8981\u4FEE\u6539\u7684\u5177\u4F53\u90E8\u5206\u3002",
        "\u56DE\u770B\u540E\u53D1\u73B0\u539F\u5148\u7684\u89E3\u91CA\u4E0D\u8D34\u5207\uFF0C\u4E0B\u4E00\u6B65\u600E\u4E48\u505A\uFF1F",
        "\u8BB0\u4E0B\u53CD\u4F8B\u548C\u4FEE\u8BA2\u7406\u7531\uFF0C\u518D\u60F3\u4E0B\u6B21\u89C2\u5BDF\u4EC0\u4E48\u3002",
        "\u5220\u6389\u4E0D\u7B26\u5408\u539F\u5148\u60F3\u6CD5\u7684\u7EC6\u8282\u3002",
        "\u628A\u539F\u53E5\u6269\u5927\u5230\u4EC0\u4E48\u7ED3\u679C\u90FD\u80FD\u5957\u8FDB\u53BB\u3002",
        "\u5199\u660E\u54EA\u91CC\u4E0D\u7B26\u5408\uFF0C\u624D\u80FD\u770B\u89C1\u7406\u89E3\u600E\u6837\u53D8\u5316\u3002\u6C38\u8FDC\u65E0\u6CD5\u88AB\u53CD\u9A73\u7684\u89E3\u91CA\u5F88\u96BE\u5E2E\u6211\u4EEC\u7EE7\u7EED\u5B66\u4E60\u3002"
      )
    ]
  }
];
function lessonFor(id) {
  return LESSONS.find((lesson) => lesson.id === id);
}

// src/study.ts
var NOTE_LIMIT = 480;
var REVISIONS = { keep: "\u4FDD\u7559\u539F\u60F3\u6CD5", revise: "\u6539\u4E86\u770B\u6CD5", open: "\u8FD8\u6CA1\u60F3\u6E05" };
function topicOf(topic) {
  const lesson = lessonFor(topic.key);
  const check2 = lesson?.checks[topic.step === 1 ? 1 : 0];
  const card = TAROT_DECK.find((c) => c.id === (check2?.card ?? topic.key));
  if (!card || topic.step !== void 0 && topic.step !== 0 && topic.step !== 1)
    throw new Error("\u627E\u4E0D\u5230\u8FD9\u9053\u9898");
  let question = lesson && check2 ? lesson.focus + "\u3002" + check2.opening : FIELDWORK[card.id].look;
  if (!lesson) {
    if (topic.mode === "resource") question = "\u628A\u8FD9\u5F20\u724C\u653E\u5728\u300C\u52A9\u529B\u300D\u4F4D\uFF0C\u753B\u9762\u7684\u54EA\u5904\u7EC6\u8282\u80FD\u5E2E\u6211\uFF1F";
    if (topic.mode === "obstacle") question = "\u628A\u8FD9\u5F20\u724C\u653E\u5728\u300C\u963B\u788D\u300D\u4F4D\uFF0C\u54EA\u79CD\u505A\u6CD5\u53EF\u80FD\u7528\u8FC7\u4E86\u5934\uFF1F";
    if (topic.mode === "reverse") question = "\u628A\u8FD9\u5F20\u724C\u5012\u8FC7\u6765\uFF0C\u54EA\u4E2A\u4E3B\u9898\u53EF\u80FD\u53D7\u963B\u3001\u8FC7\u5EA6\u6216\u8F6C\u5411\u5185\u5728\uFF1F";
  }
  if (topic.second !== void 0) {
    if (lesson || !validPair(card.id, topic.second)) throw new Error("\u8FD9\u4E24\u5F20\u724C\u65E0\u6CD5\u6BD4\u8F83\u3002");
    question = "\u548C" + titleOf(topic.second) + "\u8FDE\u8D77\u6765\u8BFB\u3002\u4E24\u5F20\u724C\u91CC\u7684\u4EBA\u6216\u7269\u4ECE\u4EC0\u4E48\u52A8\u4F5C\u53D8\u6210\u4E86\u4EC0\u4E48\u52A8\u4F5C\uFF1F";
  }
  return { card, question };
}
function validPair(id, second) {
  return typeof second === "string" && Object.hasOwn(FIELDWORK, id) && Object.hasOwn(FIELDWORK, second) && id !== second;
}
function hintOf(topic) {
  const { card } = topicOf(topic);
  const lesson = lessonFor(topic.key);
  if (lesson) return lesson.checks[topic.step ?? 0].hint;
  const symbol = CARD_MEANINGS[card.id].symbolism[0];
  const lead = "\u8BD5\u7740\u627E\u627E\u300C" + symbol + "\u300D\u3002";
  switch (topic.mode) {
    case "resource":
      return lead + "\u5982\u679C\u8FD9\u4E2A\u7EC6\u8282\u80FD\u5E2E\u4F60\u7701\u4E00\u70B9\u529B\uFF0C\u4F60\u4F1A\u600E\u6837\u501F\u7528\u5B83\uFF1F";
    case "obstacle":
      return lead + "\u628A\u5B83\u4EE3\u8868\u7684\u505A\u6CD5\u518D\u591A\u505A\u4E00\u70B9\uFF0C\u4EC0\u4E48\u65F6\u5019\u5F00\u59CB\u4E0D\u65B9\u4FBF\uFF1F";
    case "reverse":
      return lead + "\u5148\u8F6C\u6B63\u770B\u770B\uFF0C\u518D\u5012\u8FC7\u6765\u3002\u8BD5\u7740\u533A\u5206\u300C\u4E0D\u591F\u300D\u548C\u300C\u8FC7\u591A\u300D\u3002";
    default:
      return lead + "\u5148\u63CF\u8FF0\u5B83\u548C\u5468\u56F4\u4E8B\u7269\u7684\u4F4D\u7F6E\uFF0C\u518D\u8BF4\u4F60\u7531\u6B64\u60F3\u5230\u4E86\u4EC0\u4E48\u3002";
  }
}
function narrationText(topic, part) {
  const { card, question } = topicOf(topic);
  if (part === "question") return card.nameZh + "\u3002" + question;
  if (part === "hint") return hintOf(topic);
  const lesson = lessonFor(topic.key);
  if (part !== "example") throw new Error("\u6CA1\u6709\u8FD9\u6BB5\u8BFE\u7A0B");
  if (lesson) return lesson.idea + (topic.step ? "\u56DE\u60F3\u4E0A\u4E00\u5F20\u7684\u793A\u8303\u3002" : "") + lesson.example;
  const lens2 = FIELDWORK[card.id], meaning = CARD_MEANINGS[card.id];
  return meaning.imagery + (topic.mode === "resource" ? lens2.resource : topic.mode === "obstacle" ? lens2.obstacle : topic.mode === "reverse" ? meaning.reversed : meaning.upright);
}
function dueItems(s) {
  return Object.keys(s.records).filter((k) => s.records[k].due <= s.date).sort(
    (a, b) => Number(s.records[b].retry) - Number(s.records[a].retry) || s.records[a].due.localeCompare(s.records[b].due)
  );
}
function nextStudy(s) {
  const due = dueItems(s)[0];
  const upcoming = LESSONS.find((l) => s.records[l.id]?.passed !== 2);
  return due ?? upcoming?.id ?? TAROT_DECK.find((c) => !s.records[c.id])?.id ?? Object.keys(s.records).sort((a, b) => s.records[a].due.localeCompare(s.records[b].due))[0] ?? LESSONS[0].id;
}
function titleOf(key) {
  return lessonFor(key)?.title ?? TAROT_DECK.find((c) => c.id === key)?.nameZh ?? "";
}
function pendingNotes(info) {
  return info.notes.filter((n) => n.revisit && !n.revisit.result && n.revisit.due <= info.date);
}

// src/webui/coach.ts
var Reader = class {
  constructor(view) {
    this.view = view;
  }
  view;
  current;
  stop() {
    const current = this.current;
    this.current = void 0;
    current?.stop();
  }
  control(topic, part) {
    const shell = el("div", "dt-reader");
    const state = el("small");
    state.setAttribute("role", "status");
    const name = part === "hint" ? "\u542C\u63D0\u793A" : "\u672C\u673A\u6717\u8BFB";
    const play = button(name, "dt-link", "voice", () => {
      const same = this.current?.button === play;
      this.stop();
      if (same) return;
      const synth = window.speechSynthesis;
      const voices = synth?.getVoices() ?? [];
      const voice = voices.find((v) => v.localService && /^(zh[-_]CN|cmn)/i.test(v.lang)) ?? voices.find((v) => v.localService && /^zh/i.test(v.lang));
      let cancel = () => {
      };
      const reset = () => {
        label(play, name, "voice");
        state.textContent = "";
      };
      const handle = {
        button: play,
        stop: () => {
          cancel();
          reset();
        }
      };
      const done = (failed = false) => {
        if (this.current !== handle) return;
        this.current = void 0;
        reset();
        if (failed) state.textContent = "\u6682\u65E0\u53EF\u7528\u7684\u672C\u673A\u4E2D\u6587\u8BED\u97F3\uFF0C\u53EF\u76F4\u63A5\u9605\u8BFB\u6587\u5B57\u3002";
      };
      this.current = handle;
      label(play, "\u505C\u6B62\u6717\u8BFB", "stop");
      state.textContent = "";
      const fromDevice = async () => {
        let audio;
        try {
          audio = new AudioContext();
          const ctx = audio;
          cancel = () => {
            void ctx.close().catch(() => {
            });
          };
          void ctx.resume().catch(() => {
          });
          state.textContent = "\u6B63\u5728\u51C6\u5907\u672C\u673A\u8BED\u97F3\u2026";
          const base64 = await this.view.ctx.invoke("narrate", [{ topic, part }]);
          if (this.current !== handle) return;
          if (!base64) throw new Error("Missing audio");
          const binary = atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i);
          const buffer = await ctx.decodeAudioData(bytes.buffer);
          if (this.current !== handle) return;
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.onended = () => {
            void ctx.close().catch(() => {
            });
            done();
          };
          state.textContent = "";
          source.start();
          if (ctx.state === "suspended") {
            state.textContent = "\u8BF7\u518D\u70B9\u4E00\u6B21\u64AD\u653E";
            label(play, "\u64AD\u653E\u8BED\u97F3", "voice");
            const resume = (e) => {
              if (this.current !== handle) return;
              e.stopImmediatePropagation();
              state.textContent = "";
              label(play, "\u505C\u6B62\u6717\u8BFB", "stop");
              void ctx.resume().catch(() => {
                cancel();
                done(true);
              });
            };
            play.addEventListener("click", resume, { capture: true, once: true });
          }
        } catch {
          if (audio && audio.state !== "closed") void audio.close().catch(() => {
          });
          done(true);
        }
      };
      if (!voice || typeof SpeechSynthesisUtterance === "undefined") {
        void fromDevice();
        return;
      }
      if (synth.speaking || synth.pending) {
        done();
        state.textContent = "\u8BBE\u5907\u6B63\u5728\u6717\u8BFB\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002";
        return;
      }
      const utterance = new SpeechSynthesisUtterance(narrationText(topic, part));
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.91;
      cancel = () => synth.cancel();
      utterance.onend = () => done();
      utterance.onerror = () => {
        if (this.current === handle) void fromDevice();
      };
      try {
        synth.speak(utterance);
      } catch {
        void fromDevice();
      }
    });
    shell.append(play, state);
    window.speechSynthesis?.getVoices();
    return shell;
  }
};
function inviteCoach(v, topic, answer, received) {
  const { card, question } = topicOf(topic);
  const body = el("div", "dt-scroll dt-coach");
  const preview = el("div", "dt-letter");
  preview.append(
    el("small", "dt-kicker", "\u5373\u5C06\u53D1\u5230 Coo \u4E3B\u804A\u5929"),
    el("h4", null, card.nameZh),
    el("p", null, question)
  );
  const extra = el("p", "dt-quote");
  extra.hidden = true;
  preview.append(extra);
  const status = el("p", "dt-coach-status");
  status.setAttribute("role", "status");
  const row = el("div", "dt-study-row");
  const send = button("\u53D1\u9001\uFF0C\u8BF7 Coo \u8FFD\u95EE", "dt-main", "arrow", () => void submit());
  const back = button("\u8FD4\u56DE\u7EC3\u4E60", "dt-quiet", "back", () => v.modal.back());
  const choice = toggle("\u4EC5\u8FD9\u4E00\u6B21\u9644\u4E0A\u6211\u7684\u56DE\u7B54", false, () => {
    include = !include;
    choice.setAttribute("aria-checked", String(include));
    edit.hidden = extra.hidden = !include;
    reflect();
  });
  const edit = el("textarea");
  edit.maxLength = NOTE_LIMIT;
  edit.rows = 3;
  edit.value = answer.trim();
  edit.hidden = true;
  edit.placeholder = "\u53EA\u5199\u4F60\u5E0C\u671B\u8FD9\u6B21\u5206\u4EAB\u7684\u5185\u5BB9";
  edit.setAttribute("aria-label", "\u672C\u6B21\u5206\u4EAB\u7684\u56DE\u7B54");
  edit.oninput = reflect;
  function reflect() {
    extra.textContent = "\u6211\u7684\u56DE\u7B54  " + edit.value.trim();
    send.disabled = include && !edit.value.trim();
  }
  let include = false, live = true, stop, busy = false;
  const tips = el(
    "p",
    "dt-tips",
    "\u53EA\u53D1\u9001\u4E0A\u9762\u9884\u89C8\u7684\u5185\u5BB9\u3002Coo \u4F1A\u5728\u4E3B\u804A\u5929\u56DE\u5E94\uFF0C\u58F0\u97F3\u6CBF\u7528\u684C\u5BA0\u7684\u8BED\u97F3\u8BBE\u7F6E\u3002\u5DF2\u53D1\u9001\u7684\u5185\u5BB9\u53EF\u80FD\u4FDD\u7559\u5728\u804A\u5929\u4E2D\u3002"
  );
  body.append(preview, choice, edit, tips, status, row);
  row.append(send, back);
  async function submit() {
    if (busy || !live || send.disabled) return;
    busy = true;
    const request = {
      topic,
      confirmed: true,
      ...include ? { attach: true, answer: edit.value.trim() } : {}
    };
    choice.disabled = edit.disabled = send.disabled = true;
    status.textContent = "\u6B63\u5728\u9001\u51FA\u8FD9\u9053\u9898\u2026";
    try {
      const { round } = await v.ctx.invoke("coach", [request]);
      if (!live) return;
      status.textContent = "\u5DF2\u9080\u8BF7 Coo\u3002\u53EF\u4EE5\u56DE\u53BB\u5148\u8BFB\u56FE\uFF0C\u7A0D\u540E\u5728\u4E3B\u804A\u5929\u542C\u8FFD\u95EE\u3002";
      send.hidden = true;
      let pending = false, cycles = 0;
      const poll = async () => {
        if (!live || pending || v.ctx.signal.aborted) return;
        pending = true;
        try {
          const reply = await v.ctx.invoke("coached", [round]);
          if (!live) return;
          if (reply.line) {
            stop?.();
            received(reply.line);
            status.replaceChildren(
              icon("voice"),
              el("strong", null, "Coo \u7684\u8FFD\u95EE"),
              el("span", null, reply.line)
            );
            return;
          }
          if (reply.state === "ended" || ++cycles >= 100) {
            stop?.();
            status.textContent = "\u6682\u65F6\u6CA1\u6709\u6536\u5230\u8FFD\u95EE\u3002\u53EF\u4EE5\u5728\u4E3B\u804A\u5929\u67E5\u770B\uFF0C\u6216\u56DE\u5230\u672C\u9875\u5148\u770B\u793A\u8303\u3002";
          }
        } catch {
          stop?.();
          status.textContent = "\u6587\u5B57\u540C\u6B65\u4E2D\u65AD\uFF0C\u8BF7\u67E5\u770B\u4E3B\u804A\u5929\u3002";
        } finally {
          pending = false;
        }
      };
      stop = v.ctx.every(() => void poll(), 1e3);
      void poll();
    } catch {
      busy = false;
      status.textContent = "\u6682\u65F6\u65E0\u6CD5\u53D1\u51FA\u3002\u82E5\u4E0A\u4E00\u8F6E\u8FD8\u5728\u7B49\u5F85\uFF0C\u8BF7\u8FC7\u4E00\u4F1A\u513F\u518D\u8BD5\u3002";
      choice.disabled = edit.disabled = send.disabled = false;
    }
  }
  v.modal.show("\u8BF7 Coo \u966A\u7EC3", body, "normal", () => {
    live = false;
    stop?.();
  });
}

// src/webui/academy.ts
var ord = (n) => String(n).padStart(2, "0");
function line2(...items) {
  const row = el("div", "dt-study-row");
  row.append(...items);
  return row;
}
function badge(text) {
  return el("small", "dt-kicker", text);
}
function title(text) {
  return el("h3", "dt-study-title", text);
}
function paragraph(text) {
  return el("p", null, text);
}
function actions(choices, selected, apply) {
  const row = el("div", "dt-study-tabs");
  for (const key of Object.keys(choices)) {
    const b = button(choices[key], "", void 0, () => apply(key));
    b.setAttribute("aria-pressed", String(key === selected));
    row.append(b);
  }
  return row;
}
function enlarge(v, id, rotated, initial = 100) {
  const wrap = el("div", "dt-scroll dt-loupe");
  const strip = el("div", "dt-enlarged");
  const faceNode = el("img");
  faceNode.alt = titleOf(id);
  faceNode.draggable = false;
  const zoom = el("input");
  zoom.type = "range";
  zoom.min = "100";
  zoom.max = "320";
  zoom.step = "10";
  zoom.value = String(initial);
  zoom.setAttribute("aria-label", "\u753B\u9762\u653E\u5927\u6BD4\u4F8B");
  const amount = el("span", null, "100%");
  let edition = v.look.cardFace, live = true, revision = 0;
  const sync = () => {
    resize();
    amount.textContent = zoom.value + "%";
    faceNode.style.transform = rotated ? "rotate(180deg)" : "";
  };
  zoom.oninput = sync;
  const turn = button("\u8F6C\u52A8\u724C\u9762", "dt-quiet", "turn", () => {
    rotated = !rotated;
    sync();
  });
  const switcher = button("", "dt-quiet", "stack", () => {
    edition = edition === "pamela-a" ? "roses-lilies" : "pamela-a";
    void load();
  });
  const part = el("div", "dt-zoom-inner");
  async function load() {
    const stamp = ++revision;
    label(switcher, edition === "pamela-a" ? "\u6362\u770B 1909 \u7248" : "\u6362\u770B 1910 \u7248", "stack");
    try {
      const src = await v.ctx.cardImage(id, edition);
      if (live && stamp === revision) {
        faceNode.onload = () => {
          if (!live || stamp !== revision) return;
          strip.scrollTop = (strip.scrollHeight - strip.clientHeight) / 2;
          strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2;
        };
        faceNode.src = src;
      }
    } catch {
      faceNode.alt = "\u724C\u56FE\u6682\u4E0D\u53EF\u7528";
    }
  }
  const resize = () => {
    const base = Math.max(108, Math.min(strip.clientWidth - 8, (strip.clientHeight - 8) * 0.56));
    part.style.width = Math.floor(base * Number(zoom.value) / 100) + "px";
  };
  part.append(faceNode);
  strip.append(part);
  wrap.append(strip, line2(zoom, amount, turn, switcher));
  const watcher = new ResizeObserver(resize);
  v.modal.show(titleOf(id) + " \xB7 \u770B\u7EC6\u8282", wrap, "wide", () => {
    live = false;
    watcher.disconnect();
  });
  watcher.observe(strip);
  sync();
  void load();
}
function academy(v, startKey, pairKey) {
  const root = el("div", "dt-academy");
  const content = el("div", "dt-scroll dt-study-body");
  const error = el("div", "dt-study-error");
  error.hidden = true;
  error.setAttribute("role", "alert");
  const header = el("div", "dt-school-head");
  const viewer = el("div", "dt-school-page");
  const reader = new Reader(v);
  let replayStep;
  let live = true, tab = startKey ? "cards" : "path", busy = false, info, opened = "", mode = "observe", filter = "all", needle = "", position = 0;
  const drafts = /* @__PURE__ */ new Map();
  const replies = /* @__PURE__ */ new Map();
  const savedScroll = { path: 0, cards: 0, notes: 0, review: 0 };
  const stop = () => {
    reader.stop();
  };
  root.addEventListener("tarot-pause", stop);
  v.ctx.signal.addEventListener("abort", stop, { once: true });
  content.append(viewer);
  root.append(header, error, content);
  viewer.append(paragraph("\u6B63\u5728\u6253\u5F00\u5B66\u4E60\u8BB0\u5F55\u2026"));
  v.modal.show("\u5B66\u5854\u7F57", root, "academy", () => {
    live = false;
    stop();
    v.ctx.signal.removeEventListener("abort", stop);
  });
  const alive = () => live && !v.ctx.signal.aborted;
  function failed(first = false) {
    error.hidden = false;
    error.replaceChildren(
      el(
        "span",
        null,
        first ? "\u6682\u65F6\u8BFB\u4E0D\u5230\u5B66\u4E60\u8BB0\u5F55\u3002\u5DF2\u4FDD\u7559\u539F\u6587\u4EF6\u3002" : "\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\u3002\u53E6\u4E00\u7A97\u53E3\u53EF\u80FD\u5DF2\u66F4\u65B0\u8BB0\u5F55\uFF0C\u91CD\u65B0\u8F7D\u5165\u540E\u53EF\u518D\u8BD5\u3002"
      ),
      button("\u91CD\u65B0\u8F7D\u5165", "dt-quiet", "turn", () => void load())
    );
  }
  async function load() {
    if (busy) return;
    try {
      busy = true;
      const current = await v.ctx.invoke("study");
      if (!alive()) return;
      info = current;
      error.hidden = true;
      const key = opened || startKey;
      startKey = void 0;
      if (key && pairKey) compare(key, pairKey);
      else if (key) work(key, mode, replayStep);
      else home(tab);
    } catch {
      if (alive()) failed(true);
    } finally {
      busy = false;
    }
  }
  async function save(action) {
    if (!alive() || busy) return false;
    busy = true;
    error.hidden = true;
    root.setAttribute("aria-busy", "true");
    try {
      const current = await v.ctx.invoke("study", [{ revision: info.revision, action }]);
      if (!alive()) return false;
      info = current;
      return true;
    } catch {
      if (alive()) failed();
      return false;
    } finally {
      busy = false;
      root.removeAttribute("aria-busy");
    }
  }
  function display(...parts) {
    stop();
    viewer.replaceChildren(...parts);
    content.scrollTop = 0;
    content.tabIndex = -1;
    if (root.isConnected) content.focus({ preventScroll: true });
    if (!v.reduced())
      viewer.animate?.(
        [
          { opacity: 0.4, transform: "translateY(5px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 210, easing: "ease-out" }
      );
  }
  function picture(id, alt = "") {
    const img = face(id);
    img.alt = alt;
    void v.image(img);
    return img;
  }
  function status(key) {
    const r = info.records[key];
    if (!r) return "";
    if (r.retry) return "\u518D\u8BD5\u4E00\u6B21";
    if (r.passed === 1) return "\u7EE7\u7EED\u7B2C 2 \u9898";
    if (r.due <= info.date) return "\u5230\u671F\u590D\u4E60";
    return r.due.slice(5).replace("-", " / ") + " \u590D\u4E60";
  }
  function home(page) {
    opened = "";
    replayStep = void 0;
    pairKey = void 0;
    stop();
    const due = [...dueItems(info), ...pendingNotes(info)];
    tab = page;
    header.replaceChildren(
      actions(
        {
          path: "\u8BFE\u7A0B",
          cards: "\u7EC3\u724C",
          review: "\u590D\u4E60" + (due.length ? " \xB7 " + due.length : ""),
          notes: "\u672D\u8BB0" + (info.notes.length ? " \xB7 " + info.notes.length : "")
        },
        tab,
        home
      )
    );
    if (page === "path") path();
    else if (page === "cards") cards();
    else if (page === "notes") notes();
    else reviews();
    if (!info.local) viewer.prepend(el("p", "dt-study-preview", "\u72EC\u7ACB\u4F53\u9A8C\u4E2D\uFF0C\u5B66\u4E60\u8BB0\u5F55\u4EC5\u5728\u672C\u6B21\u7A97\u53E3\u6709\u6548\u3002"));
    content.scrollTop = savedScroll[tab];
  }
  function path() {
    const key = nextStudy(info), lesson = lessonFor(key), r = info.records[key];
    const step = r?.next ?? 0;
    const hero = el("div", "dt-school-hero"), text = el("div"), art = el("div", "dt-school-fan");
    const complete = LESSONS.filter((l) => info.records[l.id]?.passed === 2).length;
    const titleText = lesson?.title ?? titleOf(key);
    const artId = lesson?.checks[step].card ?? key;
    const side = ["major-17", "major-09", "major-19", "major-02"].filter((id) => id !== artId);
    art.append(picture(side[0]), picture(side[1]), picture(artId));
    const tip = lesson?.focus ?? FIELDWORK[key].look;
    const primary = r?.retry ? "\u518D\u7EC3\u4E00\u6B21" : r?.passed === 1 ? "\u7EE7\u7EED\u7B2C 2 \u9898" : r?.passed === 2 ? "\u590D\u4E60\u8FD9\u4E00\u9898" : complete ? "\u7EE7\u7EED\u5B66\u4E60" : "\u5F00\u59CB\u7B2C\u4E00\u8BFE";
    text.append(
      badge("\u97E6\u7279\u8BFB\u56FE\u8BFE    /    \u5B8C\u6210 " + complete + " / " + LESSONS.length + " \u8BFE"),
      title(titleText),
      paragraph(tip + (lesson ? "\u3002\u5148\u8BF4\u8BF4\u4F60\u770B\u89C1\u4E86\u4EC0\u4E48\uFF0C\u518D\u6362\u4E00\u5F20\u724C\u8BD5\u3002" : "")),
      line2(
        button(primary, "dt-main", "arrow", () => work(key)),
        button("\u5B66\u4E60\u65B9\u6CD5", "dt-link", "info", about)
      )
    );
    hero.append(text, art);
    const route = el("div", "dt-chapters");
    for (const [index, name] of CHAPTERS.entries()) {
      const group = el("section", "dt-chapter");
      const h = el("h4");
      h.append(badge(["I", "II", "III", "IV"][index]), el("strong", null, name));
      group.append(h);
      for (const l of LESSONS.filter((l2) => l2.chapter === index)) {
        const record = info.records[l.id];
        const b = button(l.title, "dt-class", void 0, () => work(l.id));
        b.dataset.lesson = l.id;
        b.prepend(el("small", null, ord(LESSONS.indexOf(l) + 1)));
        const note = el("small", null, status(l.id));
        b.append(note, icon(record?.passed === 2 && !record.retry ? "check" : "right"));
        if (record?.passed === 2) b.dataset.done = "true";
        if (key === l.id) b.dataset.current = "true";
        group.append(b);
      }
      route.append(group);
    }
    display(hero, route);
  }
  function about() {
    const body = el("div", "dt-scroll");
    for (const [head, txt] of [
      [
        "\u5148\u8BF4\uFF0C\u518D\u5BF9\u7167",
        "\u5148\u7528\u81EA\u5DF1\u7684\u8BDD\u8BF4\u4E00\u904D\uFF0C\u60F3\u770B\u4F8B\u5B50\u65F6\u518D\u70B9\u793A\u8303\u3002\u6BCF\u8BFE\u8981\u5728\u4E24\u5E45\u4E0D\u540C\u7684\u56FE\u4E0A\u7B54\u5BF9\u89C2\u5BDF\u9898\u3002\u672D\u8BB0\u4E0E\u4E2A\u4EBA\u611F\u53D7\u4E0D\u8BA1\u5206\u3002"
      ],
      [
        "\u8BFE\u7A0B\u4E4B\u5916",
        "\u7EC3\u724C\u53EF\u81EA\u7531\u6311\u9009 78 \u5F20\u724C\u3002\u653E\u5927\u539F\u56FE\uFF0C\u8BD5\u8BD5\u540C\u4E00\u5F20\u5728\u52A9\u529B\u3001\u963B\u788D\u548C\u9006\u4F4D\u65F6\u7684\u53D8\u5316\u3002\u53EA\u5B66\u5927\u724C\u65F6\u4E5F\u80FD\u67E5\u9605\u5B8C\u6574\u56FE\u9274\u3002"
      ],
      [
        "\u8DE8\u5929\u590D\u4E60",
        "\u7B54\u9519\u6216\u81EA\u8BC4\u60F3\u518D\u7EC3\u7684\u5185\u5BB9\u6392\u5728\u524D\u9762\u3002\u590D\u4E60\u95F4\u9694\u4F9D\u6B21\u4E3A 1\u30013\u30017\u300114\u300130 \u5929\uFF0C\u6CBF\u7528 Coo \u65F6\u533A\u548C\u6362\u65E5\u65F6\u95F4\u3002\u540C\u4E00\u5929\u63D0\u524D\u7EC3\u4E60\u4E0D\u4F1A\u52A0\u901F\u3002"
      ],
      [
        "\u8D44\u6599\u4E0E\u8FB9\u754C",
        "\u753B\u9762\u4EE5 Pamela Colman Smith \u7684\u724C\u56FE\u4E3A\u51C6\uFF0C\u53C2\u8003 A. E. Waite \u7684\u300A\u5854\u7F57\u56FE\u89E3\u300B\u3002\u82B1\u8272\u8054\u60F3\u3001\u9006\u4F4D\u8BFB\u6CD5\u548C\u540C\u724C\u6362\u4F4D\u662F\u672C\u8BFE\u4F7F\u7528\u7684\u7EC3\u4E60\u65B9\u5F0F\u3002\u89E3\u8BFB\u4FDD\u7559\u591A\u79CD\u53EF\u80FD\uFF0C\u4EC5\u7528\u4E8E\u81EA\u6211\u89C2\u5BDF\u3002"
      ],
      [
        "\u8C01\u80FD\u770B\u89C1",
        "\u5B66\u4E60\u8FDB\u5EA6\u4E0E\u672D\u8BB0\u72EC\u7ACB\u4FDD\u5B58\u3002\u8BF7 Coo \u966A\u7EC3\u4F1A\u5148\u9884\u89C8\uFF0C\u53EA\u6709\u5F53\u6B21\u4E3B\u52A8\u9644\u4E0A\u7684\u6587\u5B57\u4F1A\u968F\u9898\u76EE\u53D1\u7ED9 Coo\u3002\u9898\u76EE\u3001\u63D0\u793A\u548C\u793A\u8303\u90FD\u53EF\u7528\u672C\u673A\u4E2D\u6587\u97F3\u8272\u6717\u8BFB\u3002"
      ]
    ])
      body.append(el("h4", null, head), paragraph(txt));
    v.modal.show("\u600E\u6837\u5B66\u8FD9\u5957\u8BFE", body);
  }
  function cards() {
    const head = el("div", "dt-school-tools");
    const total = Object.keys(info.records).filter((k) => Object.hasOwn(FIELDWORK, k)).length;
    const intro = el("div");
    intro.append(badge("\u9010\u5F20\u7CBE\u8BFB    /    \u5DF2\u7EC3 " + total + " \xB7 78 \u5F20"), title("\u6311\u4E00\u5F20\uFF0C\u5148\u770B\u753B\u9762"));
    const today = v.desk.today?.cards[0].cardId;
    const buttons = line2();
    if (today) buttons.append(button("\u7EC3\u4ECA\u65E5\u724C", "dt-quiet", "moon", () => work(today)));
    const random2 = button("\u968F\u673A\u7EC3\u4E00\u5F20", "dt-main", "shuffle", () => {
      const list = matches();
      const unseen = list.filter((c) => !info.records[c.id]);
      const pool = unseen.length ? unseen : list;
      if (pool.length) work(pool[Math.floor(Math.random() * pool.length)].id);
    });
    buttons.append(
      button("\u4E24\u724C\u8FDE\u8BFB", "dt-quiet", "stack", () => compare()),
      random2
    );
    head.append(intro, buttons);
    const search = el("input");
    search.type = "search";
    search.placeholder = "\u6309\u724C\u540D\u6216\u753B\u9762\u7EC6\u8282\u67E5\u627E\uFF0C\u5982\u300C\u5C0F\u767D\u72D7\u300D";
    search.setAttribute("aria-label", "\u67E5\u627E\u7EC3\u4E60\u724C");
    search.value = needle;
    const tray = el("div", "dt-school-deck");
    const tabs = el("div");
    const pagination = el("div", "dt-page-numbers");
    function matches() {
      const match = needle.toLowerCase().trim().replaceAll("\u5C0F\u767D\u72D7", "\u767D\u72D7");
      return TAROT_DECK.filter(
        (c) => (filter === "all" || (c.suit ?? "major") === filter) && (!match || [
          c.nameZh,
          c.nameEn,
          CARD_MEANINGS[c.id].imagery,
          ...CARD_MEANINGS[c.id].symbolism,
          ...c.uprightKeywords,
          ...c.reversedKeywords
        ].join(" ").toLowerCase().includes(match))
      );
    }
    function paint() {
      tabs.replaceChildren(
        actions(
          { all: "\u5168\u90E8", major: "\u5927\u724C", wands: "\u6743\u6756", cups: "\u5723\u676F", swords: "\u5B9D\u5251", pentacles: "\u661F\u5E01" },
          filter,
          (t) => {
            filter = t;
            position = 0;
            paint();
          }
        )
      );
      const results = matches();
      random2.disabled = !results.length;
      tray.replaceChildren();
      pagination.replaceChildren();
      if (!results.length) {
        tray.append(paragraph("\u6CA1\u627E\u5230\u8FD9\u5F20\u724C\u3002\u8BD5\u8BD5\u724C\u540D\u6216\u753B\u9762\u91CC\u7684\u7269\u4EF6\u3002"));
        return;
      }
      for (const c of results.slice(position * 12, position * 12 + 12)) {
        const b = button(c.nameZh, "dt-practice-item", void 0, () => work(c.id));
        b.prepend(picture(c.id));
        const rec = info.records[c.id];
        if (rec) b.append(el("small", null, rec.due <= info.date ? "\u5F85\u590D\u4E60" : "\u5DF2\u7EC3\u8FC7"));
        tray.append(b);
      }
      if (results.length > 12) {
        for (let p = 0; p < Math.ceil(results.length / 12); p++) {
          const b = button(String(p + 1), "", void 0, () => {
            position = p;
            paint();
            content.scrollTop = 0;
          });
          b.setAttribute("aria-pressed", String(p === position));
          pagination.append(b);
        }
      }
    }
    search.oninput = () => {
      needle = search.value;
      position = 0;
      paint();
    };
    paint();
    display(head, search, tabs, tray, pagination);
  }
  function reviews() {
    const due = dueItems(info), all = Object.keys(info.records), memo = pendingNotes(info), total = due.length + memo.length;
    const future = all.filter((k) => info.records[k].due > info.date).sort((a, b) => info.records[a].due.localeCompare(info.records[b].due));
    const banner = el("div", "dt-study-intro");
    banner.append(
      badge("\u95F4\u9694\u590D\u4E60    /    " + info.date.replaceAll("-", " \xB7 ")),
      title(total ? "\u4ECA\u5929\u6709 " + total + " \u9879\u53EF\u4EE5\u7EC3" : "\u4ECA\u5929\u7684\u590D\u4E60\u5DF2\u6E05\u7A7A"),
      paragraph("\u5148\u72EC\u7ACB\u56DE\u60F3\uFF0C\u518D\u6253\u5F00\u65E7\u672D\u8BB0\u3002\u9700\u8981\u91CD\u8BD5\u7684\u9898\u4F1A\u6392\u5728\u524D\u9762\u3002")
    );
    const list = el("div", "dt-review-list");
    if (memo.length) {
      list.append(el("h4", null, "\u4E03\u65E5\u56DE\u770B"));
      for (const n of memo)
        list.append(
          button(
            n.date + "  \xB7  " + titleOf(n.key) + "  \xB7  \u91CD\u8BFB\u5F53\u65F6\u7684\u60F3\u6CD5",
            "dt-review-item",
            "note",
            () => revisit(n)
          )
        );
    }
    if (!all.length && !memo.length)
      banner.replaceChildren(
        title("\u8FD8\u6CA1\u6709\u5F85\u590D\u4E60\u7684\u5185\u5BB9"),
        paragraph("\u5B8C\u6210\u4E00\u8282\u8BFE\uFF0C\u6216\u5728\u7EC3\u724C\u91CC\u505A\u4E00\u6B21\u81EA\u8BC4\uFF0C\u660E\u5929\u5C31\u80FD\u56DE\u6765\u590D\u4E60\u3002"),
        button("\u4ECE\u7B2C\u4E00\u8BFE\u5F00\u59CB", "dt-main", "arrow", () => work(LESSONS[0].id))
      );
    for (const group of [due, future]) {
      if (group.length) list.append(el("h4", null, group === due ? "\u73B0\u5728\u53EF\u4EE5\u7EC3" : "\u63A5\u4E0B\u6765"));
      for (const k of group) {
        const r = info.records[k];
        const b = button(titleOf(k), "dt-review-item", void 0, () => work(k));
        b.prepend(icon(lessonFor(k) ? "learn" : "stack"));
        b.append(el("small", null, status(k)), icon("right"));
        if (r.retry) b.dataset.retry = "true";
        list.append(b);
      }
    }
    display(banner, list);
  }
  function remove(n) {
    const panel = el("div", "dt-scroll");
    const removeButton = button("\u5220\u9664\u8FD9\u6761\u672D\u8BB0", "dt-main", "check", async () => {
      if (await save({ kind: "remove", id: n.id })) {
        if (panel.isConnected) v.modal.back();
        home("notes");
      }
    });
    panel.append(
      paragraph("\u53EA\u5220\u9664\u8FD9\u6B21\u4FDD\u5B58\u7684\u5185\u5BB9\u3002\u5176\u4ED6\u65E5\u671F\u7684\u672D\u8BB0\u548C\u5B66\u4E60\u8FDB\u5EA6\u4E0D\u53D8\u3002"),
      line2(
        button("\u4FDD\u7559", "dt-quiet", "back", () => v.modal.back()),
        removeButton
      )
    );
    v.modal.show("\u786E\u5B9A\u5220\u9664\u8FD9\u6761\u672D\u8BB0\uFF1F", panel);
  }
  function noteBlock(n, withActions = false) {
    const block = el("article", "dt-noteblock");
    const role = { resource: "\u52A9\u529B\u4F4D", obstacle: "\u963B\u788D\u4F4D", reverse: "\u9006\u4F4D", observe: "" }[n.mode ?? "observe"];
    const pictureId = lessonFor(n.key)?.checks[n.step ?? 0].card;
    const caption = [
      titleOf(n.key),
      n.second ? "\u63A5 " + titleOf(n.second) : pictureId ? titleOf(pictureId) : role
    ].filter(Boolean).join(" \xB7 ");
    block.append(badge(n.date.replaceAll("-", " \xB7 ") + "    /    " + caption), el("p", null, n.text));
    const r = n.revisit;
    if (r?.result)
      block.append(
        badge(r.result.date + "    /    " + REVISIONS[r.result.view]),
        el("p", null, r.result.text)
      );
    else if (r) block.append(badge((r.due <= info.date ? "\u5DF2\u5230\u56DE\u770B\u65E5  " : "\u56DE\u770B\u65E5  ") + r.due));
    if (withActions) {
      const row = line2(
        button(
          "\u91CD\u8BFB\u4E00\u6B21",
          "dt-link",
          "turn",
          () => n.second ? compare(n.key, n.second) : work(n.key, n.mode, lessonFor(n.key) ? n.step ?? 0 : void 0)
        )
      );
      const plan = button(r ? "\u53D6\u6D88\u56DE\u770B" : "\u4E03\u5929\u540E\u56DE\u770B", "dt-link", "calendar", async () => {
        if (await save({ kind: "plan", id: n.id, on: !r })) {
          savedScroll[tab] = content.scrollTop;
          home(tab);
        }
      });
      if (r && !r.result) row.append(button("\u5199\u4E0B\u53D8\u5316", "dt-link", "write", () => revisit(n)));
      if (!r?.result) row.append(plan);
      row.append(button("\u5220\u9664", "dt-link", void 0, () => remove(n)));
      block.append(row);
    }
    return block;
  }
  function revisit(n) {
    if (!n.revisit || n.revisit.result) return;
    const form = el("div", "dt-scroll dt-revisit");
    const id = lessonFor(n.key)?.checks[n.step ?? 0].card ?? n.key;
    const art = picture(id, titleOf(id));
    art.classList.add("dt-review-art");
    if (n.mode === "reverse" || n.key === "reversal") art.dataset.orientation = "reversed";
    const before = el("details");
    before.append(el("summary", null, "\u5C55\u5F00 " + n.date + " \u7684\u539F\u8BDD"), noteBlock(n));
    const choice = el("div");
    let status2 = "open";
    const render = () => choice.replaceChildren(
      actions(REVISIONS, status2, (value) => {
        status2 = value;
        render();
      })
    );
    render();
    const now = el("textarea");
    now.rows = 4;
    now.maxLength = NOTE_LIMIT;
    now.placeholder = "\u540E\u6765\u5B9E\u9645\u53D1\u751F\u4E86\u2026\u2026 \u8FD9\u8BA9\u6211\u91CD\u65B0\u770B\u89C1\u2026\u2026";
    now.setAttribute("aria-label", "\u6211\u73B0\u5728\u7684\u7406\u89E3");
    const commit = button("\u4FDD\u5B58\u8FD9\u6B21\u56DE\u770B", "dt-main", "check", async () => {
      if (await save({ kind: "revisit", id: n.id, view: status2, text: now.value })) {
        if (form.isConnected) v.modal.back();
        home("notes");
      }
    });
    now.oninput = () => {
      commit.disabled = !now.value.trim();
    };
    commit.disabled = true;
    const spread2 = line2(art);
    if (n.second) {
      const other = picture(n.second, titleOf(n.second));
      other.classList.add("dt-review-art");
      spread2.append(other);
    }
    form.append(
      spread2,
      paragraph("\u5148\u72EC\u7ACB\u8BFB\u4E00\u6B21\uFF0C\u518D\u5BF9\u7167\u65E7\u672D\u8BB0\u3002\u54EA\u4EF6\u771F\u5B9E\u53D1\u751F\u7684\u4E8B\u8BA9\u4F60\u4FDD\u7559\u6216\u4FEE\u8BA2\u4E86\u60F3\u6CD5\uFF1F"),
      before,
      choice,
      now,
      line2(commit)
    );
    v.modal.show("\u4E03\u65E5\u56DE\u770B \xB7 " + titleOf(id), form);
  }
  function notes() {
    const intro = el("div", "dt-study-intro");
    intro.append(
      badge("\u6211\u7684\u672D\u8BB0    /    " + (info.local ? "\u4EC5\u5B58\u672C\u673A" : "\u4EC5\u672C\u6B21\u4F53\u9A8C")),
      title("\u4E0A\u6B21\uFF0C\u6211\u770B\u89C1\u4E86\u4EC0\u4E48\uFF1F"),
      paragraph("\u7559\u4E00\u4EFD\u539F\u8BDD\uFF0C\u4E03\u5929\u540E\u518D\u770B\u3002\u5230\u671F\u7684\u672D\u8BB0\u4F1A\u51FA\u73B0\u5728\u590D\u4E60\u9875\uFF0C\u4E0D\u4F1A\u4E3B\u52A8\u6253\u6270\u4F60\u3002")
    );
    const list = el("div", "dt-study-notes");
    const search = el("input");
    search.type = "search";
    search.setAttribute("aria-label", "\u641C\u7D22\u5B66\u4E60\u672D\u8BB0");
    search.placeholder = "\u641C\u7D22\u672D\u8BB0\u3001\u65E5\u671F\u6216\u724C\u540D";
    let limit = 20;
    function refresh() {
      const results = info.notes.filter(
        (n) => (titleOf(n.key) + n.date + n.text + (n.revisit?.result?.text ?? "")).toLowerCase().includes(search.value.trim().toLowerCase())
      );
      list.replaceChildren(...results.slice(0, limit).map((n) => noteBlock(n, true)));
      if (!results.length)
        list.append(
          paragraph(info.notes.length ? "\u6682\u65E0\u5339\u914D\u7684\u672D\u8BB0\u3002" : "\u5B66\u4E00\u8BFE\u6216\u6311\u4E00\u5F20\u724C\uFF0C\u5199\u4E0B\u7B2C\u4E00\u53E5\u5C5E\u4E8E\u4F60\u7684\u89E3\u91CA\u3002")
        );
      if (results.length > limit)
        list.append(
          button("\u518D\u770B 20 \u6761", "dt-quiet", "chevron", () => {
            limit += 20;
            refresh();
          })
        );
    }
    search.oninput = () => {
      limit = 20;
      refresh();
    };
    refresh();
    const data = line2(button("\u7BA1\u7406\u5B66\u4E60\u8BB0\u5F55", "dt-link", "settings", manage));
    display(intro, search, list, data);
  }
  function manage() {
    const form = el("div", "dt-scroll");
    const copy = button("\u590D\u5236\u672D\u8BB0\u4E0E\u590D\u4E60\u8FDB\u5EA6", "dt-quiet", "copy", async () => {
      const doc = JSON.stringify(
        {
          date: info.date,
          notes: info.notes.map((n) => ({ ...n, title: titleOf(n.key) })),
          records: info.records
        },
        null,
        2
      );
      try {
        await navigator.clipboard.writeText(doc);
        msg.textContent = "\u5DF2\u590D\u5236\uFF0C\u8BF7\u59A5\u5584\u4FDD\u5B58\u3002";
      } catch {
        const f = el("textarea");
        f.rows = 5;
        f.readOnly = true;
        f.value = doc;
        msg.replaceChildren(f);
        f.focus();
        f.select();
      }
    });
    const msg = paragraph("");
    const field = el("input");
    field.placeholder = "\u5220\u9664\u5168\u90E8\u5B66\u4E60\u8BB0\u5F55";
    field.setAttribute("aria-label", "\u8F93\u5165\u5220\u9664\u5168\u90E8\u5B66\u4E60\u8BB0\u5F55\u786E\u8BA4");
    const erase = button("\u6E05\u7A7A\u5B66\u4E60\u8BB0\u5F55", "dt-quiet", void 0, async () => {
      if (field.value !== "\u5220\u9664\u5168\u90E8\u5B66\u4E60\u8BB0\u5F55") return;
      if (await save({ kind: "clear", confirm: field.value })) {
        drafts.clear();
        replies.clear();
        if (form.isConnected) v.modal.back();
        home("path");
      }
    });
    field.oninput = () => {
      erase.disabled = field.value !== "\u5220\u9664\u5168\u90E8\u5B66\u4E60\u8BB0\u5F55";
    };
    erase.disabled = true;
    form.append(
      paragraph("\u590D\u5236\u7684\u5185\u5BB9\u5305\u542B\u4E2A\u4EBA\u672D\u8BB0\u3002\u8BF7\u53EA\u7C98\u8D34\u5230\u4F60\u4FE1\u4EFB\u7684\u5730\u65B9\u3002"),
      copy,
      msg,
      el("h4", null, "\u91CD\u7F6E\u5B66\u4E60"),
      paragraph(
        "\u8F93\u5165\u300C\u5220\u9664\u5168\u90E8\u5B66\u4E60\u8BB0\u5F55\u300D\u540E\u53EF\u6E05\u7A7A\u672C\u673A\u8BFE\u7A0B\u8FDB\u5EA6\u3001\u590D\u4E60\u4E0E\u5B66\u4E60\u672D\u8BB0\uFF0C\u65E0\u6CD5\u64A4\u9500\u3002\u4F60\u7684\u6B63\u5F0F\u62BD\u724C\u3001\u6BCF\u65E5\u968F\u8BB0\u548C\u4E3B\u804A\u5929\u5747\u4F1A\u4FDD\u7559\u3002"
      ),
      field,
      line2(erase)
    );
    v.modal.show("\u7BA1\u7406\u5B66\u4E60\u8BB0\u5F55", form);
  }
  function compare(a = "pentacles-07", b = "pentacles-08") {
    if (!opened) savedScroll[tab] = content.scrollTop;
    opened = a;
    pairKey = b;
    const topic = { key: a, second: b };
    const k = a + ">" + b;
    const switchSides = () => compare(b, a);
    header.replaceChildren(
      button("\u7EC3\u724C", "dt-link", "back", () => home("cards")),
      badge("\u4E24\u724C\u8FDE\u8BFB    /    \u6B63\u4F4D\u539F\u56FE"),
      button("\u4EA4\u6362\u987A\u5E8F", "dt-link", "shuffle", switchSides)
    );
    const table = el("div", "dt-lesson dt-compare");
    const tray = el("div", "dt-card-stage dt-double");
    const pick = (slot) => {
      const wrap = el("div", "dt-scroll");
      const box = el("input");
      box.type = "search";
      box.placeholder = "\u8F93\u5165\u724C\u540D";
      box.setAttribute("aria-label", "\u9009\u62E9\u724C\u540D");
      const list = el("div", "dt-picknames");
      const paint = () => {
        list.replaceChildren();
        for (const c of TAROT_DECK) {
          if (c.id === (slot ? a : b) || !(c.nameZh + c.nameEn).toLowerCase().includes(box.value.trim().toLowerCase()))
            continue;
          const tile = button(c.nameZh, "", void 0, () => {
            v.modal.back();
            if (slot) compare(a, c.id);
            else compare(c.id, b);
          });
          tile.setAttribute("aria-pressed", String(c.id === (slot ? b : a)));
          list.append(tile);
        }
        if (!list.children.length) list.append(paragraph("\u6362\u4E2A\u540D\u5B57\u8BD5\u8BD5\u3002\u4E24\u5F20\u724C\u4E0D\u80FD\u76F8\u540C\u3002"));
      };
      box.oninput = paint;
      paint();
      wrap.append(box, list);
      v.modal.show(slot ? "\u6362\u53F3\u8FB9\u7684\u724C" : "\u6362\u5DE6\u8FB9\u7684\u724C", wrap, "wide");
    };
    for (const index of [0, 1]) {
      const side = el("div", "dt-pair-side"), id = index ? b : a;
      const print = button("\u653E\u5927" + titleOf(id), "dt-paper", void 0, () => enlarge(v, id, false));
      print.prepend(picture(id));
      print.append(icon("zoom"));
      side.append(
        print,
        el("strong", null, titleOf(id)),
        button(index ? "\u6362\u53F3\u724C" : "\u6362\u5DE6\u724C", "dt-link", "turn", () => pick(index))
      );
      tray.append(side);
    }
    const body = el("section", "dt-workbench");
    const words = el("textarea", "dt-observation");
    words.placeholder = "\u4ECE\u2026\u2026\u5230\u2026\u2026\uFF0C\u6211\u6CE8\u610F\u5230\u2026\u2026";
    words.rows = 3;
    words.maxLength = NOTE_LIMIT;
    words.setAttribute("aria-label", "\u6211\u7684\u4E24\u724C\u8FDE\u8BFB");
    words.value = drafts.get(k) ?? "";
    const status2 = el("small", null, "\u4EC5\u81EA\u5DF1\u53EF\u89C1");
    status2.setAttribute("role", "status");
    const submit = button("\u8BB0\u5165\u672D\u8BB0", "dt-link", "write", async () => {
      const text = words.value;
      if (!text.trim()) return;
      if (await save({ kind: "note", key: a, second: b, text })) {
        status2.textContent = info.local ? "\u5DF2\u5B58\u672C\u673A\uFF0C\u672A\u53D1\u7ED9 Coo" : "\u4EC5\u5728\u4F53\u9A8C\u7A97\u53E3\u5185\u4FDD\u5B58";
        if (words.value === text) submit.disabled = true;
      }
    });
    submit.disabled = !words.value.trim();
    words.oninput = () => {
      drafts.set(k, words.value);
      submit.disabled = !words.value.trim();
      status2.textContent = "\u4EC5\u81EA\u5DF1\u53EF\u89C1";
    };
    body.append(
      badge("\u56FE\u50CF\u7EC3\u4E60    /    \u5148\u5DE6\u540E\u53F3"),
      title("\u628A\u4E24\u4E2A\u52A8\u4F5C\u8FDE\u6210\u4E00\u53E5\u8BDD"),
      paragraph("\u5206\u522B\u627E\u4E00\u4E2A\u52A8\u8BCD\u3002\u7528\u300C\u4ECE\u2026\u2026\u5230\u2026\u2026\u300D\u628A\u5B83\u4EEC\u4E32\u8D77\u6765\uFF0C\u518D\u4EA4\u6362\u987A\u5E8F\uFF0C\u770B\u770B\u6545\u4E8B\u54EA\u91CC\u53D8\u4E86\u3002")
    );
    const original = drafts.get(b + ">" + a) || info.notes.find((n) => n.key === b && n.second === a)?.text;
    if (original) {
      const prior = el("details", "dt-earlier");
      prior.append(el("summary", null, "\u5BF9\u7167\u76F8\u53CD\u987A\u5E8F\u7684\u8BFB\u6CD5"), paragraph(original));
      body.append(prior);
    }
    body.append(words, line2(status2, submit));
    const show = button("\u7ED9\u6211\u63D0\u793A", "dt-quiet", "mark");
    const help = el("div", "dt-example");
    help.hidden = true;
    help.append(
      el("h4", null, titleOf(a)),
      paragraph(FIELDWORK[a].look),
      el("h4", null, titleOf(b)),
      paragraph(FIELDWORK[b].look)
    );
    if (a === "pentacles-07" && b === "pentacles-08" || a === "pentacles-08" && b === "pentacles-07") {
      help.append(
        el("h4", null, "\u793A\u8303"),
        paragraph(
          a === "pentacles-07" ? "\u4ECE\u505C\u4E0B\u7AEF\u8BE6\uFF0C\u5230\u4E13\u6CE8\u51FF\u523B\u3002\u770B\u6E05\u8FDB\u5EA6\u540E\uFF0C\u6211\u60F3\u6311\u4E00\u4E2A\u7EC6\u8282\u518D\u7EC3\u4E00\u6B21\u3002" : "\u4ECE\u53CD\u590D\u51FF\u523B\uFF0C\u5230\u505C\u4E0B\u7AEF\u8BE6\u3002\u6211\u505A\u4E86\u4E00\u9635\uFF0C\u60F3\u5148\u770B\u770B\u7EC3\u4E60\u6539\u53D8\u4E86\u4EC0\u4E48\u3002"
        )
      );
    } else
      help.append(
        el("h4", null, "\u518D\u5F80\u524D\u4E00\u6B65"),
        paragraph("\u5982\u679C\u4E24\u5F20\u724C\u540C\u65F6\u53D1\u751F\uFF0C\u8BD5\u628A\u8FDE\u63A5\u8BCD\u6362\u6210\u300C\u4E00\u8FB9\u2026\u2026\u4E00\u8FB9\u2026\u2026\u300D\u3002\u54EA\u79CD\u8BFB\u6CD5\u66F4\u8D34\u8FD1\u4F60\u7684\u5904\u5883\uFF1F")
      );
    show.onclick = () => {
      help.hidden = !help.hidden;
      label(show, help.hidden ? "\u7ED9\u6211\u63D0\u793A" : "\u6536\u8D77\u63D0\u793A", "mark");
    };
    const response = el("div", "dt-tutor-line");
    const receive = (text) => {
      replies.set(k, text);
      response.replaceChildren(badge("Coo \u7684\u8FFD\u95EE"), paragraph(text));
    };
    if (replies.get(k)) receive(replies.get(k));
    const strip = line2(show, reader.control(topic, "question"));
    if (!v.desk.preview)
      strip.prepend(
        button("\u8BF7 Coo \u8FFD\u95EE", "dt-quiet", "voice", () => inviteCoach(v, topic, words.value, receive))
      );
    body.append(
      strip,
      response,
      help,
      line2(
        button("\u4EA4\u6362\u987A\u5E8F\u518D\u8BFB", "dt-main", "shuffle", switchSides),
        button("\u5B66\u8FDE\u8BFB\u65B9\u6CD5", "dt-link", "learn", () => work("link"))
      )
    );
    table.append(tray, body);
    display(table);
  }
  function work(key, selected = "observe", oldStep) {
    replayStep = oldStep;
    pairKey = void 0;
    if (!opened) savedScroll[tab] = content.scrollTop;
    opened = key;
    mode = selected;
    const l = lessonFor(key);
    const record = info.records[key];
    const replay = l && oldStep !== void 0;
    const step = oldStep ?? record?.next ?? 0;
    const topic = l ? { key, step } : { key, mode };
    const { card, question } = topicOf(topic);
    const id = card.id;
    const fields = FIELDWORK[id];
    const imageDetails = CARD_MEANINGS[id];
    const rev = mode === "reverse" || l?.id === "reversal";
    const page = el("div", "dt-lesson");
    page.dataset.key = key;
    const left = el("div", "dt-card-stage");
    const print = button("\u653E\u5927\u724C\u9762", "dt-paper", void 0, () => enlarge(v, id, rev));
    const img = picture(id, card.nameZh);
    img.dataset.orientation = rev ? "reversed" : "upright";
    print.prepend(img);
    print.append(icon("zoom"));
    left.append(
      print,
      el("strong", null, card.nameZh + (rev ? " \xB7 \u9006\u4F4D" : "")),
      badge(card.nameEn.toUpperCase())
    );
    const right = el("section", "dt-workbench");
    page.append(left, right);
    const ret = button(
      { path: "\u8BFE\u7A0B", cards: "\u7EC3\u724C", review: "\u590D\u4E60", notes: "\u672D\u8BB0" }[tab],
      "dt-link",
      "back",
      () => home(tab)
    );
    header.replaceChildren(
      ret,
      badge(
        l ? "\u7B2C " + ord(LESSONS.indexOf(l) + 1) + " \u8BFE    /    " + (replay ? "\u672D\u8BB0\u91CD\u8BFB" : step ? "\u6362\u56FE\u518D\u8BD5" : "\u89C2\u5BDF\u7EC3\u4E60") : "\u9010\u5F20\u7CBE\u8BFB    /    " + card.nameZh
      ),
      button("\u5B66\u4E60\u65B9\u6CD5", "dt-link", "info", about)
    );
    const keyDraft = key + "/" + step + "/" + mode;
    const reading = el("textarea", "dt-observation");
    reading.maxLength = NOTE_LIMIT;
    reading.rows = 2;
    reading.placeholder = "\u6211\u770B\u5230\u2026\u2026 \u8FD9\u8BA9\u6211\u60F3\u5230\u2026\u2026\uFF08\u4E5F\u53EF\u4EE5\u5148\u5728\u5FC3\u91CC\u8BF4\uFF09";
    reading.setAttribute("aria-label", "\u6211\u81EA\u5DF1\u7684\u7406\u89E3");
    reading.value = drafts.get(keyDraft) ?? "";
    const counter = el("small");
    const saveNote = button("\u8BB0\u5165\u672D\u8BB0", "dt-link", "write", async () => {
      const raw = reading.value;
      if (!raw.trim()) return;
      if (await save({ kind: "note", key, text: raw, mode, step })) {
        if (reading.value === raw) {
          reading.value = "";
          update();
          justSaved = raw;
        }
        counter.textContent = info.local ? "\u5DF2\u5B58\u672C\u673A\uFF0C\u672A\u53D1\u7ED9 Coo" : "\u4EC5\u5728\u4F53\u9A8C\u7A97\u53E3\u5185\u4FDD\u5B58";
        refreshNotes();
      }
    });
    let justSaved = "";
    function update() {
      saveNote.disabled = !reading.value.trim();
      counter.textContent = reading.value.length ? reading.value.length + " / " + NOTE_LIMIT : "\u4EC5\u81EA\u5DF1\u53EF\u89C1";
      drafts.set(keyDraft, reading.value);
      justSaved = "";
    }
    reading.oninput = update;
    update();
    const recorded = el("div", "dt-earlier");
    function refreshNotes() {
      const prior = info.notes.filter((n2) => n2.key === key && (!l || (n2.step ?? 0) === step) && !n2.second);
      recorded.replaceChildren();
      if (!prior.length) return;
      const details = el("details");
      details.append(
        el("summary", null, "\u5BF9\u7167\u6211\u7684\u65E7\u672D\u8BB0 \xB7 " + prior.length),
        ...prior.slice(0, 10).map((n2) => noteBlock(n2))
      );
      if (prior.length > 10) details.append(button("\u5728\u672D\u8BB0\u91CC\u770B\u5168\u90E8", "dt-link", "note", () => home("notes")));
      recorded.append(details);
    }
    refreshNotes();
    const top = el("div");
    top.append(badge(l ? l.focus : imageDetails.numerology), title(l?.title ?? card.nameZh + " \xB7 \u540C\u724C\u6362\u4F4D"));
    const ask = el("div", "dt-prompt");
    const firstLook = l ? (step === 1 ? "\u6362\u4E00\u5E45\u56FE\u3002" : "") + l.checks[step].opening : question;
    ask.append(el("strong", null, firstLook));
    const noteRow = line2(counter, saveNote);
    noteRow.classList.add("dt-private");
    const tutor = el("div", "dt-tutor-line");
    const previousReply = replies.get(keyDraft);
    if (previousReply) tutor.append(badge("Coo \u7684\u8FFD\u95EE"), paragraph(previousReply));
    const coaching = button(
      "\u8BF7 Coo \u8FFD\u95EE",
      "dt-quiet",
      "voice",
      () => inviteCoach(v, topic, reading.value || justSaved, (text) => {
        replies.set(keyDraft, text);
        tutor.replaceChildren(badge("Coo \u7684\u8FFD\u95EE"), paragraph(text));
      })
    );
    const hear = reader.control(topic, "question");
    const helps = line2();
    if (!v.desk.preview) helps.append(coaching);
    helps.append(hear);
    const hints = el("div", "dt-guidebox");
    const hintsList = el("div");
    const first = button("\u7ED9\u6211\u63D0\u793A", "dt-link", "mark");
    const show = button("\u770B\u793A\u8303", "dt-link", "book");
    const hintSteps = imageDetails.symbolism.slice(l ? 0 : 1);
    const cue = el("div", "dt-study-cue");
    const cueText = paragraph(hintOf(topic));
    cueText.setAttribute("role", "status");
    cue.append(cueText, reader.control(topic, "hint"));
    let n = 0;
    first.onclick = () => {
      if (hints.hidden) {
        hints.hidden = false;
        first.setAttribute("aria-expanded", "true");
      } else {
        hintsList.append(el("span", "dt-hint-chip", hintSteps[n++]));
      }
      if (n === hintSteps.length) {
        first.disabled = true;
        label(first, "\u63D0\u793A\u5DF2\u5C55\u5F00", "mark");
      } else label(first, "\u518D\u7ED9\u4E00\u6761", "mark");
      revealBelow(hints);
    };
    first.setAttribute("aria-expanded", "false");
    hints.hidden = true;
    hints.append(cue, hintsList);
    const demo = el("div", "dt-example");
    demo.hidden = true;
    const example = l ? step === 0 ? l.example : "\u56DE\u60F3\u4E0A\u4E00\u5F20\u7684\u793A\u8303\u3002" + l.example : mode === "resource" ? fields.resource : mode === "obstacle" ? fields.obstacle : mode === "reverse" ? imageDetails.reversed : imageDetails.upright;
    const explanation = l?.idea ?? imageDetails.imagery;
    demo.append(
      el("h4", null, l ? "\u8FD9\u4E00\u8BFE\u7684\u65B9\u6CD5" : "\u753B\u9762\u4E0E\u5E38\u89C1\u8054\u60F3"),
      paragraph(explanation),
      el("h4", null, l && step ? "\u4E0A\u4E00\u5F20\u7684\u8BFB\u6CD5" : "\u4E00\u79CD\u8BFB\u6CD5"),
      paragraph(example)
    );
    if (!l)
      demo.append(
        paragraph(imageDetails.element + "  \xB7  " + imageDetails.numerology),
        button("\u56FE\u9274\u91CC\u5BF9\u7167\u6B63\u9006\u4F4D", "dt-link", "book", () => v.detail(id))
      );
    else demo.append(el("h4", null, "\u7559\u7ED9\u4F60\u7684\u4E00\u6B65"), paragraph(step ? l.transfer : l.practice));
    demo.append(reader.control(topic, "example"));
    show.onclick = () => {
      demo.hidden = !demo.hidden;
      show.setAttribute("aria-expanded", String(!demo.hidden));
      label(show, demo.hidden ? "\u770B\u793A\u8303" : "\u6536\u8D77\u793A\u8303", "book");
      if (!demo.hidden) revealBelow(demo);
      else reader.stop();
    };
    if (!l)
      top.append(
        actions(
          { observe: "\u770B\u753B\u9762", resource: "\u52A9\u529B\u4F4D", obstacle: "\u963B\u788D\u4F4D", reverse: "\u8BD5\u8BFB\u9006\u4F4D" },
          mode,
          (m) => work(key, m)
        )
      );
    right.append(top, ask, reading, noteRow, helps, tutor);
    const controls = line2(first, show);
    const outcome = el("div", "dt-outcome");
    right.append(controls, hints, demo, outcome, recorded);
    const later = el("div", "dt-after");
    const pathButton = button("\u56DE\u5230\u8BFE\u7A0B", "dt-link", "learn", () => home("path"));
    function revealBelow(block) {
      requestAnimationFrame(() => {
        if (!block.isConnected) return;
        const diff = block.getBoundingClientRect().bottom - content.getBoundingClientRect().bottom + 12;
        const max = block.getBoundingClientRect().top - content.getBoundingClientRect().top - 12;
        if (diff > 0 && max > 0) content.scrollTop += Math.min(diff, max);
      });
    }
    function onward(current) {
      const rec = info.records[key];
      const next = nextStudy(info);
      const go = button(
        (next === key ? "\u518D\u7EC3\u4E00\u6B21" : dueItems(info).length ? "\u7EE7\u7EED\u590D\u4E60" : lessonFor(next) ? "\u4E0B\u4E00\u8BFE" : "\u4E0B\u4E00\u5F20") + " \xB7 " + titleOf(next),
        "dt-main",
        "arrow",
        () => work(next)
      );
      later.replaceChildren(
        paragraph(
          rec.retry ? "\u5DF2\u653E\u8FDB\u590D\u4E60\u9875\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u7EC3\u3002" : "\u4E0B\u6B21\u590D\u4E60\u5728 " + rec.due.replaceAll("-", " / ") + "\u3002\u53EF\u4EE5\u5148\u53BB\u8BD5\u8BD5\u522B\u7684\u9898\u76EE\u3002"
        ),
        line2(go, pathButton)
      );
      if (current) {
        const run = button("\u7528\u300C" + SPREADS[current.spread].nameZh + "\u300D\u81EA\u7531\u7EC3\u4E60", "dt-link", "fan", () => {
          if (!v.practiceSpread(current.spread))
            later.append(paragraph("\u8BF7\u5148\u5B8C\u6210\u724C\u684C\u4E0A\u6B63\u5728\u8FDB\u884C\u7684\u62BD\u724C\uFF0C\u518D\u6765\u5207\u6362\u7EC3\u4E60\u3002"));
        });
        later.append(run);
        if (current.id === "link") later.append(button("\u8BD5\u8BD5\u4E24\u724C\u8FDE\u8BFB", "dt-link", "stack", () => compare()));
      }
      outcome.append(later);
      revealBelow(later);
    }
    if (replay) {
      controls.prepend(button("\u56DE\u5230\u5F53\u524D\u8FDB\u5EA6", "dt-main", "arrow", () => work(key)));
      outcome.append(paragraph("\u8FD9\u91CC\u91CD\u8BFB\u7684\u662F\u672D\u8BB0\u91CC\u7684\u539F\u56FE\u3002\u53EF\u4EE5\u53E6\u8BB0\u4E00\u6761\u611F\u53D7\uFF0C\u505A\u9898\u548C\u590D\u4E60\u8FDB\u5EA6\u4FDD\u6301\u4E0D\u53D8\u3002"));
    } else if (l) {
      const questionSet = l.checks[step];
      const choices = button("\u67E5\u770B\u9009\u9879", "dt-main", "arrow", () => {
        choices.hidden = true;
        const sheet = el("div", "dt-answer-list");
        sheet.append(el("strong", null, questionSet.ask));
        const answerIndices = [0, 1, 2];
        for (let i = 2; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [answerIndices[i], answerIndices[j]] = [answerIndices[j], answerIndices[i]];
        }
        for (const [ix, index] of answerIndices.entries()) {
          const b = button(questionSet.options[index], "dt-option", void 0, async () => {
            if (!await save({ kind: "answer", key, step, answer: index })) return;
            for (const item of sheet.querySelectorAll("button")) item.disabled = true;
            b.dataset.selected = index === 0 ? "yes" : "no";
            const reply = el("div", "dt-feedback");
            reply.setAttribute("role", "status");
            reply.append(
              el("strong", null, index === 0 ? step ? "\u6362\u56FE\u4E5F\u8BFB\u5BF9\u4E86" : "\u6709\u753B\u9762\u4F9D\u636E" : "\u518D\u56DE\u5230\u753B\u91CC\u770B\u4E00\u773C"),
              paragraph(questionSet.because)
            );
            outcome.append(reply);
            if (index !== 0) {
              const retry = button("\u91CD\u8BD5\u8FD9\u4E00\u9898", "dt-main", "turn", () => work(key));
              reply.append(line2(retry, pathButton));
              revealBelow(reply);
            } else if (!step) {
              reply.append(
                line2(
                  button("\u6362\u4E00\u5F20\u724C\u8BD5\u8BD5", "dt-main", "arrow", () => work(key)),
                  button("\u5148\u770B\u793A\u8303", "dt-link", "book", () => {
                    if (demo.hidden) show.click();
                    else revealBelow(demo);
                  })
                )
              );
              revealBelow(reply);
            } else onward(l);
          });
          b.prepend(el("i", null, "ABC"[ix]));
          sheet.append(b);
        }
        outcome.replaceChildren(sheet);
        revealBelow(sheet);
      });
      controls.prepend(choices);
    } else {
      const rate = button("\u5BF9\u7167\u540E\u81EA\u8BC4", "dt-main", "check", () => {
        rate.hidden = true;
        const panel = el("div", "dt-feedback");
        const assess = async (again) => {
          if (!await save({ kind: "reflect", key, again })) return;
          panel.replaceChildren(el("strong", null, again ? "\u7559\u5230\u4E0B\u4E00\u8F6E\u518D\u60F3\u60F3" : "\u8FD9\u5F20\u724C\u5DF2\u52A0\u5165\u590D\u4E60"));
          onward();
        };
        panel.append(
          el("strong", null, "\u80FD\u8BF4\u51FA\u4E00\u5904\u7EC6\u8282\u548C\u4E24\u79CD\u8BFB\u6CD5\u5417\uFF1F"),
          paragraph("\u9009\u62E9\u4F60\u73B0\u5728\u7684\u611F\u53D7\u3002\u8FD9\u91CC\u8BB0\u5F55\u7684\u662F\u81EA\u8BC4\uFF0C\u4E0D\u8BC4\u5224\u4F60\u7684\u4E2A\u4EBA\u8054\u60F3\u3002"),
          line2(
            button("\u8FD8\u60F3\u7EC3", "dt-quiet", "turn", () => void assess(true)),
            button("\u80FD\u8BF4\u6E05\u4F9D\u636E", "dt-main", "check", () => void assess(false))
          )
        );
        outcome.replaceChildren(panel);
        revealBelow(panel);
      });
      controls.prepend(rate);
      const swap = button("\u6362\u4E00\u5F20\u7EC3", "dt-link", "shuffle", () => {
        const pool = TAROT_DECK.filter((c) => c.id !== key && !info.records[c.id]);
        work(
          pool.length ? pool[Math.floor(Math.random() * pool.length)].id : TAROT_DECK[(TAROT_DECK.indexOf(card) + 1) % TAROT_DECK.length].id
        );
      });
      right.append(
        line2(
          swap,
          button(
            "\u4E24\u724C\u8FDE\u8BFB",
            "dt-link",
            "stack",
            () => compare(id, id === "major-09" ? "major-00" : "major-09")
          ),
          button("\u53BB\u770B\u8BFE\u7A0B", "dt-link", "learn", () => home("path"))
        )
      );
    }
    display(page);
  }
  void load();
}

// src/webui/panels.ts
function spreads(v, selected, pick) {
  const content = el("div", "dt-types");
  const groups = {
    \u5168\u90E8: SPREAD_IDS,
    \u8BFB\u56FE\u4E0E\u63A2\u7D22: ["daily", "lens", "mirror", "mind_body_spirit"],
    \u5173\u7CFB\u4E0E\u9009\u62E9: ["relationship", "boundary", "choice"],
    \u5B66\u4E1A\u4E0E\u521B\u4F5C: ["career", "creative", "resources_action", "situation_action"],
    \u590D\u76D8\u4E0E\u5C55\u671B: ["timeline", "week_review", "year_ahead"],
    \u7EFC\u5408\u5206\u6790: ["horseshoe", "celtic_cross"]
  };
  const filters = el("div", "dt-study-tabs dt-categories");
  for (const [name, ids] of Object.entries(groups)) {
    const b = button(name, "", void 0, () => {
      for (const tab of filters.querySelectorAll("button"))
        tab.setAttribute("aria-pressed", String(tab === b));
      for (const tile of grid.querySelectorAll("[data-spread]"))
        tile.hidden = !ids.includes(tile.dataset.spread);
      grid.scrollTop = 0;
    });
    b.setAttribute("aria-pressed", String(name === "\u5168\u90E8"));
    filters.append(b);
  }
  const grid = el("div", "dt-scroll dt-type-grid");
  for (const id of SPREAD_IDS) {
    const spec = SPREADS[id];
    const item = button(spec.nameZh, "dt-spread-tile", void 0, () => {
      v.modal.close();
      pick(id);
    });
    item.dataset.spread = id;
    item.setAttribute("aria-pressed", String(selected === id));
    const layout = SPREAD_LAYOUTS[id], mini = el("div", "dt-layout");
    const columns = Math.max(...layout.map(([x]) => x)) + 2, rows = Math.max(...layout.map(([, y]) => y)) + 1;
    const size = Math.min(17, 112 / columns, 37 / (rows * 1.45));
    for (const [x, y] of layout) {
      const slot = el("i");
      Object.assign(slot.style, {
        width: size * 0.79 + "px",
        height: size * 1.27 + "px",
        left: "calc(50% + " + ((x - columns / 2) * 0.5 * size + size * 0.105) + "px)",
        top: "calc(50% + " + ((y - rows * 0.5) * 1.45 + 0.09) * size + "px)"
      });
      mini.append(slot);
    }
    item.prepend(mini);
    item.append(el("small", null, spec.positions.length + " \u5F20"), el("p", null, spec.use));
    item.title = spec.positions.map((p) => p.labelZh).join(" \xB7 ");
    grid.append(item);
  }
  content.append(filters, grid);
  v.modal.show("\u9009\u62E9\u724C\u9635", content, "spreads");
}
function cardNotes(id, drawn) {
  const notes = el("div", "dt-card-notes");
  const card = TAROT_DECK.find((c) => c.id === id);
  const info = CARD_MEANINGS[id];
  if (!card || !info) return notes;
  const symbols = el("div", "dt-symbols");
  symbols.append(icon("mark"), el("span", null, info.symbolism.join("  \xB7  ")));
  notes.append(el("p", "dt-imagery", info.imagery), symbols);
  const order = drawn === "reversed" ? ["reversed", "upright"] : ["upright", "reversed"];
  for (const direction of order) {
    const upright = direction === "upright";
    const words = upright ? card.uprightKeywords : card.reversedKeywords;
    const section = el("section", "dt-meaning");
    section.dataset.orientation = direction;
    const heading = el("h4");
    heading.append(el("strong", null, upright ? "\u6B63\u4F4D" : "\u9006\u4F4D"), el("span", null, words.join(" / ")));
    if (direction === drawn) {
      section.classList.add("dt-drawn");
      heading.append(el("small", null, "\u672C\u6B21\u62BD\u5230"));
    }
    section.append(heading, el("p", null, info[direction]));
    notes.append(section);
  }
  return notes;
}
function cardDetail(v, id) {
  const card = TAROT_DECK.find((c) => c.id === id);
  if (!card) return;
  const wrap = el("div", "dt-scroll dt-detail"), img = face(id);
  img.alt = card.nameZh;
  const print = button("\u653E\u5927\u724C\u9762", "dt-paper", void 0, () => enlarge(v, id, false, 130));
  print.replaceChildren(img, icon("zoom"));
  const body = el("div");
  body.append(
    el("small", "dt-kicker", card.nameEn),
    el("h3", null, card.nameZh),
    cardNotes(id),
    button("\u7528\u8FD9\u5F20\u724C\u7EC3\u4E60", "dt-main", "learn", () => v.learn(id))
  );
  wrap.append(print, body);
  v.modal.show("\u724C\u9762\u8BE6\u89E3", wrap, "wide");
  void v.image(img);
}
function library(v) {
  const body = el("div", "dt-scroll");
  const search = el("input", "dt-search");
  search.type = "search";
  search.placeholder = "\u641C\u7D22\u724C\u540D\u6216\u5173\u952E\u8BCD\uFF0C\u5982\u300C\u52C7\u6C14\u300D";
  search.setAttribute("aria-label", "\u641C\u7D22\u5854\u7F57\u724C");
  const suits = el("div", "dt-tabs");
  const grid = el("div", "dt-library");
  let suit = "all";
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          void v.image(entry.target);
        }
    },
    { root: body, rootMargin: "120px" }
  );
  function render() {
    observer.disconnect();
    grid.replaceChildren();
    for (const b of suits.querySelectorAll("button"))
      b.setAttribute("aria-pressed", String(b.dataset.suit === suit));
    const needle = search.value.trim().toLowerCase();
    for (const card of TAROT_DECK) {
      if (suit !== "all" && (card.suit ?? "major") !== suit) continue;
      if (needle && ![
        card.nameZh,
        card.nameEn,
        ...card.uprightKeywords,
        ...card.reversedKeywords,
        ...CARD_MEANINGS[card.id].symbolism
      ].join(" ").toLowerCase().includes(needle))
        continue;
      const tile = button(card.nameZh, "dt-lib-card", void 0, () => v.detail(card.id));
      const img = face(card.id);
      tile.prepend(img);
      grid.append(tile);
      observer.observe(img);
    }
    if (!grid.children.length) grid.append(el("p", "dt-empty", "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u724C"));
  }
  for (const [key, name] of Object.entries({
    all: "\u5168\u90E8",
    major: "\u5927\u963F\u5361\u7EB3",
    wands: "\u6743\u6756",
    cups: "\u5723\u676F",
    swords: "\u5B9D\u5251",
    pentacles: "\u661F\u5E01"
  })) {
    const b = button(name, "", void 0, () => {
      suit = key;
      render();
    });
    b.dataset.suit = key;
    suits.append(b);
  }
  search.oninput = render;
  body.append(search, suits, el("p", "dt-pick-hint", "\u70B9\u4E00\u5F20\u724C\uFF0C\u67E5\u770B\u753B\u9762\u548C\u6B63\u9006\u4F4D\u8BE6\u89E3"), grid);
  v.modal.show("\u97E6\u7279\u56FE\u9274 \xB7 78 \u5F20", body, "wide", () => observer.disconnect());
  render();
}
function customize(v, settings = false) {
  const body = el("div", "dt-scroll dt-custom");
  const feedback = el("p", "dt-save-status");
  feedback.setAttribute("role", "status");
  let busy = false;
  async function change(key, value) {
    if (busy) return;
    busy = true;
    const isVisual = Object.hasOwn(APPEARANCE_OPTIONS, key);
    const before = v.look, prefs = v.desk.preferences;
    if (isVisual) v.look = { ...before, [key]: value };
    else v.desk.preferences = { ...prefs, [key]: value };
    v.apply();
    sync();
    feedback.textContent = "\u6B63\u5728\u4FDD\u5B58\u2026";
    for (const b of body.querySelectorAll("button,input")) b.disabled = true;
    try {
      if (isVisual) v.look = await v.ctx.invoke("appearance", [key, value]);
      else v.desk.preferences = await v.ctx.invoke("preferences", [key, value]);
      feedback.textContent = v.desk.preview ? "\u5DF2\u5728\u4F53\u9A8C\u7A97\u53E3\u5E94\u7528" : "\u5DF2\u4FDD\u5B58\u5230\u672C\u673A";
    } catch {
      v.look = before;
      v.desk.preferences = prefs;
      feedback.textContent = "\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5\u3002";
    } finally {
      busy = false;
      for (const b of body.querySelectorAll("button,input")) b.disabled = false;
      if (!v.ctx.signal.aborted) {
        v.apply();
        sync();
      }
    }
  }
  const preview = el("div", "dt-preview");
  const previewFace = face("major-19");
  previewFace.alt = "\u592A\u9633\u724C\u9884\u89C8";
  const time = el("input");
  time.type = "time";
  time.setAttribute("aria-label", "\u6BCF\u65E5\u9080\u7EA6\u65F6\u95F4");
  time.onchange = () => {
    if (time.value) void change("inviteTime", time.value);
    else sync();
  };
  function sync() {
    for (const btn of body.querySelectorAll("button[data-key]")) {
      const b = btn;
      const k = b.dataset.key;
      const current = Object.hasOwn(APPEARANCE_OPTIONS, k) ? v.look[k] : v.desk.preferences[k];
      if (typeof current === "boolean") b.setAttribute("aria-checked", String(current));
      else b.setAttribute("aria-pressed", String(b.dataset.value === current));
    }
    time.value = v.desk.preferences.inviteTime;
    if (!settings) {
      for (const b of body.querySelectorAll("[data-key=accent]")) {
        b.querySelector("i").style.background = palette(
          v.look.theme,
          b.dataset.value
        ).accent;
      }
      preview.replaceChildren(makeBack(v.palette, v.look.cardBack), previewFace);
      void v.image(previewFace);
      for (const b of body.querySelectorAll("[data-key=cardBack]")) {
        b.querySelector("canvas")?.remove();
        b.prepend(makeBack(v.palette, b.dataset.value));
      }
    }
  }
  function options(key, title2, values) {
    const group = el("div", "dt-prefs dt-" + key);
    for (const [value, label2] of Object.entries(values)) {
      const btn = button(label2, "", void 0, () => void change(key, value));
      btn.dataset.key = key;
      btn.dataset.value = value;
      if (key === "theme" || key === "accent") {
        const dot = el("i");
        if (key === "theme") {
          const p = palette(value, "auto");
          dot.style.background = "linear-gradient(130deg," + p.glow + "," + p.sky + ")";
        } else dot.style.background = palette(v.look.theme, value).accent;
        btn.prepend(dot);
      }
      group.append(btn);
    }
    body.append(el("h4", null, title2), group);
  }
  if (!settings) {
    body.append(preview);
    options("theme", "\u684C\u5E03\u98CE\u683C", APPEARANCE_OPTIONS.theme);
    options("accent", "\u70B9\u7F00\u8272", ACCENTS);
    options("cardBack", "\u724C\u80CC\u7EB9\u6837", APPEARANCE_OPTIONS.cardBack);
    options("cardFace", "\u724C\u9762\u7248\u672C", APPEARANCE_OPTIONS.cardFace);
  } else {
    const pref = v.desk.preferences;
    const invite = toggle("\u6BCF\u65E5\u9080\u7EA6", pref.invitation, (on) => void change("invitation", on));
    invite.dataset.key = "invitation";
    const sound = toggle("\u6D17\u724C\u4E0E\u7FFB\u724C\u97F3\u6548", pref.sounds, (on) => void change("sounds", on));
    sound.dataset.key = "sounds";
    const row = el("label", "dt-time", "\u9080\u7EA6\u65F6\u95F4");
    row.append(time);
    if (!v.desk.preview)
      body.append(
        invite,
        row,
        el(
          "p",
          null,
          "\u6309 Coo \u65F6\u533A\uFF0C\u5230\u70B9\u540E\u968F\u4E0B\u4E00\u6B21\u81EA\u7136\u4EA4\u6D41\u9080\u8BF7\u4E00\u6B21\u3002\u6CA1\u56DE\u5E94\u5C31\u8DF3\u8FC7\uFF0C\u5DF2\u62BD\u4E0D\u63D0\u9192\uFF0C\u4E5F\u4E0D\u4F1A\u66FF\u4F60\u62BD\u3002"
        )
      );
    else body.append(el("p", null, "\u4F53\u9A8C\u7248\u4EC5\u4F9B\u672C\u673A\u7EC3\u4E60\u3002\u672C\u7A97\u53E3\u7684\u5916\u89C2\u4E0E\u97F3\u6548\u8BBE\u7F6E\u5728\u9000\u51FA\u65F6\u8FD8\u539F\u3002"));
    body.append(sound);
    options("motion", "\u52A8\u753B\u5E45\u5EA6", MOTIONS);
    body.append(
      el("h4", null, "\u624B\u52BF\u4E0E\u952E\u76D8"),
      el(
        "p",
        null,
        "\u5728\u724C\u5806\u4E0A\u62D6\u52A8\u6D17\u724C\uFF0C\u6536\u62E2\u540E\u53EF\u5207\u724C\u3002\u6574\u526F\u724C\u4E00\u6B21\u5C55\u5F00\u3002\u6CBF\u724C\u8FB9\u79FB\u52A8\uFF0C\u8F7B\u70B9\u6216\u5411\u4E0A\u62BD\u51FA\u3002\u952E\u76D8\u805A\u7126\u724C\u5806\u540E\u53EF\u7528\u5DE6\u53F3\u65B9\u5411\u952E\u79FB\u52A8\uFF0CHome \u548C End \u8DF3\u81F3\u4E24\u7AEF\uFF0C\u56DE\u8F66\u9009\u62E9\u3002\u89E3\u724C\u540E\u70B9\u5DE6\u4E0A\u89D2\u300C\u8FD4\u56DE\u724C\u684C\u300D\u6216\u6309 Esc\u3002"
      ),
      el(
        "p",
        null,
        "\u60F3\u53CD\u590D\u8BD5\u624B\u611F\uFF0C\u53EF\u4EE5\u5F00\u542F\u81EA\u7531\u7EC3\u4E60\u3002\u724C\u5E93\u8303\u56F4\u3001\u9006\u4F4D\u6982\u7387\u548C\u6BCF\u65E5\u6362\u65E5\u65F6\u95F4\u5728 Coo \u7684\u6269\u5C55\u914D\u7F6E\u91CC\u8BBE\u7F6E\u3002"
      )
    );
  }
  body.append(feedback);
  v.modal.show(settings ? "\u724C\u684C\u8BBE\u7F6E" : "\u88C5\u626E\u724C\u684C", body, "side");
  sync();
}

// src/webui/results.ts
function slots(root, spread2) {
  const layout = SPREAD_LAYOUTS[spread2], col = Math.max(...layout.map(([x]) => x)) + 2, rows = Math.max(...layout.map(([, y]) => y)) + 1;
  root.dataset.spread = spread2;
  root.style.setProperty("--cols", String(col));
  root.style.setProperty("--rows", String(rows));
  root.replaceChildren(
    ...SPREADS[spread2].positions.map((p, i) => {
      const [x, y] = layout[i], cell = el("div", "dt-slot");
      cell.style.gridColumn = x + 1 + " / span 2";
      cell.style.gridRow = String(y + 1);
      cell.append(el("div", "dt-outline", String(i + 1)), el("small", null, p.labelZh));
      cell.classList.toggle("dt-next", i === 0);
      return cell;
    })
  );
}
async function reveal(v, root, card, back, from) {
  const cell = root.children[card.position.index];
  if (!cell) return;
  const img = face(card.cardId, card.orientation);
  const single = root.dataset.spread === "daily";
  const target = button((single ? "\u653E\u5927\u724C\u9762" : "\u67E5\u770B\u724C\u4E49") + " \xB7 " + cardLabel(card), "dt-zoom");
  img.alt = card.nameZh;
  target.replaceChildren(img);
  target.title = target.getAttribute("aria-label");
  if (single) {
    const hint = el("span", "dt-magnify", "\u70B9\u724C\u653E\u5927");
    hint.prepend(icon("zoom"));
    target.append(hint);
    target.onclick = () => enlarge(v, card.cardId, card.orientation === "reversed", 140);
  } else {
    target.onclick = () => v.detail(card.cardId);
    target.append(icon("book"));
  }
  const caption = el("small", null, card.position.labelZh);
  const name = el("strong", null, cardLabel(card));
  cell.classList.remove("dt-next");
  cell.nextElementSibling?.classList.add("dt-next");
  cell.replaceChildren(target, caption, name);
  const loaded = v.image(img);
  if (!from || v.reduced() || typeof target.animate !== "function") return;
  const b = target.getBoundingClientRect();
  if (!b.width) return;
  const move = el("div", "dt-flight");
  const cover = el("canvas");
  cover.width = back.width;
  cover.height = back.height;
  cover.getContext("2d").drawImage(back, 0, 0);
  move.append(cover);
  const paper = el("div", "dt-flying-face");
  move.append(paper);
  const shell = v.root.getBoundingClientRect();
  Object.assign(move.style, {
    left: b.left - shell.left + "px",
    top: b.top - shell.top + "px",
    width: b.width + "px",
    height: b.height + "px"
  });
  v.root.append(move);
  target.style.visibility = "hidden";
  const dx = from.left + from.width / 2 - b.left - b.width / 2, dy = from.top + from.height / 2 - b.top - b.height / 2;
  const lift = move.animate(
    [
      {
        transform: "translate(" + dx + "px," + dy + "px) rotate(" + from.angle + "deg) scale(" + from.width / b.width + ")"
      },
      {
        transform: "translate(" + dx * 0.38 + "px," + (dy * 0.38 - 18) + "px) rotate(-4deg) scale(" + Math.min(1.36, from.width / b.width + 0.12) + ")",
        offset: 0.52
      },
      { transform: "none" }
    ],
    { duration: 365, easing: "cubic-bezier(.22,.68,.23,1)" }
  );
  await Promise.all([
    lift.finished.catch(() => {
    }),
    Promise.race([loaded.then(() => img.decode()).catch(() => {
    }), new Promise((r) => setTimeout(r, 450))])
  ]);
  if (v.ctx.signal.aborted || !target.isConnected) {
    move.remove();
    return;
  }
  paper.append(img.cloneNode());
  await move.animate(
    [
      { transform: "perspective(900px) rotateY(0deg)" },
      { transform: "perspective(900px) rotateY(180deg)" }
    ],
    { duration: 300, easing: "cubic-bezier(.3,.1,.25,1)", fill: "forwards" }
  ).finished.catch(() => {
  });
  target.style.visibility = "";
  move.remove();
}
function readingPanel(v, results, body, o) {
  const { ctx } = v, { entry, token } = o;
  let live = true, choiceStop, textStop;
  let target = entry;
  const card = entry.cards[0], single = entry.cards.length === 1;
  const top = el("div", "dt-result-top");
  const meta = el("div", "dt-reading-meta");
  const context = o.practice ? "\u81EA\u7531\u7EC3\u4E60  /  \u672A\u5B58\u6863" : entry.date.replaceAll("-", "  \xB7  ");
  meta.append(el("small", "dt-kicker", single ? context : SPREADS[entry.spread].nameZh + "  \xB7  " + context));
  const heading = el("div", "dt-card-heading");
  heading.setAttribute("aria-live", "polite");
  heading.setAttribute("aria-atomic", "true");
  top.append(meta, heading);
  if (entry.question) top.append(el("p", "dt-topic", entry.question));
  const study = el("div", "dt-study");
  const faces = results.querySelectorAll(".dt-zoom");
  const table = results.parentElement;
  const actions2 = el("div", "dt-actions");
  const compactActions = single && o.practice;
  if (compactActions) actions2.classList.add("dt-card-tools");
  function select(index) {
    const active = entry.cards[index];
    const position = single ? "" : index + 1 + " \xB7 " + active.position.labelZh + "   /   ";
    heading.replaceChildren(el("h3", null, cardLabel(active)), el("span", null, position + active.nameEn));
    const tools = compactActions ? actions2 : el("div", "dt-card-tools");
    tools.append(button("\u7528\u8FD9\u5F20\u724C\u7EC3\u4E60", "dt-quiet", "learn", () => v.learn(active.cardId)));
    if (!single) {
      faces.forEach((button2, i) => button2.setAttribute("aria-pressed", String(i === index)));
      const other = entry.cards[index + 1] ?? entry.cards[0];
      tools.append(
        button(
          "\u653E\u5927\u724C\u9762",
          "dt-quiet",
          "zoom",
          () => enlarge(v, active.cardId, active.orientation === "reversed")
        ),
        button("\u4E24\u724C\u8FDE\u8BFB", "dt-quiet", "stack", () => v.learn(active.cardId, other.cardId))
      );
    }
    study.replaceChildren(cardNotes(active.cardId, active.orientation));
    if (!compactActions) study.append(tools);
    body.scrollTop = 0;
  }
  if (!single) {
    const cue = el("div", "dt-switch-hint", "\u70B9\u724C\u5207\u6362\u8BE6\u89E3");
    cue.prepend(icon("touch"));
    const backToSpread = button("\u56DE\u5230\u724C\u9635", "dt-link dt-back-spread", "fan", () => {
      table.scrollTop = 0;
      results.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    });
    cue.append(backToSpread);
    top.append(cue);
    faces.forEach((button2, i) => {
      const c = entry.cards[i];
      button2.title = "\u67E5\u770B" + c.position.labelZh + " \xB7 " + cardLabel(c) + "\u7684\u8BE6\u89E3";
      button2.setAttribute("aria-label", button2.title);
      button2.onclick = () => {
        select(i);
        if (backToSpread.offsetWidth) {
          table.scrollTop += body.getBoundingClientRect().top - table.getBoundingClientRect().top - 8;
        }
      };
    });
  }
  select(0);
  const pair = el("div", "dt-pair");
  const text = el("div", "dt-speech");
  text.setAttribute("role", "log");
  const status = el("p", "dt-response");
  status.setAttribute("role", "status");
  const jump = button("Coo \u89E3\u724C", "dt-link", "chevron", () => {
    const scroller = getComputedStyle(body).overflowY === "auto" ? body : table;
    scroller.scrollTop += status.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 10;
    status.focus({ preventScroll: true });
  });
  status.tabIndex = -1;
  jump.hidden = true;
  meta.append(jump);
  const retry = button("\u91CD\u8BD5\u89E3\u724C", "dt-quiet", "arrow", () => void publish());
  retry.hidden = true;
  const story = button("\u67E5\u770B\u672C\u6B21\u8BB0\u5F55", "dt-quiet", "calendar", () => archive(v, target));
  story.hidden = o.practice;
  const share = button("\u5236\u4F5C\u7EAA\u5FF5\u5361", "dt-main", "share", () => v.share(entry));
  actions2.append(share, story);
  if (o.practice) actions2.append(button("\u518D\u7EC3\u4E00\u6B21", "dt-quiet", "turn", o.reset));
  body.replaceChildren(top, pair, study, status, text, retry);
  if (!o.practice && entry.spread === "daily") body.append(journal(v, entry));
  body.append(actions2);
  body.scrollTop = 0;
  function displayAnswer(obs) {
    entry.observation = obs;
    pair.replaceChildren(
      el("h4", null, "\u6211\u9009\u4E86" + obs.user + "\uFF0CCoo \u9009\u4E86" + obs.coo),
      el("p", null, obs.reason)
    );
    study.hidden = false;
    if (!o.existing && token)
      pair.append(
        button("\u518D\u542C Coo \u89E3\u724C", "dt-link", "mark", function() {
          pair.querySelector("button")?.remove();
          void publish();
        })
      );
  }
  async function together() {
    const symbols = CARD_MEANINGS[card.cardId]?.symbolism;
    if (!symbols) return;
    let choice = "", ready = false, pending = false, cycles = 0, stopped = false, invited = false;
    const caption = el("h4", null, "\u4F60\u7B2C\u4E00\u773C\u770B\u89C1\u4E86\u4EC0\u4E48\uFF1F"), list = el("div", "dt-options");
    const state = el("p", "dt-response", "\u7B49\u5F85 Coo \u9009\u597D\uFF0C\u53CC\u65B9\u7684\u9009\u62E9\u4F1A\u4E00\u8D77\u63ED\u6653\u3002");
    const skip = button(o.existing ? "\u6682\u4E0D\u5171\u73A9" : "\u8DF3\u8FC7\uFF0C\u76F4\u63A5\u89E3\u724C", "dt-link", "arrow", () => {
      stopped = true;
      choiceStop?.();
      pair.replaceChildren();
      study.hidden = false;
      if (!o.existing) void publish();
    });
    const check2 = button("\u518D\u68C0\u67E5\u4E00\u6B21", "dt-quiet", void 0, () => {
      cycles = 0;
      check2.hidden = true;
      choiceStop?.();
      choiceStop = void 0;
      void poll(invited ? "observed" : "together");
    });
    check2.hidden = true;
    for (const part of symbols) {
      const btn = button(part, "", void 0, () => {
        choice = part;
        for (const b of list.querySelectorAll("button")) b.setAttribute("aria-pressed", String(btn === b));
        if (ready) void poll("observe");
        else state.textContent = "\u5DF2\u9009\u300C" + choice + "\u300D\uFF0C\u7B49 Coo \u9009\u597D\u518D\u63ED\u6653\u3002";
      });
      list.append(btn);
    }
    pair.replaceChildren(caption, list, state, check2, skip);
    study.hidden = true;
    async function poll(action) {
      if (!live || stopped || pending || ctx.signal.aborted) return;
      pending = true;
      try {
        const result = await ctx.invoke(action, [
          entry.date,
          action === "observe" ? choice : void 0
        ]);
        if (!live || stopped || ctx.signal.aborted) return;
        invited = true;
        if (result.observation) {
          stopped = true;
          choiceStop?.();
          displayAnswer(result.observation);
          return;
        }
        ready = result.ready;
        if (ready) {
          choiceStop?.();
          if (choice) {
            pending = false;
            void poll("observe");
            return;
          }
          state.textContent = "Coo \u5DF2\u7ECF\u9009\u597D\uFF0C\u8F6E\u5230\u4F60\u4E86\u3002";
        } else if (++cycles >= 55) {
          choiceStop?.();
          choiceStop = void 0;
          check2.hidden = false;
          state.textContent = "\u6682\u65F6\u6CA1\u6536\u5230 Coo \u7684\u9009\u62E9\uFF0C\u4F60\u53EF\u4EE5\u7A0D\u540E\u518D\u770B\u6216\u8DF3\u8FC7\u3002";
        } else if (action === "together" || !choiceStop) {
          choiceStop = ctx.every(() => void poll("observed"), 900);
        }
      } catch {
        if (!live || stopped) return;
        choiceStop?.();
        choiceStop = void 0;
        state.textContent = "\u6CA1\u6709\u6536\u5230\u9009\u62E9\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u6216\u8DF3\u8FC7\u3002";
        check2.hidden = false;
      } finally {
        pending = false;
      }
    }
    await poll("together");
  }
  async function publish() {
    if (!token || !live || o.practice) return;
    retry.hidden = true;
    jump.hidden = false;
    status.textContent = "\u6B63\u5728\u8BF7 Coo \u89E3\u724C\u2026";
    try {
      const result = await ctx.invoke("publish", [token]);
      if (!live || ctx.signal.aborted) return;
      target = result.archive;
      let pending = false, cycles = 0, count = 0;
      async function refresh() {
        if (!live || pending || ctx.signal.aborted) return;
        pending = true;
        try {
          const r = await ctx.invoke("transcript", [token]);
          if (!live || ctx.signal.aborted) return;
          for (const line3 of r.lines.slice(count)) text.append(el("p", null, line3));
          count = r.lines.length;
          if (r.state === "finished") {
            textStop?.();
            status.textContent = count ? "Coo \u7684\u89E3\u724C" : "\u672C\u8F6E\u6CA1\u6709\u6536\u5230\u89E3\u724C\u539F\u6587\u3002";
          } else status.textContent = count ? "Coo \u6B63\u5728\u89E3\u724C\u2026" : "\u6B63\u5728\u7B49 Coo \u56DE\u5E94\u2026";
        } catch {
          status.textContent = "\u6682\u65F6\u65E0\u6CD5\u540C\u6B65\u89E3\u724C\uFF0C\u6B63\u5728\u91CD\u8BD5\u2026";
        } finally {
          pending = false;
        }
        if (++cycles >= 180) {
          textStop?.();
          status.textContent = "\u540C\u6B65\u5DF2\u6682\u505C\uFF0C\u53EF\u4ECE\u804A\u5929\u6216\u62BD\u724C\u5386\u53F2\u56DE\u770B\u3002";
        }
      }
      textStop = ctx.every(() => void refresh(), 750);
      void refresh();
    } catch {
      if (!live) return;
      status.textContent = "\u89E3\u724C\u8BF7\u6C42\u672A\u9001\u8FBE\uFF0C\u8BF7\u91CD\u8BD5\u3002";
      retry.hidden = false;
    }
  }
  if (o.existing) {
    if (entry.observation) displayAnswer(entry.observation);
    else if (single && CARD_MEANINGS[card.cardId])
      pair.append(button("\u548C Coo \u4E00\u8D77\u770B", "dt-quiet", "heart", () => void together()));
    if (entry.transcript?.length) {
      jump.hidden = false;
      status.textContent = "\u5F53\u65F6\u7684\u89E3\u724C";
      for (const line3 of entry.transcript) text.append(el("p", null, line3));
    }
  } else if (!o.practice) {
    if (o.together && single) void together();
    else void publish();
  }
  return () => {
    live = false;
    textStop?.();
    choiceStop?.();
  };
}

// src/webui/share.ts
function souvenir(v, entry) {
  const { cards, date, spread: spread2, observation } = entry;
  const single = cards.length === 1, card = cards[0];
  const title2 = single ? cardLabel(card) : SPREADS[spread2].nameZh;
  const pictures = cards.map(() => new Image());
  const wrap = el("div", "dt-scroll dt-share");
  const canvas = el("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const g = canvas.getContext("2d"), p = v.palette;
  const edit = el("div", "dt-share-edit");
  const note = el("textarea");
  note.rows = 2;
  note.placeholder = "\u5199\u4E00\u53E5\u60F3\u653E\u5728\u5361\u7247\u4E0A\u7684\u8BDD\uFF08\u9009\u586B\uFF09";
  note.maxLength = 36;
  note.setAttribute("aria-label", "\u7EAA\u5FF5\u5361\u7559\u8A00");
  const status = el("p", "dt-save-status");
  status.setAttribute("role", "status");
  let include = !!observation, loaded = false, disposed = false;
  const art = pictures[0];
  const pair = () => observation && include ? "\u6211\u9009\u4E86" + observation.user + "\uFF0CCoo \u9009\u4E86" + observation.coo : "";
  const text = () => [
    date + "  \xB7  " + title2,
    single ? "" : cards.map((c) => c.position.labelZh + " \xB7 " + cardLabel(c)).join("\n"),
    pair(),
    note.value.trim(),
    "\u2726  \u5854\u7F57\u7BB1\u5EAD  \xB7  Daily Tarot"
  ].filter(Boolean).join("\n");
  function paint() {
    g.fillStyle = p.sky;
    g.fillRect(0, 0, 1080, 1440);
    const wash = g.createRadialGradient(540, 620, 30, 540, 630, 800);
    wash.addColorStop(0, p.glow);
    wash.addColorStop(1, p.sky);
    g.fillStyle = wash;
    g.fillRect(0, 0, 1080, 1440);
    g.fillStyle = g.strokeStyle = p.accent;
    g.lineWidth = 2;
    g.strokeRect(44, 44, 992, 1352);
    g.lineWidth = 1;
    g.strokeRect(53, 53, 974, 1334);
    const circle2 = (x, y, r) => {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
    };
    g.save();
    g.translate(540, 600);
    g.globalAlpha = 0.48;
    for (const radius of [377, 425, 436]) circle2(0, 0, radius);
    for (let i = 0; i < 96; i++) {
      g.rotate(Math.PI / 48);
      g.beginPath();
      g.moveTo(0, 425);
      g.lineTo(0, i % 8 ? 411 : 395);
      g.stroke();
      if (i % 8 === 0) circle2(0, 382, 5);
    }
    g.restore();
    for (let i = 0; i < 125; i++) {
      const x = 65 + i * 421 % 941, y = 72 + i * i * 373 % 1294;
      if (Math.abs(x - 540) > 270) {
        g.globalAlpha = 0.42;
        circle2(x, y, i % 3 + 1);
      }
    }
    g.globalAlpha = 1;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const write = (str, y, size, color = p.ink, serif = false) => {
      g.fillStyle = color;
      g.font = (serif ? "600 " : "400 ") + size + "px " + (serif ? '"Songti SC", Georgia, serif' : '"PingFang SC", system-ui, sans-serif');
      g.fillText(str, 540, y, 888);
    };
    write("\u2726     D A I L Y    T A R O T     \u2726", 116, 28, p.accent, true);
    write(date.replaceAll("-", "  /  "), 185, 31, p.muted);
    if (loaded && single) {
      const h = 726, w = Math.min(474, h * art.naturalWidth / art.naturalHeight);
      g.save();
      g.translate(540, 600);
      if (card.orientation === "reversed") g.rotate(Math.PI);
      g.lineWidth = 3;
      g.strokeStyle = p.accent;
      g.strokeRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20);
      g.drawImage(art, -w / 2, -h / 2, w, h);
      g.restore();
    }
    if (loaded && !single) {
      const layout = SPREAD_LAYOUTS[spread2];
      const cols = 1 + Math.max(...layout.map(([x]) => x)) * 0.5;
      const rows = 1 + Math.max(...layout.map(([, y]) => y));
      const cellW = Math.min(905 / cols, 870 / rows * 0.85), cellH = Math.min(767 / rows, cellW * 2.25);
      const size = Math.min(24, cellW / 7.8, cellH * 0.103);
      const maxH = cellH - size * 2.7 - 16;
      for (const [i, c] of cards.entries()) {
        const [x, y] = layout[i], pic = pictures[i];
        const cx = 540 + (x * 0.5 - (cols - 1) / 2) * cellW;
        const cy = 596 + (y - (rows - 1) / 2) * cellH - size * 1.14;
        const ratio = pic.naturalWidth / pic.naturalHeight;
        const w = Math.min(cellW * 0.88, maxH * ratio), h = w / ratio;
        g.save();
        g.translate(cx, cy);
        if (c.orientation === "reversed") g.rotate(Math.PI);
        g.fillStyle = p.surface;
        g.fillRect(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10);
        g.strokeStyle = p.accent;
        g.lineWidth = 1.6;
        g.strokeRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8);
        g.drawImage(pic, -w / 2, -h / 2, w, h);
        g.restore();
        g.save();
        g.fillStyle = p.accent;
        g.font = "500 " + size + 'px "PingFang SC",system-ui,sans-serif';
        g.fillText(c.position.labelZh, cx, cy + h / 2 + size * 1.27, cellW * 0.94);
        g.fillStyle = p.ink;
        g.fillText(cardLabel(c), cx, cy + h / 2 + size * 2.45, cellW * 0.94);
        g.restore();
      }
    }
    write(title2, 1063, 57, p.ink, true);
    write(
      single ? pair() || card.keywords.join("   \xB7   ") : "\u2726   " + cards.length + "  \u5F20   \u2726",
      1144,
      36,
      p.accent
    );
    const words = Array.from(note.value.replace(/\s+/g, " ").trim());
    if (words.length) {
      const mid = words.length > 20 ? Math.ceil(words.length / 2) : words.length;
      write(words.slice(0, mid).join(""), 1220, 34);
      write(words.slice(mid).join(""), 1270, 34);
    }
    write("\u5854 \u7F57 \u7BB1 \u5EAD    \xB7    \u4EC5 \u4F9B \u81EA \u6211 \u89C2 \u5BDF", 1341, 23, p.muted);
  }
  function download() {
    try {
      const a = el("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "Daily-Tarot-" + date + "-" + (single ? card.cardId : spread2) + ".png";
      edit.append(a);
      a.click();
      a.remove();
      status.textContent = "\u5DF2\u8BF7\u6C42\u4FDD\u5B58\uFF0C\u8BF7\u67E5\u770B\u4E0B\u8F7D\u76EE\u5F55\u3002\u82E5\u6D4F\u89C8\u5668\u62E6\u622A\uFF0C\u53EF\u70B9\u300C\u590D\u5236\u56FE\u7247\u300D\u3002";
    } catch {
      status.textContent = "\u56FE\u7247\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u590D\u5236\u56FE\u7247\u3002";
    }
  }
  const save = button("\u4FDD\u5B58\u56FE\u7247", "dt-main", "download", () => {
    if (!v.ctx.saveImage) {
      download();
      return;
    }
    save.disabled = true;
    void v.ctx.saveImage(canvas).then((ok) => {
      status.textContent = ok ? "\u5DF2\u4FDD\u5B58\u7EAA\u5FF5\u5361\u3002" : "\u5DF2\u53D6\u6D88\u4FDD\u5B58\u3002";
    }).catch(() => {
      status.textContent = "\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u4F7F\u7528\u590D\u5236\u56FE\u7247\u6216\u590D\u5236\u6587\u6848\u3002";
    }).finally(() => {
      save.disabled = false;
    });
  });
  const copy = button("\u590D\u5236\u56FE\u7247", "", "copy", () => {
    try {
      const png = new Promise(
        (resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject())
      );
      void navigator.clipboard.write([new ClipboardItem({ "image/png": png })]).then(() => {
        status.textContent = "\u56FE\u7247\u5DF2\u590D\u5236\u3002";
      }).catch(() => {
        status.textContent = "\u6B64\u7A97\u53E3\u65E0\u6CD5\u590D\u5236\u56FE\u7247\uFF0C\u8BF7\u5C1D\u8BD5\u4FDD\u5B58\u56FE\u7247\u3002";
      });
    } catch {
      status.textContent = "\u6B64\u7A97\u53E3\u4E0D\u652F\u6301\u590D\u5236\u56FE\u7247\u3002";
    }
  });
  const plain = button("\u590D\u5236\u6587\u6848", "dt-quiet", "copy", async () => {
    try {
      await navigator.clipboard.writeText(text());
      status.textContent = "\u6587\u6848\u5DF2\u590D\u5236\u3002";
    } catch {
      const box = el("textarea");
      box.readOnly = true;
      box.value = text();
      status.replaceChildren(box);
      box.select();
    }
  });
  save.disabled = copy.disabled = true;
  edit.append(
    el("h4", null, "\u4F60\u7684\u7EAA\u5FF5\u5361"),
    el("p", null, "\u4EC5\u5BFC\u51FA\u9884\u89C8\u4E2D\u7684\u5185\u5BB9\u3002\u95EE\u9898\u3001\u6635\u79F0\u548C\u89E3\u724C\u539F\u6587\u4E0D\u4F1A\u653E\u8FDB\u5361\u7247\u3002")
  );
  if (observation) {
    const opt = toggle("\u5305\u542B\u53CC\u65B9\u9009\u62E9", true, (on) => {
      include = on;
      opt.setAttribute("aria-checked", String(on));
      paint();
    });
    edit.append(opt);
  }
  note.oninput = paint;
  edit.append(note, save, copy, plain, status);
  wrap.append(canvas, edit);
  v.modal.show("\u5236\u4F5C\u7EAA\u5FF5\u5361", wrap, "wide", () => {
    disposed = true;
  });
  paint();
  const edition = v.look.cardFace;
  void Promise.all(
    pictures.map(async (pic, i) => {
      pic.src = await v.ctx.cardImage(cards[i].cardId, edition);
      await pic.decode();
    })
  ).then(() => {
    if (disposed) return;
    loaded = true;
    paint();
    save.disabled = copy.disabled = false;
  }).catch(() => {
    status.textContent = "\u65E0\u6CD5\u8F7D\u5165\u724C\u56FE\uFF0C\u4ECD\u53EF\u590D\u5236\u6587\u6848\u3002";
  });
}

// src/webui/client.ts
function mountTable(ctx, options = {}) {
  const { signal } = ctx;
  let phase = "setup", spread2 = options.spread ?? "daily", question = options.question ?? "";
  let manual = !!options.spread && options.spread !== "daily";
  let practice = false, pair = false, viewingToday = false, busy = true, ready = false, generation = 0;
  let deal, cards = [], stopReading;
  let back;
  const root = el("div", "daily-tarot");
  const sky = el("canvas", "dt-sky");
  sky.setAttribute("aria-hidden", "true");
  const main = el("section", "dt-main-view");
  root.append(sky, main);
  ctx.root.append(root);
  const modal = new Modal(root, main, signal);
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const v = {
    ctx,
    root,
    modal,
    desk: { date: "", size: 78, preferences: PREFERENCES, week: [] },
    look: DEFAULT_APPEARANCE,
    palette: palette(DEFAULT_APPEARANCE.theme, "auto"),
    reduced: () => v.desk.preferences.motion === "calm" || v.desk.preferences.motion === "system" && media.matches,
    async refresh() {
      const desk = await ctx.invoke("desk");
      if (signal.aborted) return;
      v.desk = desk;
      if (desk.preview) practice = true;
      apply();
      render();
    },
    apply,
    async image(img) {
      const id = img.dataset.cardId, edition = v.look.cardFace;
      if (!id || img.dataset.edition === edition) return;
      try {
        const src = await ctx.cardImage(id, edition);
        if (!signal.aborted && v.look.cardFace === edition && img.dataset.cardId === id) {
          img.src = src;
          img.dataset.edition = edition;
        }
      } catch {
        if (!img.getAttribute("src")) img.alt = "\u724C\u56FE\u6682\u4E0D\u53EF\u7528";
      }
    },
    share: (entry) => souvenir(v, entry),
    detail: (id) => cardDetail(v, id),
    learn: (id, second) => academy(v, id, second),
    practiceSpread(id) {
      if (phase !== "setup" || busy || !ready) return false;
      manual = true;
      spread2 = id;
      practice = true;
      pair = false;
      modal.close();
      render();
      return true;
    }
  };
  const head = el("header", "dt-head");
  const brand = el("div", "dt-brand");
  const logo = el("i");
  logo.append(icon("mark"));
  brand.append(logo, el("strong", null, "\u5854\u7F57\u7BB1\u5EAD"), el("small", null, "DAILY TAROT"));
  const nav = el("nav", "dt-tools");
  nav.setAttribute("aria-label", "\u724C\u684C\u5DE5\u5177");
  const changeSpread = button("\u5207\u6362\u724C\u9635", "dt-nav dt-spread-nav", "fan", chooseSpread);
  changeSpread.setAttribute("aria-haspopup", "dialog");
  const lessons = button("\u5B66\u5854\u7F57", "dt-nav dt-learn-nav", "learn", () => v.learn());
  lessons.title = "\u8FDB\u5165\u5B66\u5854\u7F57 \xB7 4 \u7AE0 16 \u8BFE\u3001\u7EC3\u724C\u3001\u590D\u4E60\u548C\u672D\u8BB0";
  const historyButton = button("\u5386\u53F2", "dt-nav", "calendar", () => archive(v));
  nav.append(
    changeSpread,
    lessons,
    button("\u56FE\u9274", "dt-nav", "book", () => library(v)),
    historyButton,
    button("\u5916\u89C2", "dt-nav", "palette", () => customize(v)),
    button("\u8BBE\u7F6E", "dt-nav", "settings", () => customize(v, true))
  );
  const home = button("\u8FD4\u56DE\u724C\u684C", "dt-home", "back", returnHome);
  home.title = "\u8FD4\u56DE\u724C\u684C \xB7 Esc";
  home.setAttribute("aria-keyshortcuts", "Escape");
  head.append(brand, home, nav);
  if (options.close) head.append(button("\u5173\u95ED\u7BB1\u5EAD", "dt-icon dt-close", "close", options.close));
  const table = el("div", "dt-table");
  const intro = el("div", "dt-intro");
  const eyebrow = el("div", "dt-eyebrow"), date = el("span");
  eyebrow.append(el("i"), date, el("i"));
  const title2 = button("\u6BCF\u65E5\u4E00\u62BD", "dt-title", "chevron", chooseSpread);
  title2.setAttribute("aria-haspopup", "dialog");
  const ask = button("\u5199\u4E0B\u95EE\u9898", "dt-ask", "write", questionEditor);
  const modes = el("div", "dt-modes");
  const play = toggle("\u81EA\u7531\u7EC3\u4E60", false, (on) => {
    practice = on;
    render();
  });
  const coo = toggle("\u548C Coo \u4E00\u8D77\u770B", false, (on) => {
    pair = on;
    render();
  });
  modes.append(coo, play);
  const shortcuts = el("div", "dt-shortcuts");
  shortcuts.append(ask);
  intro.append(eyebrow, title2, shortcuts);
  const drawHead = el("div", "dt-draw-head");
  const resetButton = button("\u91CD\u65B0\u6D17\u724C", "dt-quiet", "back", () => reset());
  const progress = el("strong");
  const remaining = el("span");
  drawHead.append(resetButton, progress, remaining);
  const results = el("div", "dt-results");
  const finish = el("div", "dt-finish");
  const felt = el("div", "dt-felt");
  const surface = el("canvas", "dt-hand");
  const marks = el("div", "dt-cut-marks");
  const leftCount = el("span"), rightCount = el("span");
  marks.append(leftCount, rightCount);
  felt.append(surface, marks);
  const dock = el("div", "dt-dock");
  const hint = el("div", "dt-hint");
  hint.setAttribute("role", "status");
  const actions2 = el("div", "dt-controls");
  const shuffle = button("\u4E00\u952E\u6D17\u724C", "dt-quiet", "shuffle", () => void fan(true));
  const primary = button("\u5C55\u5F00\u9009\u724C", "dt-main", "fan", () => void fan(false));
  const cut2 = button("\u5207\u724C", "dt-quiet", "cut", () => hand.cutStart());
  const gather = button("\u6536\u62E2", "dt-quiet", "fan", () => {
    hand.gather();
    sound("drop");
  });
  const cancelCut = button("\u53D6\u6D88", "dt-quiet", void 0, () => hand.gather());
  const finishCut = button("\u5B8C\u6210\u5207\u724C", "dt-main", "check", () => hand.cutFinish());
  const cutSlider = el("input", "dt-range");
  cutSlider.type = "range";
  cutSlider.min = "1";
  cutSlider.setAttribute("aria-label", "\u5207\u724C\u4F4D\u7F6E");
  cutSlider.oninput = () => hand.setCut(Number(cutSlider.value));
  const counter = el("div", "dt-counter");
  counter.setAttribute("aria-live", "polite");
  const lock = button("\u67E5\u770B\u4ECA\u65E5\u724C", "dt-main", "moon", () => showToday());
  const tryAgain = button("\u91CD\u65B0\u8FDE\u63A5", "dt-main", "back", () => void reset());
  actions2.append(shuffle, gather, primary, cut2, cancelCut, cutSlider, finishCut, lock, tryAgain);
  dock.append(hint, actions2, counter, modes);
  table.append(intro, drawHead, results, finish, felt, dock);
  const foot = el("footer", "dt-foot");
  const meta = el("span");
  foot.append(meta, el("span", null, "\u4EC5\u4F9B\u81EA\u6211\u89C2\u5BDF\uFF0C\u8BF7\u52FF\u636E\u6B64\u505A\u91CD\u5927\u51B3\u5B9A\u3002"));
  const error = el("p", "dt-error");
  error.setAttribute("role", "alert");
  error.hidden = true;
  main.append(head, table, foot, error);
  const sound = makeSound(signal, () => v.desk.preferences.sounds);
  const hand = new Hand(surface, signal, {
    change: render,
    highlight,
    choose: (id, source) => void pick(id, source),
    sound,
    reduced: v.reduced
  });
  let lastSkin = "";
  const background = new ResizeObserver(() => paintSky(sky, v.palette, v.look.theme));
  background.observe(root);
  media.addEventListener("change", apply, { signal });
  signal.addEventListener(
    "abort",
    () => {
      stopReading?.();
      background.disconnect();
    },
    { once: true }
  );
  function apply() {
    const { theme, cardBack, cardFace } = v.look, { accent } = v.desk.preferences;
    const skin = [theme, cardBack, accent, cardFace].join(".");
    root.dataset.reduced = String(v.reduced());
    root.dataset.theme = theme;
    if (skin === lastSkin) return;
    lastSkin = skin;
    const colors = v.palette = palette(theme, accent);
    for (const [key, value] of Object.entries(colors))
      if (typeof value === "string") root.style.setProperty("--dt-" + key, value);
    root.dataset.light = String(colors.light);
    paintSky(sky, colors, theme);
    back = makeBack(colors, cardBack);
    hand.skin(back);
    for (const image of root.querySelectorAll("img[data-card-id]")) {
      if (!image.closest("details:not([open])") && (image.src || !image.closest(".dt-library")))
        void v.image(image);
    }
  }
  function chooseSpread() {
    if (busy || !ready) return;
    spreads(v, spread2, (id) => {
      if (id === spread2) {
        manual = true;
        return;
      }
      const switchTo = () => {
        manual = true;
        spread2 = id;
        if (phase === "setup") {
          if (hand.mode === "cut") hand.gather();
          render();
        } else void reset();
      };
      if (phase === "draw" && cards.length) {
        const body = el("div", "dt-scroll");
        const actions3 = el("div", "dt-actions");
        actions3.append(
          button("\u7EE7\u7EED\u62BD\u724C", "dt-quiet", "back", () => modal.close()),
          button("\u786E\u8BA4\u5207\u6362", "dt-main", "fan", () => {
            modal.close();
            switchTo();
          })
        );
        body.append(
          el("p", null, "\u5DF2\u7ECF\u7FFB\u5F00 " + cards.length + " \u5F20\u3002\u73B0\u5728\u5207\u6362\u4F1A\u7ED3\u675F\u8FD9\u4E00\u5C40\uFF0C\u672A\u5B8C\u6210\u7684\u724C\u9635\u4E0D\u4F1A\u5B58\u5165\u5386\u53F2\u3002"),
          actions3
        );
        modal.show("\u6362\u6210\u300C" + SPREADS[id].nameZh + "\u300D\uFF1F", body);
        return;
      }
      switchTo();
    });
  }
  async function returnHome() {
    if (phase !== "done" || busy || modal.open) return;
    if (viewingToday) {
      clearReading();
      render();
      const day = v.desk.date;
      void v.refresh().then(() => {
        if (!signal.aborted && phase === "setup" && !busy && day !== v.desk.date) void reset();
      }).catch(() => {
      });
    } else await reset();
    if (!signal.aborted && !modal.open) {
      (isLocked() ? felt.querySelector(".dt-locked") : title2)?.focus({
        preventScroll: true
      });
    }
  }
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || event.defaultPrevented || modal.open || phase !== "done" || !root.isConnected)
        return;
      if (event.target !== document.body && event.target instanceof Node && !root.contains(event.target))
        return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) void returnHome();
    },
    { signal }
  );
  function questionEditor() {
    const body = el("div", "dt-scroll dt-editor");
    const field = el("textarea");
    field.value = question;
    field.maxLength = 1e3;
    field.rows = 4;
    field.placeholder = "\u4F8B\u5982\uFF0C\u6211\u5728\u4E24\u4E2A\u9879\u76EE\u4E4B\u95F4\u72B9\u8C6B\uFF0C\u60F3\u7406\u6E05\u81EA\u5DF1\u7684\u9009\u62E9\u3002";
    field.setAttribute("aria-label", "\u60F3\u804A\u7684\u95EE\u9898");
    const note = el("p"), use = button("\u4F7F\u7528\u63A8\u8350\u724C\u9635", "dt-quiet");
    const done = button("\u786E\u8BA4", "dt-main", "check", () => {
      question = field.value.trim();
      if (!manual) spread2 = recommendSpread(question)?.spread ?? options.spread ?? "daily";
      modal.close();
      render();
    });
    use.onclick = () => {
      const recommended = recommendSpread(field.value);
      if (recommended) {
        spread2 = recommended.spread;
        manual = true;
        done.click();
      }
    };
    function suggest() {
      const r = recommendSpread(field.value);
      use.hidden = !r;
      note.textContent = r ? "\u63A8\u8350\u300C" + SPREADS[r.spread].nameZh + "\u300D\u3002" + r.reason : "\u53EF\u7559\u7A7A\u3002\u6B63\u5F0F\u62BD\u724C\u65F6\uFF0C\u95EE\u9898\u4F1A\u968F\u724C\u9635\u5B58\u5165\u672C\u673A\u6863\u6848\u5E76\u7528\u4E8E\u89E3\u724C\u3002";
    }
    field.oninput = suggest;
    suggest();
    const buttons = el("div", "dt-actions");
    buttons.append(use, done);
    body.append(field, note, buttons);
    modal.show("\u5199\u4E0B\u4F60\u7684\u95EE\u9898", body);
    field.focus();
  }
  function isLocked() {
    return !practice && spread2 === "daily" && Boolean(v.desk.today);
  }
  function render() {
    const idle = phase === "setup", drawing = phase === "draw", locked = idle && isLocked();
    const mixing = hand.mode === "mix", cutting = hand.mode === "cut";
    const spec = SPREADS[spread2];
    root.dataset.phase = phase;
    root.dataset.mode = hand.mode;
    brand.hidden = phase === "done";
    home.hidden = phase !== "done";
    intro.hidden = !idle;
    drawHead.hidden = !drawing;
    results.hidden = idle;
    finish.hidden = phase !== "done";
    felt.hidden = phase === "done";
    dock.hidden = phase === "done";
    surface.hidden = locked;
    hand.disabled = busy || locked || phase === "done";
    surface.tabIndex = hand.disabled ? -1 : 0;
    date.textContent = v.desk.preview ? "\u4F53\u9A8C\u7248  \xB7  \u81EA\u7531\u7EC3\u4E60  \xB7  \u4E0D\u5B58\u6863" : practice ? "\u81EA\u7531\u7EC3\u4E60  \xB7  \u4E0D\u5B58\u6863" : v.desk.date.replaceAll("-", "  /  ") + "     \xB7     " + spec.positions.length + " \u5F20";
    if (title2.getAttribute("aria-label") !== spec.nameZh) label(title2, spec.nameZh, "chevron");
    title2.title = "\u5207\u6362\u724C\u9635 \xB7 " + spec.use;
    if (ask.getAttribute("aria-label") !== (question || "\u5199\u4E0B\u95EE\u9898\uFF08\u53EF\u9009\uFF09"))
      label(ask, question || "\u5199\u4E0B\u95EE\u9898\uFF08\u53EF\u9009\uFF09", "write");
    shortcuts.hidden = ask.hidden = practice || locked;
    if (locked) {
      const c = v.desk.today.cards[0];
      let card = felt.querySelector(".dt-locked");
      if (!card) {
        card = button("\u67E5\u770B\u4ECA\u65E5\u724C", "dt-locked", void 0, showToday);
        card.replaceChildren();
        felt.append(card);
      }
      if (card.dataset.card !== c.cardId) {
        const img = el("img", "dt-face");
        img.alt = c.nameZh;
        img.dataset.cardId = c.cardId;
        img.dataset.orientation = c.orientation;
        card.dataset.card = c.cardId;
        card.setAttribute("aria-label", "\u67E5\u770B\u4ECA\u65E5\u724C \xB7 " + c.nameZh);
        card.replaceChildren(img, icon("book"));
        void v.image(img);
      }
    } else felt.querySelector(".dt-locked")?.remove();
    modes.hidden = !idle || cutting || !ready || !!v.desk.preview;
    historyButton.hidden = !!v.desk.preview;
    play.setAttribute("aria-checked", String(practice));
    coo.hidden = spread2 !== "daily" || practice || locked;
    coo.setAttribute("aria-checked", String(pair));
    marks.hidden = !cutting;
    if (cutting) {
      cutSlider.max = String(hand.order.length - 1);
      cutSlider.value = String(hand.cutAt);
      leftCount.textContent = hand.cutAt + " \u5F20";
      rightCount.textContent = hand.order.length - hand.cutAt + " \u5F20";
    }
    actions2.hidden = drawing;
    primary.hidden = cut2.hidden = !ready || cutting || locked;
    shuffle.hidden = primary.hidden || mixing;
    gather.hidden = primary.hidden || !mixing;
    lock.hidden = !locked || !ready;
    cancelCut.hidden = cutSlider.hidden = finishCut.hidden = !cutting;
    tryAgain.hidden = ready || busy;
    counter.hidden = !drawing;
    if (drawing) {
      progress.textContent = cards.length + 1 + " / " + spec.positions.length + "   \xB7   " + (spec.positions[cards.length]?.labelZh ?? "\u6210\u9635");
      remaining.textContent = "\u4F59 " + hand.available.length + " \u5F20";
      highlight();
    }
    const message = !ready ? busy ? "\u6B63\u5728\u51C6\u5907\u724C\u684C\u2026" : "\u724C\u684C\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5" : locked ? "\u4ECA\u5929\u5DF2\u7FFB\u5F00\u300C" + v.desk.today.cards[0].nameZh + "\u300D\uFF0C\u81EA\u7531\u7EC3\u4E60\u4E0D\u4F1A\u6539\u53D8\u5B83" : drawing ? "\u8F7B\u70B9\u4E00\u5F20\u724C\uFF0C\u6216\u6309\u4F4F\u5411\u4E0A\u62BD\u51FA" : cutting ? "\u62D6\u52A8\u6ED1\u6746\u6216\u5DE6\u53F3\u5212\u8FC7\u724C\u5806\uFF0C\u51B3\u5B9A\u4ECE\u54EA\u91CC\u5207\u5F00" : hand.mode === "weave" ? "\u6B63\u5728\u4EA4\u9519\u6D17\u724C\u2026" : mixing ? "\u7EE7\u7EED\u63C9\u6D17\uFF0C\u6216\u6536\u62E2\u724C\u5806  \xB7  \u5DF2\u6D17 " + hand.mixes + " \u6B21" : hand.mixes ? "\u5DF2\u6D17 " + hand.mixes + " \u6B21  \xB7  \u7EE7\u7EED\u62D6\u52A8\uFF0C\u6216\u5C55\u5F00\u9009\u724C" : "\u6309\u4F4F\u724C\u5806\u62D6\u52A8\uFF0C\u4EB2\u624B\u6D17\u724C";
    if (hint.textContent !== message) {
      hint.replaceChildren();
      if (idle && ready && !locked && !cutting && hand.mode !== "weave") hint.append(icon("touch"));
      hint.append(document.createTextNode(message));
    }
    surface.setAttribute(
      "aria-label",
      message + (drawing ? "\u3002\u5DE6\u53F3\u65B9\u5411\u952E\u9009\u724C\uFF0CHome \u548C End \u8DF3\u5230\u4E24\u7AEF\uFF0C\u56DE\u8F66\u7FFB\u724C\u3002" : "\u3002\u53EF\u7528\u65B9\u5411\u952E\u6216\u56DE\u8F66\u3002")
    );
    for (const b of [
      ask,
      changeSpread,
      title2,
      play,
      coo,
      shuffle,
      primary,
      cut2,
      gather,
      cancelCut,
      cutSlider,
      finishCut,
      resetButton,
      home,
      lock
    ])
      b.disabled = busy;
    if (!ready) changeSpread.disabled = title2.disabled = true;
    meta.textContent = (v.desk.size === 78 ? "\u97E6\u7279\u5168\u724C" : "\u5927\u963F\u5361\u7EB3") + "  \xB7  " + v.desk.size + " \u5F20";
  }
  function highlight() {
    const available = hand.available;
    const index = available.indexOf(hand.selected);
    counter.textContent = index < 0 ? "\u6CBF\u724C\u8FB9\u79FB\u52A8\uFF0C\u9009\u4E2D\u7684\u724C\u4F1A\u62AC\u8D77" : "\u7B2C " + (index + 1) + " / " + available.length + " \u5F20";
  }
  function report(e) {
    error.hidden = false;
    error.textContent = e instanceof Error ? e.message : "\u724C\u684C\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u3002";
  }
  function clearReading() {
    stopReading?.();
    stopReading = void 0;
    error.hidden = true;
    phase = "setup";
    viewingToday = false;
    table.scrollTop = 0;
    results.replaceChildren();
    finish.replaceChildren();
  }
  async function reset() {
    if (phase === "done") question = "";
    const id = ++generation;
    clearReading();
    ready = false;
    busy = true;
    cards = [];
    deal = void 0;
    hand.reset(v.desk.size);
    render();
    try {
      await v.refresh();
      if (signal.aborted || id !== generation) return;
      deal = await ctx.invoke("shuffle", [spread2, ""]);
      if (signal.aborted || id !== generation) return;
      ready = true;
      hand.reset(deal.size);
    } catch (e) {
      report(e);
    } finally {
      if (!signal.aborted && id === generation) {
        busy = false;
        render();
      }
    }
  }
  async function fan(auto) {
    if (!deal || busy || !ready || isLocked()) return;
    busy = true;
    error.hidden = true;
    render();
    try {
      if (auto) await hand.auto();
      else if (hand.mode === "mix") hand.gather();
      if (signal.aborted) return;
      const plan = { order: hand.order, spread: spread2, practice, question: practice ? "" : question };
      const r = await ctx.invoke("arrange", [deal.token, plan]);
      if (signal.aborted) return;
      Object.assign(deal, r);
      phase = "draw";
      slots(results, spread2);
      render();
      hand.resize();
      hand.spread();
      sound("drop");
    } catch (e) {
      ready = false;
      report(e);
    } finally {
      busy = false;
      render();
    }
  }
  function complete(entry, existing = false) {
    viewingToday = existing;
    phase = "done";
    render();
    stopReading = readingPanel(v, results, finish, {
      entry,
      practice,
      together: pair,
      existing,
      token: existing ? void 0 : deal?.token,
      reset: () => void returnHome()
    });
  }
  function showToday() {
    if (busy || phase !== "setup" || !v.desk.today) return;
    const entry = v.desk.today;
    slots(results, "daily");
    complete(entry, true);
    void reveal(v, results, entry.cards[0], back);
  }
  async function pick(id, source) {
    if (!deal || busy || phase !== "draw") return;
    busy = true;
    error.hidden = true;
    render();
    try {
      const { card, complete: done } = await ctx.invoke("reveal", [
        deal.token,
        id
      ]);
      if (signal.aborted) return;
      if (card.position.index !== cards.length) throw new Error("\u724C\u4F4D\u4E0D\u540C\u6B65\uFF0C\u8BF7\u91CD\u65B0\u6D17\u724C\u3002");
      cards.push(card);
      hand.remove(id);
      if (done) {
        phase = "done";
        render();
      }
      await reveal(v, results, card, back, source);
      if (signal.aborted) return;
      if (done) complete({ date: deal.date, spread: spread2, cards, question: practice ? void 0 : question });
      else sound("drop");
    } catch (e) {
      hand.stopLift();
      report(e);
    } finally {
      if (!signal.aborted) {
        busy = false;
        render();
      }
    }
  }
  apply();
  ctx.watchAppearance((look) => {
    v.look = look;
    apply();
  });
  void reset().then(() => {
    if (!signal.aborted && options.study && ready && !modal.open) v.learn();
  });
  ctx.every(() => {
    if (phase !== "setup" || busy || modal.open || document.hidden) return;
    const day = v.desk.date;
    void v.refresh().then(() => {
      if (!signal.aborted && !busy && phase === "setup" && (day !== v.desk.date || v.desk.size !== deal?.size))
        void reset();
    }).catch(() => {
    });
  }, 6e4);
}
function mount(ctx) {
  const images = /* @__PURE__ */ new Map();
  const urls = /* @__PURE__ */ new Set();
  ctx.signal.addEventListener(
    "abort",
    () => {
      for (const url of urls) URL.revokeObjectURL(url);
    },
    { once: true }
  );
  mountTable({
    root: ctx.root,
    signal: ctx.signal,
    invoke: (method, args) => ctx.invoke(method, args),
    cardImage(id, face2) {
      const key = `${face2}/${id}`;
      let pending = images.get(key);
      if (!pending) {
        pending = ctx.invokeBinary("card-image", [id, face2]).then((blob) => {
          if (ctx.signal.aborted) throw new Error("Panel closed");
          const url = URL.createObjectURL(blob);
          urls.add(url);
          return url;
        }).catch((error) => {
          images.delete(key);
          throw error;
        });
        images.set(key, pending);
      }
      return pending;
    },
    every(callback, ms) {
      const timer = ctx.interval(callback, ms);
      return () => timer.dispose();
    },
    watchAppearance(callback) {
      const refresh = async () => {
        try {
          const settings = await ctx.invoke("settings");
          if (!ctx.signal.aborted) callback(settings);
        } catch {
        }
      };
      void refresh();
      ctx.interval(() => {
        void refresh();
      }, 2e3);
    }
  });
}
function mountGuide(ctx) {
  const box = el("section", "daily-tarot dt-guide");
  box.append(el("h2", null, "\u5854\u7F57\u7BB1\u5EAD \xB7 \u4F7F\u7528\u624B\u518C"));
  for (const [title2, content] of [
    [
      "\u5F00\u59CB",
      "\u8BF4\u300C\u4ECA\u65E5\u5854\u7F57\u300D\u6216\u300C\u6253\u5F00\u4E8C\u9009\u4E00\u5854\u7F57\u7BB1\u5EAD\u300D\u3002\u70B9\u4E0A\u65B9\u300C\u5207\u6362\u724C\u9635\u300D\u6216\u724C\u9635\u540D\u53EF\u9009\u62E9 16 \u79CD\u724C\u9635\uFF0C\u4E5F\u53EF\u4EE5\u5199\u4E0B\u95EE\u9898\uFF0C\u67E5\u770B\u63A8\u8350\u3002"
    ],
    [
      "\u5B66\u5854\u7F57",
      "\u8BF4\u300C\u5B66\u5854\u7F57\u300D\u6216\u70B9\u724C\u684C\u4E0A\u65B9\u7684\u300C\u5B66\u5854\u7F57\u300D\u300216 \u8282\u8BFE\u90FD\u5148\u8BA9\u4F60\u770B\u56FE\uFF0C\u518D\u6362\u724C\u8BD5\u4E00\u6B21\u3002\u7EC3\u724C\u6709 78 \u5F20\u72EC\u7ACB\u9898\u76EE\uFF0C\u53EF\u4EE5\u653E\u5927\u3001\u540C\u724C\u6362\u4F4D\u3001\u505A\u672D\u8BB0\u548C\u8DE8\u5929\u590D\u4E60\u3002"
    ],
    [
      "\u8BF7 Coo \u8FFD\u95EE",
      "\u6BCF\u6B21\u5148\u9884\u89C8\uFF0C\u9ED8\u8BA4\u53EA\u53D1\u724C\u4E0E\u9898\u76EE\u3002\u81EA\u613F\u52FE\u9009\u624D\u9644\u4E0A\u672C\u6B21\u56DE\u7B54\u3002\u4E3B\u804A\u5929\u662F\u5426\u51FA\u58F0\u53D6\u51B3\u4E8E\u684C\u5BA0\u8BED\u97F3\u8BBE\u7F6E\u3002\u300C\u672C\u673A\u6717\u8BFB\u300D\u4EC5\u4F7F\u7528\u8BBE\u5907\u7684\u672C\u5730\u4E2D\u6587\u97F3\u8272\u3002"
    ],
    ["\u6D17\u724C", "\u5728\u724C\u5806\u4E0A\u6309\u4F4F\u62D6\u52A8\uFF0C\u7EE7\u7EED\u63C9\u6D17\u5230\u6EE1\u610F\uFF0C\u6536\u62E2\u3001\u5207\u724C\u6216\u76F4\u63A5\u5C55\u5F00\u3002\u70B9\u51FB\u4E00\u952E\u6D17\u724C\u53EF\u4EE5\u5FEB\u901F\u5F00\u5C40\u3002"],
    [
      "\u62BD\u724C",
      "\u6574\u526F\u724C\u5728\u4E0B\u65B9\u4E00\u6B21\u644A\u5F00\u3002\u6CBF\u724C\u8FB9\u79FB\u52A8\uFF0C\u8F7B\u70B9\u6216\u5411\u4E0A\u62BD\u51FA\u3002\u4E5F\u53EF\u805A\u7126\u724C\u5806\u540E\u7528\u5DE6\u53F3\u65B9\u5411\u952E\u3001Home \u548C End \u5B9A\u4F4D\uFF0C\u56DE\u8F66\u7FFB\u724C\u3002\u62BD\u5B8C\u5373\u53EF\u770B\u753B\u9762\u548C\u6B63\u9006\u4F4D\u8BE6\u89E3\u3002\u5355\u724C\u70B9\u56FE\u653E\u5927\uFF0C\u591A\u724C\u70B9\u4E0D\u540C\u7684\u724C\u5207\u6362\u8BE6\u89E3\u3002"
    ],
    [
      "\u4E00\u8D77\u770B",
      "\u6BCF\u65E5\u4E00\u62BD\u53EF\u9009\u201C\u548C Coo \u4E00\u8D77\u770B\u201D\u3002\u5404\u81EA\u9009\u4E00\u5904\u7EC6\u8282\uFF0C\u7B49\u53CC\u65B9\u90FD\u9009\u597D\u624D\u63ED\u6653\u3002\u6CA1\u6536\u5230\u56DE\u5E94\u53EF\u4EE5\u8DF3\u8FC7\u3002\u81EA\u7531\u7EC3\u4E60\u4E0D\u8BB0\u5165\u5386\u53F2\uFF0C\u4E0D\u4F1A\u8BF7\u6C42 Coo \u89E3\u724C\u3002"
    ],
    [
      "\u56DE\u770B\u4E0E\u5206\u4EAB",
      "\u89E3\u724C\u9875\u5DE6\u4E0A\u89D2\u53EF\u300C\u8FD4\u56DE\u724C\u684C\u300D\uFF0C\u4E5F\u53EF\u6309 Esc\u3002\u5386\u53F2\u4E2D\u53EF\u67E5\u6700\u8FD1\u4E03\u5929\u3001\u6574\u6708\u6216\u6307\u5B9A\u65E5\u671F\u3002\u6BCF\u65E5\u724C\u53EF\u7559\u4E00\u53E5\u672C\u673A\u968F\u8BB0\u3002\u6BCF\u79CD\u724C\u9635\u90FD\u53EF\u751F\u6210\u7EAA\u5FF5\u5361\uFF0C\u53EA\u5305\u542B\u9884\u89C8\u4E2D\u7684\u5185\u5BB9\u3002"
    ],
    [
      "\u6BCF\u65E5\u9080\u7EA6",
      "\u5728\u8BBE\u7F6E\u91CC\u5F00\u542F\u5E76\u9009\u65F6\u95F4\u3002\u5230\u4E86\u65F6\u95F4\u3001\u5F53\u5929\u5C1A\u672A\u62BD\u724C\u65F6\uFF0C\u968F\u4E0B\u6B21\u4EA4\u6D41\u9080\u8BF7\u4E00\u6B21\u3002\u56DE\u590D\u300C\u4ECA\u65E5\u5854\u7F57\u300D\u5373\u53EF\uFF0C\u5FFD\u7565\u4E5F\u4E0D\u4F1A\u4EE3\u62BD\u3002"
    ]
  ])
    box.append(el("h3", null, title2), el("p", null, content));
  box.append(el("small", null, "\u5854\u7F57\u4EC5\u4F9B\u81EA\u6211\u89C2\u5BDF\uFF0C\u8BF7\u52FF\u636E\u6B64\u505A\u91CD\u5927\u51B3\u5B9A\u3002"));
  ctx.root.append(box);
}
var client_default = {
  panels: { "tarot-table": { mount }, "tarot-guide": { mount: mountGuide } }
};
export {
  client_default as default,
  mountTable
};
