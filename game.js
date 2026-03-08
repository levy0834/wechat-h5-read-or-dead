(() => {
  "use strict";

  const STORAGE_KEY = "read_or_dead_best_score_v1";
  const PRESSURE_KEYS = ["boss", "partner", "family", "group"];
  const PRESSURE_LABELS = {
    boss: "老板怒气",
    partner: "对象怀疑",
    family: "家族催命",
    group: "群聊热度"
  };

  const MESSAGES = [
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "王总",
      emotion: "催命",
      text: "10 分钟后开会，先把结论发我。",
      action: "reply",
      pressureKey: "boss",
      hint: "工作消息通常不等人。",
      ambiguity: 0
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "项目总监林姐",
      emotion: "冷静",
      text: "你先忙完手头，晚点给我一个版本就行。",
      action: "ignore",
      pressureKey: "boss",
      hint: "对方明确说了晚点。",
      ambiguity: 0
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "王总",
      emotion: "高压",
      text: "客户在群里问你了，马上回。",
      action: "reply",
      pressureKey: "boss",
      hint: "被点名时别潜水。",
      ambiguity: 0
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "人事小田",
      emotion: "提醒",
      text: "月底考勤记得补，我先提醒你一下。",
      action: "ignore",
      pressureKey: "boss",
      hint: "提醒类可以先记下。",
      ambiguity: 1
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "王总",
      emotion: "问号",
      text: "在吗？",
      action: "reply",
      pressureKey: "boss",
      hint: "老板的“在吗”风险高。",
      ambiguity: 2
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "财务周姐",
      emotion: "流程",
      text: "报销单我下午统一看，你先不用催。",
      action: "ignore",
      pressureKey: "boss",
      hint: "已说明时间点。",
      ambiguity: 0
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "产品总监",
      emotion: "加急",
      text: "首页文案临时改了，5 分钟内确认。",
      action: "reply",
      pressureKey: "boss",
      hint: "涉及线上改动，优先回。",
      ambiguity: 0
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "王总",
      emotion: "观察",
      text: "收到的话给个表情就行。",
      action: "reply",
      pressureKey: "boss",
      hint: "明确索要反馈。",
      ambiguity: 1
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "运营主管",
      emotion: "随手",
      text: "这个案例你有空看下，明天聊。",
      action: "ignore",
      pressureKey: "boss",
      hint: "明天聊，先别打断节奏。",
      ambiguity: 1
    },
    {
      senderType: "boss",
      senderLabel: "老板",
      senderName: "王总",
      emotion: "追问",
      text: "到哪了？",
      action: "reply",
      pressureKey: "boss",
      hint: "进度追问一般要立刻响应。",
      ambiguity: 2
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "委屈",
      text: "你今天是不是又要加班到很晚？",
      action: "reply",
      pressureKey: "partner",
      hint: "情绪类问题别已读。",
      ambiguity: 1
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "平静",
      text: "我先去洗澡啦，你忙完再说。",
      action: "ignore",
      pressureKey: "partner",
      hint: "对方给了缓冲时间。",
      ambiguity: 0
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "危险",
      text: "你刚朋友圈点赞了别人，挺快的哈。",
      action: "reply",
      pressureKey: "partner",
      hint: "这是送命题，拖不得。",
      ambiguity: 0
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "随口",
      text: "晚饭我点了你爱吃的，回来热一下。",
      action: "ignore",
      pressureKey: "partner",
      hint: "通知型消息可稍后回。",
      ambiguity: 1
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "问号",
      text: "你看我这句“没事”像没事吗？",
      action: "reply",
      pressureKey: "partner",
      hint: "“没事”常常不是没事。",
      ambiguity: 2
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "体贴",
      text: "路上注意安全，我先开会。",
      action: "ignore",
      pressureKey: "partner",
      hint: "对方主动结束对话。",
      ambiguity: 0
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "质疑",
      text: "消息发你 20 分钟了，你看到了吧？",
      action: "reply",
      pressureKey: "partner",
      hint: "被点“已读”时要秒回。",
      ambiguity: 0
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "安排",
      text: "周末见爸妈我来定餐厅，你不用操心。",
      action: "ignore",
      pressureKey: "partner",
      hint: "明确不需要立刻动作。",
      ambiguity: 1
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "危险",
      text: "你现在方便语音吗？",
      action: "reply",
      pressureKey: "partner",
      hint: "语音邀约通常不该冷处理。",
      ambiguity: 1
    },
    {
      senderType: "partner",
      senderLabel: "对象",
      senderName: "小鹿",
      emotion: "模糊",
      text: "行。",
      action: "reply",
      pressureKey: "partner",
      hint: "单字回复通常有情绪。",
      ambiguity: 2
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "妈妈",
      emotion: "催促",
      text: "到家给我回个“到”字。",
      action: "reply",
      pressureKey: "family",
      hint: "家人关心类优先回复。",
      ambiguity: 0
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "二姨",
      emotion: "分享",
      text: "我刚发了养生视频，你有空再看。",
      action: "ignore",
      pressureKey: "family",
      hint: "“有空再看”可先放。",
      ambiguity: 0
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "爸爸",
      emotion: "实事",
      text: "燃气费我先帮你交了，你回头转我就行。",
      action: "reply",
      pressureKey: "family",
      hint: "涉及钱和人情，最好立回。",
      ambiguity: 1
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "妈妈",
      emotion: "温和",
      text: "周末有空就回来吃饭，没空也没事。",
      action: "ignore",
      pressureKey: "family",
      hint: "语气给了回旋空间。",
      ambiguity: 1
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "奶奶",
      emotion: "关心",
      text: "最近咳嗽还好吗？",
      action: "reply",
      pressureKey: "family",
      hint: "健康关心别晾着。",
      ambiguity: 0
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "表哥",
      emotion: "群发",
      text: "家族群晚上 8 点抢红包，记得来。",
      action: "ignore",
      pressureKey: "family",
      hint: "娱乐通知优先级不高。",
      ambiguity: 0
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "妈妈",
      emotion: "焦急",
      text: "你电话怎么打不通？",
      action: "reply",
      pressureKey: "family",
      hint: "焦急问句通常要马上回。",
      ambiguity: 0
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "舅舅",
      emotion: "闲聊",
      text: "下次来我这边钓鱼，记得提前说。",
      action: "ignore",
      pressureKey: "family",
      hint: "预约型闲聊不急。",
      ambiguity: 1
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "妈妈",
      emotion: "追问",
      text: "你是不是又没吃晚饭？",
      action: "reply",
      pressureKey: "family",
      hint: "被点生活习惯，立回最稳。",
      ambiguity: 1
    },
    {
      senderType: "family",
      senderLabel: "家人",
      senderName: "家族群@你",
      emotion: "模糊",
      text: "在吗？帮个忙。",
      action: "reply",
      pressureKey: "family",
      hint: "家族@通常是任务。",
      ambiguity: 2
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "摸鱼群",
      emotion: "起哄",
      text: "快投票！就差你一个了。",
      action: "reply",
      pressureKey: "group",
      hint: "明确点名协作，回一下更稳。",
      ambiguity: 1
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "大学宿舍群",
      emotion: "闲聊",
      text: "哈哈哈哈哈。",
      action: "ignore",
      pressureKey: "group",
      hint: "纯情绪刷屏可放过。",
      ambiguity: 0
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "项目协作群",
      emotion: "任务",
      text: "@你 文档权限开一下。",
      action: "reply",
      pressureKey: "group",
      hint: "工作群@你基本必回。",
      ambiguity: 0
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "同事八卦群",
      emotion: "八卦",
      text: "你看这瓜熟不熟？",
      action: "ignore",
      pressureKey: "group",
      hint: "吃瓜不是刚需。",
      ambiguity: 1
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "球搭子群",
      emotion: "约局",
      text: "今晚 9 点缺一人，你来不来？",
      action: "reply",
      pressureKey: "group",
      hint: "出席确认一般要及时。",
      ambiguity: 1
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "邻里群",
      emotion: "通知",
      text: "明天停水通知，详见公告。",
      action: "ignore",
      pressureKey: "group",
      hint: "公告已给出，不用立即互动。",
      ambiguity: 0
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "游戏开黑群",
      emotion: "催促",
      text: "人齐了，就等你上号。",
      action: "reply",
      pressureKey: "group",
      hint: "全队等你时别潜水。",
      ambiguity: 0
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "同学群",
      emotion: "投票",
      text: "谁能帮转下问卷，感谢老铁。",
      action: "ignore",
      pressureKey: "group",
      hint: "非定向请求可稍后处理。",
      ambiguity: 1
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "项目协作群",
      emotion: "模糊",
      text: "有人吗？",
      action: "reply",
      pressureKey: "group",
      hint: "协作群里的“有人吗”常带任务。",
      ambiguity: 2
    },
    {
      senderType: "group",
      senderLabel: "群友",
      senderName: "摸鱼群",
      emotion: "刷屏",
      text: "[动画表情 x 6]",
      action: "ignore",
      pressureKey: "group",
      hint: "高频表情多半无需接话。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "快递员小周",
      emotion: "着急",
      text: "你快递到楼下了，方便下来拿吗？",
      action: "reply",
      pressureKey: "family",
      hint: "即时配送消息建议秒回。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "驿站通知",
      emotion: "系统",
      text: "包裹已入库，取件码 4431，24 小时内领取。",
      action: "ignore",
      pressureKey: "family",
      hint: "系统通知可稍后再处理。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "外卖骑手",
      emotion: "等待",
      text: "门禁进不去，麻烦开一下。",
      action: "reply",
      pressureKey: "family",
      hint: "对方在楼下等，优先响应。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "同城跑腿",
      emotion: "促销",
      text: "新用户首单减 18，今天最后一天。",
      action: "ignore",
      pressureKey: "group",
      hint: "促销信息通常不急。",
      ambiguity: 1
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "快递员老何",
      emotion: "核对",
      text: "你尾号填错了？我这边联系不上。",
      action: "reply",
      pressureKey: "family",
      hint: "信息错误会影响收件。",
      ambiguity: 1
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "驿站小程序",
      emotion: "提醒",
      text: "超时未取将收保管费。",
      action: "reply",
      pressureKey: "family",
      hint: "涉及额外成本，最好马上确认。",
      ambiguity: 1
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "外卖骑手",
      emotion: "礼貌",
      text: "已送达，祝用餐愉快。",
      action: "ignore",
      pressureKey: "group",
      hint: "服务结束通知可不急。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "快递员小周",
      emotion: "模糊",
      text: "在吗？",
      action: "reply",
      pressureKey: "family",
      hint: "快递员“在吗”通常就在门口。",
      ambiguity: 2
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "配送平台",
      emotion: "活动",
      text: "周末免配送费，快来下单。",
      action: "ignore",
      pressureKey: "group",
      hint: "活动类信息不必秒回。",
      ambiguity: 0
    },
    {
      senderType: "courier",
      senderLabel: "快递",
      senderName: "跑腿小哥",
      emotion: "追问",
      text: "放前台还是门口？",
      action: "reply",
      pressureKey: "family",
      hint: "需要你做决策。",
      ambiguity: 1
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "未知联系人",
      emotion: "神秘",
      text: "你好，方便加个微信吗？",
      action: "ignore",
      pressureKey: "group",
      hint: "陌生搭讪先别理。",
      ambiguity: 0
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "本地同城",
      emotion: "试探",
      text: "你是刚才打车那位吗？",
      action: "reply",
      pressureKey: "group",
      hint: "可能涉及行程核对。",
      ambiguity: 1
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "理财顾问",
      emotion: "营销",
      text: "老师，黄金行情了解一下？",
      action: "ignore",
      pressureKey: "group",
      hint: "典型推销可忽略。",
      ambiguity: 0
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "未知联系人",
      emotion: "求助",
      text: "请问这是张涛吗？我捡到你工牌。",
      action: "reply",
      pressureKey: "group",
      hint: "可能是正经求助。",
      ambiguity: 2
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "课程顾问",
      emotion: "促销",
      text: "最后 3 个名额，今晚报名立减。",
      action: "ignore",
      pressureKey: "group",
      hint: "倒计时促销常见套路。",
      ambiguity: 1
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "小区物业",
      emotion: "通知",
      text: "您家门口监控异常，看到请联系值班室。",
      action: "reply",
      pressureKey: "family",
      hint: "安全类消息优先确认。",
      ambiguity: 1
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "未知号码",
      emotion: "模糊",
      text: "方便回个电话吗？",
      action: "reply",
      pressureKey: "group",
      hint: "模糊但可能有正事。",
      ambiguity: 2
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "兼职推荐",
      emotion: "广告",
      text: "在家日入 800，想了解回复 1。",
      action: "ignore",
      pressureKey: "group",
      hint: "高收益口号多半是广告。",
      ambiguity: 0
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "号码认证服务",
      emotion: "安全",
      text: "验证码 648231，5 分钟内有效。",
      action: "reply",
      pressureKey: "group",
      hint: "你若刚操作过，需快速确认来源。",
      ambiguity: 2
    },
    {
      senderType: "stranger",
      senderLabel: "陌生人",
      senderName: "未知联系人",
      emotion: "问号",
      text: "在不在？",
      action: "ignore",
      pressureKey: "group",
      hint: "陌生人模糊问候优先忽略。",
      ambiguity: 2
    }
  ];

  const ui = {
    startScreen: document.getElementById("startScreen"),
    gameScreen: document.getElementById("gameScreen"),
    overScreen: document.getElementById("overScreen"),
    bestScoreText: document.getElementById("bestScoreText"),
    startBtn: document.getElementById("startBtn"),
    scoreText: document.getElementById("scoreText"),
    comboText: document.getElementById("comboText"),
    roundText: document.getElementById("roundText"),
    timerFill: document.getElementById("timerFill"),
    timerText: document.getElementById("timerText"),
    senderTag: document.getElementById("senderTag"),
    emotionTag: document.getElementById("emotionTag"),
    senderName: document.getElementById("senderName"),
    messageText: document.getElementById("messageText"),
    hintLine: document.getElementById("hintLine"),
    replyBtn: document.getElementById("replyBtn"),
    ignoreBtn: document.getElementById("ignoreBtn"),
    stressBoss: document.getElementById("stressBoss"),
    stressPartner: document.getElementById("stressPartner"),
    stressFamily: document.getElementById("stressFamily"),
    stressGroup: document.getElementById("stressGroup"),
    stressBossText: document.getElementById("stressBossText"),
    stressPartnerText: document.getElementById("stressPartnerText"),
    stressFamilyText: document.getElementById("stressFamilyText"),
    stressGroupText: document.getElementById("stressGroupText"),
    finalTitle: document.getElementById("finalTitle"),
    overCause: document.getElementById("overCause"),
    finalScore: document.getElementById("finalScore"),
    finalRounds: document.getElementById("finalRounds"),
    finalCombo: document.getElementById("finalCombo"),
    finalRank: document.getElementById("finalRank"),
    shareText: document.getElementById("shareText"),
    copyBtn: document.getElementById("copyBtn"),
    copyTip: document.getElementById("copyTip"),
    restartBtn: document.getElementById("restartBtn"),
    backBtn: document.getElementById("backBtn"),
    stressWraps: {
      boss: document.querySelector('[data-meter="boss"]'),
      partner: document.querySelector('[data-meter="partner"]'),
      family: document.querySelector('[data-meter="family"]'),
      group: document.querySelector('[data-meter="group"]')
    }
  };

  const stressFillNodes = {
    boss: ui.stressBoss,
    partner: ui.stressPartner,
    family: ui.stressFamily,
    group: ui.stressGroup
  };

  const stressTextNodes = {
    boss: ui.stressBossText,
    partner: ui.stressPartnerText,
    family: ui.stressFamilyText,
    group: ui.stressGroupText
  };

  const sharedState = {
    running: false,
    actionLocked: false,
    score: 0,
    combo: 0,
    bestCombo: 0,
    rounds: 0,
    timeLimitMs: 1600,
    deadlineMs: 0,
    currentMessage: null,
    lastMessageText: "",
    pressures: {
      boss: 12,
      partner: 12,
      family: 12,
      group: 12
    },
    defeatedBy: "",
    rafId: 0,
    nextRoundTimer: 0
  };

  let bestScore = loadBestScore();
  renderBestScore();
  bindEvents();

  function bindEvents() {
    ui.startBtn.addEventListener("click", startGame);
    ui.restartBtn.addEventListener("click", startGame);
    ui.backBtn.addEventListener("click", backToStart);
    ui.replyBtn.addEventListener("click", () => resolveChoice("reply"));
    ui.ignoreBtn.addEventListener("click", () => resolveChoice("ignore"));
    ui.copyBtn.addEventListener("click", copyShareText);

    window.addEventListener("keydown", (event) => {
      if (!sharedState.running || sharedState.actionLocked) {
        return;
      }
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        resolveChoice("reply");
      }
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "l") {
        resolveChoice("ignore");
      }
    });
  }

  function startGame() {
    cancelAnimationFrame(sharedState.rafId);
    clearTimeout(sharedState.nextRoundTimer);

    sharedState.running = true;
    sharedState.actionLocked = false;
    sharedState.score = 0;
    sharedState.combo = 0;
    sharedState.bestCombo = 0;
    sharedState.rounds = 0;
    sharedState.timeLimitMs = 1600;
    sharedState.deadlineMs = 0;
    sharedState.currentMessage = null;
    sharedState.lastMessageText = "";
    sharedState.pressures = { boss: 12, partner: 12, family: 12, group: 12 };
    sharedState.defeatedBy = "";

    ui.copyTip.textContent = "复制后发群里，看看谁更会拿捏。";
    toggleScreen("game");
    renderHud();
    renderTimer(1, sharedState.timeLimitMs / 1000);
    nextRound();
  }

  function backToStart() {
    cancelAnimationFrame(sharedState.rafId);
    clearTimeout(sharedState.nextRoundTimer);
    sharedState.running = false;
    sharedState.actionLocked = true;
    toggleScreen("start");
    renderBestScore();
  }

  function nextRound() {
    if (!sharedState.running) {
      return;
    }

    sharedState.currentMessage = pickMessage();
    sharedState.timeLimitMs = calcTimeLimit(sharedState.rounds);
    sharedState.deadlineMs = performance.now() + sharedState.timeLimitMs;
    sharedState.actionLocked = false;

    renderMessage(sharedState.currentMessage);
    renderHud();
    tickTimer();
  }

  function tickTimer() {
    cancelAnimationFrame(sharedState.rafId);

    const loop = () => {
      if (!sharedState.running || sharedState.actionLocked) {
        return;
      }
      const remainMs = sharedState.deadlineMs - performance.now();
      if (remainMs <= 0) {
        renderTimer(0, 0);
        resolveChoice("timeout");
        return;
      }

      const ratio = remainMs / sharedState.timeLimitMs;
      renderTimer(ratio, remainMs / 1000);
      sharedState.rafId = requestAnimationFrame(loop);
    };

    loop();
  }

  function resolveChoice(choice) {
    if (!sharedState.running || sharedState.actionLocked || !sharedState.currentMessage) {
      return;
    }

    sharedState.actionLocked = true;
    cancelAnimationFrame(sharedState.rafId);
    clearTimeout(sharedState.nextRoundTimer);

    const current = sharedState.currentMessage;
    const isCorrect = choice === current.action;
    const meter = current.pressureKey;

    sharedState.rounds += 1;

    if (isCorrect) {
      sharedState.combo += 1;
      sharedState.bestCombo = Math.max(sharedState.bestCombo, sharedState.combo);

      const remain = Math.max(0, sharedState.deadlineMs - performance.now());
      const speedBonus = Math.floor((remain / sharedState.timeLimitMs) * 8);
      const gain = 10 + sharedState.combo * 2 + speedBonus + current.ambiguity * 2;
      const calmDown = 5 + Math.min(9, Math.floor(sharedState.combo / 2) + current.ambiguity);

      sharedState.score += gain;
      shiftPressure(meter, -calmDown);
      applyAmbientPressure(false, meter);
      showFeedback(`拿捏住了 +${gain}`, true);
    } else {
      const riseBase = 17 + current.ambiguity * 6 + Math.min(16, Math.floor(sharedState.rounds / 4));
      const timeoutAdd = choice === "timeout" ? 9 : 0;
      const rise = riseBase + timeoutAdd;

      sharedState.combo = 0;
      shiftPressure(meter, rise);
      applyAmbientPressure(true, meter);
      if (choice === "timeout") {
        showFeedback(`手滑超时 +${rise}`, false);
      } else {
        showFeedback(`判断失误 +${rise}`, false);
      }
    }

    renderHud();

    if (detectDefeat()) {
      endGame();
      return;
    }

    sharedState.nextRoundTimer = window.setTimeout(nextRound, 260);
  }

  function detectDefeat() {
    for (let i = 0; i < PRESSURE_KEYS.length; i += 1) {
      const key = PRESSURE_KEYS[i];
      if (sharedState.pressures[key] >= 100) {
        sharedState.pressures[key] = 100;
        sharedState.defeatedBy = key;
        return true;
      }
    }
    return false;
  }

  function endGame() {
    sharedState.running = false;
    sharedState.actionLocked = true;
    cancelAnimationFrame(sharedState.rafId);
    clearTimeout(sharedState.nextRoundTimer);

    bestScore = Math.max(bestScore, sharedState.score);
    saveBestScore(bestScore);

    const rank = pickRank(sharedState.score, sharedState.bestCombo, sharedState.rounds);
    const defeatedLabel = PRESSURE_LABELS[sharedState.defeatedBy] || "社交压力";
    const topPressure = getTopPressure();
    const shareCopy = buildShareText(rank, defeatedLabel, topPressure);

    ui.overCause.textContent = `${defeatedLabel}爆表`;
    ui.finalTitle.textContent = titleByDefeat(sharedState.defeatedBy);
    ui.finalScore.textContent = String(sharedState.score);
    ui.finalRounds.textContent = String(sharedState.rounds);
    ui.finalCombo.textContent = String(sharedState.bestCombo);
    ui.finalRank.textContent = rank;
    ui.shareText.value = shareCopy;

    renderBestScore();
    toggleScreen("over");
  }

  function buildShareText(rank, defeatedLabel, topPressure) {
    return [
      "【已读装死大赛】",
      `我扛住了 ${sharedState.rounds} 条消息轰炸，打出 ${sharedState.score} 分。`,
      `称号：${rank}。`,
      `最终被 ${defeatedLabel} 拿下（${topPressure.label} ${topPressure.value}/100）。`,
      "你敢来一把吗？1 秒内选“秒回”或“装死”。"
    ].join(" ");
  }

  function pickRank(score, bestCombo, rounds) {
    if (score >= 760 || (bestCombo >= 14 && rounds >= 36)) {
      return "社交读心王";
    }
    if (score >= 560 || bestCombo >= 11) {
      return "已读拿捏大师";
    }
    if (score >= 390 || bestCombo >= 8) {
      return "消息拆弹员";
    }
    if (score >= 240 || rounds >= 16) {
      return "压力闪避者";
    }
    if (score >= 120) {
      return "装死练习生";
    }
    return "已读见习生";
  }

  function titleByDefeat(defeatedBy) {
    if (defeatedBy === "boss") {
      return "老板连续 @ 你，彻底社死";
    }
    if (defeatedBy === "partner") {
      return "对象怀疑值拉满，危";
    }
    if (defeatedBy === "family") {
      return "家族催命连环 call，顶不住了";
    }
    if (defeatedBy === "group") {
      return "群聊热度爆炸，你被疯狂点名";
    }
    return "社交压力已超载";
  }

  function pickMessage() {
    const grayChance = Math.min(0.62, Math.max(0, (sharedState.rounds - 5) * 0.035));
    const hardChance = Math.min(0.36, Math.max(0, (sharedState.rounds - 12) * 0.028));

    let candidates = MESSAGES.filter((item) => item.ambiguity === 0);

    const roll = Math.random();
    if (roll < hardChance) {
      candidates = MESSAGES.filter((item) => item.ambiguity >= 2);
    } else if (roll < grayChance + 0.2) {
      candidates = MESSAGES.filter((item) => item.ambiguity >= 1);
    }

    if (candidates.length === 0) {
      candidates = MESSAGES.slice();
    }

    const filtered = candidates.filter((item) => item.text !== sharedState.lastMessageText);
    const pool = filtered.length > 0 ? filtered : candidates;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    sharedState.lastMessageText = chosen.text;
    return chosen;
  }

  function calcTimeLimit(rounds) {
    const drop = rounds * 16 + Math.floor(rounds / 5) * 23;
    return clamp(1700 - drop, 760, 1700);
  }

  function applyAmbientPressure(isMistake, currentMeter) {
    const bump = isMistake ? 2 : 1;
    const randomMeter = PRESSURE_KEYS[Math.floor(Math.random() * PRESSURE_KEYS.length)];
    shiftPressure(randomMeter, bump + Math.floor(sharedState.rounds / 16));

    if (sharedState.rounds > 18 && Math.random() < 0.4) {
      const others = PRESSURE_KEYS.filter((key) => key !== currentMeter);
      const extraMeter = others[Math.floor(Math.random() * others.length)];
      shiftPressure(extraMeter, 1);
    }
  }

  function shiftPressure(key, delta) {
    sharedState.pressures[key] = clamp(sharedState.pressures[key] + delta, 0, 100);
  }

  function getTopPressure() {
    let topKey = PRESSURE_KEYS[0];
    let topValue = sharedState.pressures[topKey];

    for (let i = 1; i < PRESSURE_KEYS.length; i += 1) {
      const key = PRESSURE_KEYS[i];
      const value = sharedState.pressures[key];
      if (value > topValue) {
        topValue = value;
        topKey = key;
      }
    }

    return {
      key: topKey,
      value: topValue,
      label: PRESSURE_LABELS[topKey]
    };
  }

  function renderMessage(message) {
    ui.senderTag.textContent = message.senderLabel;
    ui.emotionTag.textContent = message.emotion;
    ui.senderName.textContent = message.senderName;
    ui.messageText.textContent = message.text;
    ui.hintLine.textContent = `局势提示：${message.hint}`;
  }

  function renderHud() {
    ui.scoreText.textContent = String(sharedState.score);
    ui.comboText.textContent = String(sharedState.combo);
    ui.roundText.textContent = String(sharedState.rounds);

    PRESSURE_KEYS.forEach((key) => {
      const value = Math.round(sharedState.pressures[key]);
      stressFillNodes[key].style.width = `${value}%`;
      stressTextNodes[key].textContent = `${value}/100`;
      ui.stressWraps[key].classList.toggle("risk", value >= 75);
    });
  }

  function renderTimer(progress, seconds) {
    const ratio = clamp(progress, 0, 1);
    ui.timerFill.style.width = `${ratio * 100}%`;
    ui.timerText.textContent = `${seconds.toFixed(2)}s`;
  }

  function toggleScreen(target) {
    ui.startScreen.classList.toggle("hidden", target !== "start");
    ui.gameScreen.classList.toggle("hidden", target !== "game");
    ui.overScreen.classList.toggle("hidden", target !== "over");
  }

  function showFeedback(text, isGood) {
    const pop = document.createElement("div");
    pop.className = `feedback-pop ${isGood ? "good" : "bad"}`;
    pop.textContent = text;
    document.body.appendChild(pop);

    window.setTimeout(() => {
      pop.remove();
    }, 560);
  }

  async function copyShareText() {
    const text = ui.shareText.value.trim();
    if (!text) {
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        ui.shareText.focus();
        ui.shareText.select();
        document.execCommand("copy");
      }
      ui.copyTip.textContent = "已复制，快丢进群里发起挑战。";
    } catch (error) {
      ui.copyTip.textContent = "复制失败，请手动长按复制。";
    }
  }

  function renderBestScore() {
    ui.bestScoreText.textContent = String(bestScore);
  }

  function loadBestScore() {
    const value = Number.parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    return Number.isFinite(value) && value > 0 ? value : 0;
  }

  function saveBestScore(score) {
    localStorage.setItem(STORAGE_KEY, String(score));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }
})();
