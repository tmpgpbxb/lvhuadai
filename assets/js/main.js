/* ==========================================================================
   绿化带食品供应无限公司 · 交互脚本
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ---------- 数据 ---------- */
  var CAT_LABELS = {
    feed: '大马饲料',
    student: '学生餐',
    snack: '人类零食',
    alien: '外星特供',
    xmas: '圣诞特供',
    newyear: '元旦限定'
  };

  var PRODUCTS = {
    p1: {
      id: 'p1',
      name: '肚皮味绿化带',
      kicker: '大马饲料的不二之选',
      cats: ['feed', 'student', 'snack'],
      img: 'assets/img/product-tin.jpg',
      price: { qk: 2, unit: '锅盔 / 捆', cash: 20 },
      badges: [{ text: '热销 TOP 1', cls: 'badge--hot' }, { text: '大马饲料', cls: 'badge--light' }],
      desc: '肚皮味绿化带尤受欢迎，销量占总绿化带的 70%，是做大马饲料的不二之选。入口是肚皮的幻觉，回味是草本的清香。',
      longDesc: '肚皮味绿化带尤受欢迎，销量占总绿化带的 70%，是做大马饲料的不二之选。入口是肚皮的幻觉，回味是草本的清香。采用墨绿色罐装，摆在货架上显得非常正规。',
      specs: [
        ['口味', '肚皮味（草本回甘）'],
        ['适用对象', '大马 / 学生 / 人类'],
        ['销量占比', '70%'],
        ['规格', '1 捆 / 1 车 / 1 辈子'],
        ['参考价', '2 锅盔 / 捆（约 ¥20）'],
        ['采购方式', '面议（支持锅盔抵现）']
      ]
    },
    p2: {
      id: 'p2',
      name: '原味绿化带',
      kicker: '城市绿化带标准风味',
      cats: ['feed', 'snack'],
      img: 'assets/img/hero-city.jpg',
      price: { qk: 1, unit: '锅盔 / 捆', cash: 10 },
      badges: [{ text: '经典款', cls: 'badge--green' }],
      desc: '城市绿化带的源头标准款。不挑对象、不挑场合，量大管饱，适合第一次接触绿化带的谨慎食客。',
      longDesc: '城市绿化带的源头标准款。不挑对象、不挑场合，量大管饱，适合第一次接触绿化带的谨慎食客。原料来自阳光充足的城市草坪，经滚木车间流水线处理后成捆出厂。',
      specs: [
        ['口味', '原味（城市绿化带标准风味）'],
        ['适用对象', '全物种'],
        ['规格', '按捆 / 按亩 / 按心情'],
        ['参考价', '1 锅盔 / 捆（约 ¥10）'],
        ['年产量', '100 万亿夸克（全线）'],
        ['采购方式', '面议（支持锅盔抵现）']
      ]
    },
    p3: {
      id: 'p3',
      name: '锅盔夹绿化带',
      kicker: '米面（锅盔）× 绿化带',
      cats: ['student', 'snack'],
      img: 'assets/img/flatbread.jpg',
      price: { qk: 1, unit: '锅盔 / 个', cash: 10 },
      badges: [{ text: '学生餐', cls: 'badge--green' }, { text: '联名', cls: 'badge--light' }],
      desc: '把米面和绿化带夹在一起，碳水加纤维，学生餐的新搭子。建议搭配饮品（马尿）食用。',
      longDesc: '把米面（锅盔）和绿化带夹在一起，碳水加纤维，学生餐的新搭子。外皮烤得金黄酥脆，内里塞满新鲜绿化带，建议搭配饮品（马尿）食用。',
      specs: [
        ['口味', '锅盔麦香 + 草本清香'],
        ['适用对象', '学生 / 人类'],
        ['建议搭配', '饮品（马尿）'],
        ['规格', '1 个 / 2 个 / 课间加餐'],
        ['参考价', '1 锅盔 / 个（约 ¥10）'],
        ['采购方式', '面议（支持以物易物）']
      ]
    },
    p4: {
      id: 'p4',
      name: '微重力绿化带',
      kicker: '部分外星人专享',
      cats: ['alien', 'snack'],
      img: 'assets/img/space-pouch.jpg',
      price: { qk: 0, unit: '锅盔 / 袋', cash: 0 },
      badges: [{ text: '外星特供', cls: 'badge--blue' }],
      desc: '为部分外星人设计的微重力漂浮包装，撕开即食，失重环境下也不掉渣。地球人也可以买，但吃完可能会想给联合军竖大拇指。',
      longDesc: '为部分外星人设计的微重力漂浮包装，撕开即食，失重环境下也不掉渣。地球人也可以买，但吃完可能会想给联合军竖大拇指。包装上的神秘符号翻译过来是“量大管饱”。',
      specs: [
        ['口味', '微重力特调'],
        ['适用对象', '部分外星人 / 好奇地球人'],
        ['包装', '漂浮自封袋'],
        ['规格', '1 袋（约 0 克，因为失重）'],
        ['参考价', '0 锅盔 / 袋（按重量计价，约 ¥0）'],
        ['采购方式', '面议（运费另计）']
      ]
    },
    p5: {
      id: 'p5',
      name: '课间加餐盒',
      kicker: '狗屁补习班 · 课间指定加餐',
      cats: ['student', 'feed'],
      img: 'assets/img/meal-tray.jpg',
      price: { qk: 3, unit: '锅盔 / 盒', cash: 30 },
      badges: [{ text: '补习班联名', cls: 'badge--red' }, { text: '学生餐', cls: 'badge--light' }],
      desc: '肚皮、锅盔、饮品（马尿）与绿化带的一站式组合。课间十分钟，能量一整节。',
      longDesc: '肚皮、锅盔、饮品（马尿）与绿化带的一站式组合。课间十分钟，能量一整节。由狗屁补习班提供课后食用场景，是学生餐与大马饲料的跨界联名之作。',
      specs: [
        ['口味', '综合拼盘'],
        ['适用对象', '学生 / 大马'],
        ['联名方', '狗屁补习班'],
        ['规格', '1 盒 / 1 顿 / 1 节课'],
        ['参考价', '3 锅盔 / 盒（约 ¥30）'],
        ['采购方式', '面议（支持锅盔抵现）']
      ]
    },
    p6: {
      id: 'p6',
      name: '圣诞节绿化带',
      kicker: '圣诞特供 · 一年只上架 6 天',
      cats: ['xmas', 'feed', 'student', 'snack'],
      img: 'assets/img/product-xmas.jpg',
      price: { qk: 4, unit: '锅盔 / 棵', cash: 40 },
      badges: [{ text: '圣诞特供', cls: 'badge--xmas' }, { text: '限时上架', cls: 'badge--light' }],
      desc: '把绿化带修剪成一棵小圣诞树，挂上彩球和星星，节日气氛直接拉满。圣诞节也要吃圣诞树——买一棵，大马、郭亏、山乞的圣诞祝福和荣哥的圣诞语录一起带走。',
      longDesc: '把绿化带修剪成一棵小圣诞树，挂上彩球和星星，节日气氛直接拉满。整棵可食用，花盆除外。圣诞节也要吃圣诞树——下单结算后依次弹出大马、郭亏、山乞的圣诞祝福，并解锁荣哥的圣诞语录。',
      specs: [
        ['口味', '松针清香 + 草本回甘'],
        ['外形', '小圣诞树（可食用装饰）'],
        ['适用对象', '全物种 / 圣诞老人'],
        ['规格', '1 棵 / 1 顿 / 1 个圣诞'],
        ['参考价', '4 锅盔 / 棵（约 ¥40）'],
        ['附赠', '荣哥圣诞语录 + 大马 / 郭亏 / 山乞的圣诞祝福'],
        ['采购方式', '面议（支持锅盔抵现）']
      ]
    },
    p7: {
      id: 'p7',
      name: '烟花绿化带',
      kicker: '元旦限定 · 跨年特供',
      cats: ['newyear', 'feed', 'snack'],
      img: 'assets/img/product-firework.jpg',
      price: { qk: 5, unit: '锅盔 / 束', cash: 50 },
      badges: [{ text: '元旦限定', cls: 'badge--newyear' }, { text: '跨年特供', cls: 'badge--light' }],
      desc: '把绿化带和冷烟花插在一起，跨年夜点亮，年味直接拉满。买一束，结算后按购买次数在网站里放一场烟花，买得越多、烟花越盛大。',
      longDesc: '把绿化带和冷烟花插在一起，跨年夜点亮，年味直接拉满。整束可回收，烟花棒除外。结算后按累计购买次数在网站里放一场烟花——买得越多，烟花越盛大。',
      specs: [
        ['口味', '草本清香 + 一点硝烟味'],
        ['外形', '绿化带 + 手持冷烟花'],
        ['适用对象', '全物种 / 跨年倒数的你'],
        ['规格', '1 束 / 1 场 / 1 个跨年'],
        ['参考价', '5 锅盔 / 束（约 ¥50）'],
        ['附赠', '网站内按购买次数放烟花'],
        ['采购方式', '面议（支持锅盔抵现）']
      ]
    }
  };

  var SEARCH_INDEX = [
    { type: '产品', title: '肚皮味绿化带', desc: '销量占比 70% · 参考价 2 锅盔 / 捆', target: '#products', product: 'p1', keywords: '肚皮味 绿化带 大马饲料 学生餐 热销 70 罐头 产品 价格 锅盔' },
    { type: '产品', title: '原味绿化带', desc: '城市绿化带标准风味 · 参考价 1 锅盔 / 捆', target: '#products', product: 'p2', keywords: '原味 经典 绿化带 全物种 产品 价格 锅盔' },
    { type: '产品', title: '锅盔夹绿化带', desc: '米面（锅盔）× 绿化带 · 参考价 1 锅盔 / 个', target: '#products', product: 'p3', keywords: '锅盔 米面 夹 绿化带 学生餐 产品 价格' },
    { type: '产品', title: '微重力绿化带', desc: '部分外星人专享 · 参考价 0 锅盔 / 袋', target: '#products', product: 'p4', keywords: '外星 特供 微重力 太空 漂浮 产品 价格 0 锅盔' },
    { type: '产品', title: '课间加餐盒', desc: '狗屁补习班联名 · 参考价 3 锅盔 / 盒', target: '#products', product: 'p5', keywords: '课间 加餐 盒 狗屁补习班 联名 学生餐 产品 价格 锅盔' },
    { type: '产品', title: '圣诞节绿化带（圣诞特供）', desc: '小圣诞树造型 · 参考价 4 锅盔 / 棵 · 12 月 25–30 日限时上架', target: '#products', product: 'p6', xmas: true, keywords: '圣诞 圣诞节 圣诞树 绿化带 特供 限定 圣诞特供 礼物 4 锅盔 荣哥 圣诞语录 祝福' },
    { type: '活动', title: '圣诞互动 · 绿化带圣诞树', desc: '装扮绿化带圣诞树、拆礼物盒抽祝福，还有圣诞特供', target: '#xmas', xmas: true, keywords: '圣诞 圣诞节 圣诞树 装扮 装饰 挂饰 礼物盒 拆礼物 祝福 互动 平安夜 倒计时 快乐 圣诞快乐' },
    { type: '产品', title: '烟花绿化带（元旦限定）', desc: '绿化带 + 冷烟花 · 参考价 5 锅盔 / 束 · 1 月 1–10 日限时上架', target: '#products', product: 'p7', newyear: true, keywords: '元旦 新年 烟花 烟火 绿化带 限定 跨年 2027 放烟花 5 锅盔 烟花绿化带 鞭炮' },
    { type: '活动', title: '元旦互动 · 跨年倒计时与放烟花', desc: '跨年倒计时精确到秒，购买烟花绿化带后可在网站内放烟花', target: '#home', newyear: true, keywords: '元旦 跨年 倒计时 烟花 灯笼 2027 新年快乐 HAPPY NEW YEAR 放烟花 元旦快乐 秒' },
    { type: '公司', title: '公司简介', desc: '成立于公元前 2070 年，城市绿化带的源头公司', target: '#about', keywords: '公司 简介 成立 公元前 2070 10000⁰ 10000º 分店 1 家 外星人 源头 销量 0 条' },
    { type: '业务', title: '学生餐', desc: '肉类（肚皮）、米面（锅盔）、饮品（马尿）与绿化带', target: '#business', keywords: '学生餐 学生 肚皮 锅盔 马尿 菜品 营养 健康 食堂' },
    { type: '业务', title: '大马饲料', desc: '大马的绿化带口粮，合约规定甲方自费购买', target: '#business', keywords: '大马 饲料 马 自费 购买 合约 啃食 路边 主营业务 大麻' },
    { type: '业务', title: '人类与部分外星人', desc: '跨物种供应，从日常配菜到微重力特供', target: '#business', keywords: '人类 外星人 跨物种 供应 零食 特供' },
    { type: '公司', title: '公司人员介绍', desc: '郭亏与山乞：狗屁补习班创始人、绿化带创始人', target: '#team', keywords: '公司 人员 团队 创始人 当家人 郭亏 山乞 简介' },
    { type: '人物', title: '郭亏（锅盔之父）', desc: '狗屁补习班创始人 · 绿化带战略合作代表', target: '#team', keywords: '郭亏 锅盔 锅盔之父 创始人 狗屁补习班 廉江 逸一时 误一时 逸久逸久罢以零 人员' },
    { type: '人物', title: '山乞', desc: '绿化带创始人 · 荣哥专属画师 · 大马坐骑拥有者', target: '#team', keywords: '山乞 创始人 荣哥 画师 大马 坐骑 狗屁补习班 最早 学生 客户 杨虎城 汽修 奉系 军阀 君兰中学 张三 螺丝刀 马厩村 三国 围炉 锅盔 3 万年 人员' },
    { type: '合作', title: '狗屁补习班 · 合作伙伴专区', desc: '专攻初中数学 · 郭亏（锅盔之父）创办 · 金牌讲师荣哥', target: '#partner', keywords: '狗屁 补习班 合作 伙伴 联名 战略 荣哥 山乞 郭亏 锅盔之父 君兰中学 大马接送 25小时 招生 课程 档案 官网 链接' },
    { type: '附赠', title: '荣哥图集 · 合作附赠服务', desc: '买绿化带随单附赠：11 幅荣哥课堂速写，可翻看、可下载、可弹语录', target: '#gallery', keywords: '荣哥 图集 相册 照片 速写 手绘 附赠 赠品 下载 语录 态度 高度 学什么 考普高 只管努力 山乞 画师 看图' },
    { type: '价格', title: '绿化带采购价目表', desc: '以锅盔计价，参考价 0–3 锅盔；10 元 = 1 锅盔', target: '#pricing', keywords: '价格 价格表 价目表 多少钱 锅盔 参考价 采购 面议 20 10 30 便宜 收费' },
    { type: '名词', title: '大马', desc: '一匹接送马，不是大麻，也不是马来西亚', target: '#glossary', term: 'dama', keywords: '大马 马 大麻 马来西亚 接送 鬃毛 400 公斤 800 公斤 1.8 米 词条 名词解释' },
    { type: '名词', title: '狗屁补习班', desc: '全称狗屁数学补习班，由郭亏（锅盔之父）创办', target: '#glossary', term: 'goupi', keywords: '狗屁补习班 狗屁数学 郭亏 山乞 锅盔之父 荣哥 词条 名词解释' },
    { type: '名词', title: '荣哥', desc: '金牌讲师，核心语录“态度决定高度”', target: '#glossary', term: 'rongge', keywords: '荣哥 讲师 语录 态度决定高度 你们只管努力 词条 名词解释' },
    { type: '名词', title: '君兰中学', desc: '补习班所在地，大马接送范围三公里', target: '#glossary', term: 'junlan', keywords: '君兰中学 君中 三公里 地址 词条 名词解释' },
    { type: '名词', title: '滚木车间', desc: '本公司核心生产车间，滚压、定型、切块', target: '#glossary', term: 'gunmu', keywords: '滚木 车间 生产 流水线 词条 名词解释' },
    { type: '名词', title: '肚皮 & 肚皮味', desc: '学生餐里的肉类代号，也是最畅销的绿化带口味', target: '#glossary', term: 'dupi', keywords: '肚皮 肚皮味 肉类 代号 70% 口味 词条 名词解释' },
    { type: '名词', title: '锅盔', desc: '米面主食，也是补习班硬通货：10 元 = 1 个锅盔', target: '#glossary', term: 'guokui', keywords: '锅盔 主食 货币 汇率 10 比 1 抵现 词条 名词解释' },
    { type: '名词', title: '马尿', desc: '原文里的饮品，同时兼任生产流程中的肥料', target: '#glossary', term: 'maniao', keywords: '马尿 饮品 饮料 肥料 词条 名词解释' },
    { type: '名词', title: '大马饲料', desc: '大马的绿化带产品线，与毒品大麻无关', target: '#glossary', term: 'feed', keywords: '大马饲料 大麻 产品线 词条 名词解释' },
    { type: '名词', title: '百草枯 / DDT', desc: '原文里的农药梗；现实中均为有毒农药，绝不能用于食品', target: '#glossary', term: 'baicaoku', keywords: '百草枯 DDT 农药 有毒 bushi 词条 名词解释' },
    { type: '名词', title: '10000⁰ = 1', desc: '10000 的 0 次方等于 1，全球其实只有 1 家分店', target: '#glossary', term: '10000', keywords: '10000 10000⁰ 10000º 0 次方 零次方 1 家 分店 等于 词条 名词解释' },
    { type: '名词', title: '夸克', desc: '年产量单位，不是重量单位', target: '#glossary', term: 'quark', keywords: '夸克 年产量 单位 100 万亿 粒子 词条 名词解释' },
    { type: '名词', title: 'TREE(3)', desc: '错一字扣 TREE(3) 分，大到离谱的扣分单位', target: '#glossary', term: 'tree3', keywords: 'TREE 3 扣分 语录 默写 词条 名词解释' },
    { type: '名词', title: '114514', desc: '弗里曼名言里的网络恶搞数字', target: '#glossary', term: '114514', keywords: '114514 联合军 弗里曼 网络 恶搞 数字 词条 名词解释' },
    { type: '名词', title: '25 小时', desc: '全天 25 小时留宿，多出的 1 小时不属于正常物理时间', target: '#glossary', term: '25h', keywords: '25 小时 留宿 时间 量子力学 相对论 词条 名词解释' },
    { type: '流程', title: '生产流程：滚木车间', desc: '滚木车间、马尿肥料、精心照料与全球部署', target: '#process', keywords: '生产 流程 滚木 车间 肥料 马尿 百草枯 DDT 夸克 年产量 流水线 车间' },
    { type: '历史', title: '发展史及趋势', desc: '从大马无草可吃到绿化带包围大马', target: '#history', keywords: '历史 发展史 趋势 工业革命 城市 大马 无草可吃 包围 百年 狗屁补习班' },
    { type: '代言', title: '戈登·弗里曼代言', desc: '弗里曼吃了都说好，我吃完以后可以干 114514 个联合军', target: '#spokesperson', keywords: '弗里曼 戈登 Gorden likes 代言 联合军 114514 海报 应援 竖大拇指' },
    { type: '提醒', title: '郑重提醒：不提供美化服务', desc: '请城市美化相关工程人员不要再联系我们了', target: '#notice', keywords: '提醒 城市美化 工程 不提供 美化服务 不要再联系 绿化 工程人员' },
    { type: '联系', title: '联系方式与采购暗号', desc: '网址：tmpgpbxb.github.io/lvhuadai · 全球总部：城市绿化带某处', target: '#contact', keywords: '联系 网址 官网 采购 暗号 复制 电话 地址 总部 客服 lvhuadai' },
    { type: '问答', title: '绿化带真的能吃吗？', desc: '不能。现实中绿化带不是食品，请勿食用。', target: '#faq', faq: 0, keywords: '能吃 食品 安全 绿化带 食用 真的' },
    { type: '问答', title: '为什么全球总销量是 0 条？', desc: '因为公司不存在，也没有主营业务。', target: '#faq', faq: 1, keywords: '销量 0 条 为什么 统计 单位 主营业务' },
    { type: '问答', title: '10000⁰ 家分店是什么意思？', desc: '10000 的 0 次方等于 1，所以全球其实只有 1 家分店。', target: '#faq', faq: 2, keywords: '10000 10000⁰ 10000º 分店 意思 单位 次方 零次方 1 家' },
    { type: '问答', title: '“大马”到底是谁？', desc: '一匹马——狗屁补习班名下唯一指定接送用交通工具。', target: '#faq', faq: 3, keywords: '大马 是谁 马 大麻 马来西亚 接送 同学 老师' },
    { type: '问答', title: '你们接城市绿化美化的单吗？', desc: '不接！绿化带仅为食品供应。', target: '#faq', faq: 4, keywords: '美化 绿化 工程 接单 服务 不接' },
    { type: '问答', title: '狗屁补习班是什么机构？', desc: '公司战略合作伙伴，全称狗屁数学补习班。', target: '#faq', faq: 5, keywords: '狗屁补习班 机构 合作 伙伴 数学' },
    { type: '问答', title: '“肚皮”“锅盔”“马尿”都是什么？', desc: '肉类代号、主食兼硬通货、饮品兼肥料。', target: '#faq', faq: 6, keywords: '肚皮 锅盔 马尿 是什么 代号 主食 饮品 肥料' },
    { type: '问答', title: '价格表上的价格是真的吗？', desc: '恶搞参考价，以锅盔计价，实际以面议为准。', target: '#faq', faq: 7, keywords: '价格 价格表 真的 锅盔 参考价 面议' },
    { type: '问答', title: '报了名如果学不会，能退钱吗？', desc: '绝对不能，但可以留下来当助教，包吃包住。', target: '#faq', faq: 8, keywords: '报名 学不会 退钱 退费 助教 喂大马 狗屁补习班 官网' },
    { type: '问答', title: '“全天 25 小时服务”是认真的吗？', desc: '荣哥用相对论争取来的“额外一小时”，不属于正常物理时间。', target: '#faq', faq: 9, keywords: '25 小时 24 小时 全天 留宿 量子力学 相对论 物理 狗屁补习班 官网' },
    { type: '问答', title: '大马接送安全吗？会不会迟到？', desc: '经过“认证”，能走绿化带；缺点是偶尔停下来吃草。', target: '#faq', faq: 10, keywords: '大马 接送 安全 迟到 吃草 交警 绿化带 狗屁补习班 官网' },
    { type: '问答', title: '大马接送不是免费的吗，为什么还有饲料费？', desc: '接送免费，但饲料费、精神抚慰费、马蹄磨损费由家长代缴。', target: '#faq', faq: 11, keywords: '大马 接送 免费 饲料费 代缴 精神抚慰费 马蹄磨损费 青草 胡萝卜 暑假作业' },
    { type: '问答', title: '饮品里的“马尿”是真的吗？', desc: '对方官网原话：“当然是真的……不喝吓一跳，一喝不吱声。”', target: '#faq', faq: 12, keywords: '马尿 饮品 真的 饮料 狗屁补习班 官网' },
    { type: '问答', title: '百草枯、DDT 是怎么回事？', desc: '原文玩梗，现实中均为有毒农药，绝不能用于食品。', target: '#faq', faq: 13, keywords: '百草枯 DDT 农药 有毒 玩梗 安全' }
  ];

  var QUICK_TERMS = ['肚皮味', '大马', '大马饲料', '学生餐', '锅盔', '价格表', '狗屁补习班', '10000⁰', '戈登·弗里曼', '百草枯'];
  var QUICK_FILTERS = {
    '肚皮味': { filter: 'all', product: 'p1', label: '肚皮味绿化带' },
    '大马饲料': { filter: 'feed', product: 'p1', label: '大马饲料' },
    '学生餐': { filter: 'student', product: 'p3', label: '学生餐' },
    '外星特供': { filter: 'alien', product: 'p4', label: '外星特供' }
  };

  /* ---------- 全局状态 ---------- */
  var currentFilter = 'all';
  var cart = new Map();
  var checkoutDone = false;
  var toastTimer = null;
  var flashTimer = null;
  var lastFocus = { search: null, modal: null, cart: null };
  var overlayTrigger = { search: null, modal: null, cart: null };

  /* ---------- 工具 ---------- */
  function icon(id) {
    return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"></use></svg>';
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2800);
  }

  function syncScrollLock() {
    var searchOpen = !$('#searchOverlay').hidden;
    var modalOpen = !$('#productModal').hidden;
    var cartOpen = $('#cartDrawer').classList.contains('is-open');
    var viewerOpen = $('#ronggeViewer') && !$('#ronggeViewer').hidden;
    var bonusOpen = $('#bonusModal') && !$('#bonusModal').hidden;
    var blessingOpen = $('#blessingModal') && !$('#blessingModal').hidden;
    doc.body.classList.toggle('no-scroll', searchOpen || modalOpen || cartOpen || viewerOpen || bonusOpen || blessingOpen);
  }

  function scrollToEl(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function scrollToSelector(sel) {
    scrollToEl($(sel));
  }

  function trapFocus(e, container) {
    if (e.key !== 'Tab' || !container) return;
    var focusables = $$('a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])', container).filter(function (el) {
      return el.getClientRects().length > 0;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openFocus(container, selector) {
    window.setTimeout(function () {
      var el = selector ? $(selector, container) : null;
      if (el) el.focus();
    }, 60);
  }

  /* ---------- 页头滚动 / 导航高亮 / 回到顶部 ---------- */
  (function initScrollUI() {
    var header = $('#siteHeader');
    var toTop = $('#toTop');
    var navLinks = $$('.nav__link');
    var sectionMap = {
      home: '',
      about: '',
      business: '',
      partner: '',
      gallery: '#gallery',
      products: '#products',
      pricing: '#pricing',
      process: '#process',
      history: '#history',
      spokesperson: '',
      notice: '',
      glossary: '#glossary',
      faq: '#faq',
      contact: '#faq'
    };
    var sections = ['home', 'about', 'business', 'partner', 'gallery', 'xmas', 'products', 'pricing', 'process', 'history', 'spokesperson', 'notice', 'glossary', 'faq', 'contact']
      .map(function (id) { return doc.getElementById(id); })
      .filter(Boolean);
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (toTop) toTop.hidden = y < 720;

      var offset = 140;
      var currentId = 'home';
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= offset) currentId = sec.id;
      });
      var target = sectionMap[currentId] || '';
      navLinks.forEach(function (link) {
        var active = link.getAttribute('href') === target;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  })();

  /* ---------- 应用菜单 ---------- */
  (function initAppsMenu() {
    var btn = $('#appsBtn');
    var menu = $('#appsMenu');
    if (!btn || !menu) return;

    function close() {
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    doc.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('.apps-wrap')) close();
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) {
        close();
        btn.focus();
      }
    });
  })();

  /* ---------- 移动端菜单 ---------- */
  (function initMobileMenu() {
    var btn = $('#menuBtn');
    var nav = $('#mobileNav');
    if (!btn || !nav) return;
    var use = btn.querySelector('use');

    function setOpen(open) {
      nav.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    }

    btn.addEventListener('click', function () {
      setOpen(nav.hidden);
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !nav.hidden) {
        setOpen(false);
        btn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1060 && !nav.hidden) setOpen(false);
    });
  })();

  /* ---------- 滚动显现 ---------- */
  (function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- 数字滚动 ---------- */
  (function initCounters() {
    var counters = $$('.count');
    if (!counters.length) return;

    function finalText(el) {
      return (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || '');
    }

    function run(el) {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      var target = Number(el.dataset.count);
      var prefix = el.dataset.prefix || '';
      var suffix = el.dataset.suffix || '';
      if (reduceMotion || !isFinite(target)) {
        el.textContent = finalText(el);
        return;
      }
      var start = null;
      var duration = 1300;
      function step(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = finalText(el);
      }
      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    counters.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- 搜索 ---------- */
  function searchIndex(query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    var tokens = q.split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter(function (item) {
      if (item.xmas && !xmasOn) return false;
      if (item.newyear && !newyearOn) return false;
      var haystack = (item.title + ' ' + item.desc + ' ' + item.keywords + ' ' + item.type).toLowerCase();
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
  }

  var RESULT_ICONS = {
    '产品': 'i-leaf',
    '问答': 'i-info',
    '名词': 'i-book',
    '价格': 'i-tag',
    '合作': 'i-users',
    '代言': 'i-star',
    '流程': 'i-shield',
    '历史': 'i-clock',
    '提醒': 'i-alert',
    '业务': 'i-utensils',
    '人物': 'i-users',
    '附赠': 'i-image',
    '活动': 'i-xmas-tree'
  };

  function resultMarkup(item) {
    return '<button class="search-result" type="button" data-result="' + SEARCH_INDEX.indexOf(item) + '">' +
      '<span class="search-result__icon">' + icon(RESULT_ICONS[item.type] || 'i-arrow-up-right') + '</span>' +
      '<span class="search-result__main"><span class="search-result__title">' + item.title + '</span><span class="search-result__desc">' + item.desc + '</span></span>' +
      '<span class="search-result__type">' + item.type + '</span>' +
      '</button>';
  }

  function quickMarkup() {
    return '<div class="search-quick">' + QUICK_TERMS.map(function (term) {
      return '<button type="button" data-search-term="' + term + '">' + term + '</button>';
    }).join('') + '</div>';
  }

  function openFaq(index) {
    var items = $$('.faq-item');
    var target = items[index];
    if (!target) return;
    items.forEach(function (item) {
      if (item !== target) item.open = false;
    });
    target.open = true;
  }

  function highlightProduct(id) {
    var card = $('.product-card[data-product="' + id + '"]');
    if (!card) return;
    $$('.product-card.is-flash').forEach(function (c) { c.classList.remove('is-flash'); });
    card.classList.add('is-visible');
    // 强制重排，保证重复触发时动画可以重新播放
    void card.offsetWidth;
    card.classList.add('is-flash');
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(function () {
      card.classList.remove('is-flash');
    }, 1900);
  }

  var termFlashTimer = null;
  function flashTerm(el) {
    if (!el) return;
    $$('.term-card.is-highlight').forEach(function (card) { card.classList.remove('is-highlight'); });
    void el.offsetWidth;
    el.classList.add('is-highlight');
    window.clearTimeout(termFlashTimer);
    termFlashTimer = window.setTimeout(function () {
      el.classList.remove('is-highlight');
    }, 2400);
  }

  function navigateToResult(item) {
    if (!item) return;
    closeSearchOverlay(false);
    hideHeroSuggest();
    if (item.product) {
      setFilter('all', true);
      highlightProduct(item.product);
      scrollToSelector('#products');
      return;
    }
    if (item.term) {
      var termEl = doc.getElementById('term-' + item.term);
      if (termEl) {
        window.setTimeout(function () {
          scrollToEl(termEl);
          flashTerm(termEl);
        }, 40);
      }
      return;
    }
    if (typeof item.faq === 'number') {
      openFaq(item.faq);
      var faqEl = $$('.faq-item')[item.faq];
      window.setTimeout(function () { scrollToEl(faqEl); }, 40);
      return;
    }
    scrollToSelector(item.target);
  }

  /* 首屏搜索 */
  var heroInput = $('#heroSearchInput');
  var heroSuggest = $('#heroSearchSuggest');
  var heroClear = $('#heroSearchClear');
  var heroForm = $('#heroSearch');

  // 联想面板挂到 body 上，用 fixed 定位，避免被首屏的 overflow / 层级裁切遮挡
  if (heroSuggest && heroSuggest.parentNode !== document.body) {
    document.body.appendChild(heroSuggest);
  }

  function positionHeroSuggest() {
    if (!heroSuggest || heroSuggest.hidden || !heroForm) return;
    var rect = heroForm.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      hideHeroSuggest();
      return;
    }
    var top = Math.round(rect.bottom + 10);
    var maxH = Math.min(390, Math.max(160, window.innerHeight - top - 16));
    heroSuggest.style.left = Math.round(rect.left) + 'px';
    heroSuggest.style.top = top + 'px';
    heroSuggest.style.width = Math.round(rect.width) + 'px';
    heroSuggest.style.maxHeight = Math.round(maxH) + 'px';
  }

  function hideHeroSuggest() {
    if (!heroSuggest) return;
    heroSuggest.hidden = true;
    if (heroInput) heroInput.setAttribute('aria-expanded', 'false');
  }

  function renderHeroSuggest() {
    if (!heroInput || !heroSuggest) return;
    var q = heroInput.value.trim();
    if (heroClear) heroClear.hidden = !q;
    if (!q) {
      hideHeroSuggest();
      return;
    }
    var results = searchIndex(q).slice(0, 5);
    if (results.length) {
      heroSuggest.innerHTML = '<p class="search-suggest__label">站内搜索结果</p>' + results.map(resultMarkup).join('');
    } else {
      heroSuggest.innerHTML = '<p class="search-empty">没有找到相关绿化带。试试“肚皮味”“大马饲料”“学生餐”或“弗里曼”。</p>';
    }
    heroSuggest.hidden = false;
    heroInput.setAttribute('aria-expanded', 'true');
    positionHeroSuggest();
  }

  function submitHeroSearch() {
    if (!heroInput) return;
    var q = heroInput.value.trim();
    if (!q) {
      heroInput.focus();
      toast('先输入一个关键词，比如：肚皮味');
      return;
    }
    var results = searchIndex(q);
    if (!results.length) {
      toast('没有找到相关绿化带，试试：肚皮味、大马饲料、学生餐');
      return;
    }
    navigateToResult(results[0]);
  }

  function applyQuickFilter(query) {
    var cfg = QUICK_FILTERS[query];
    if (!cfg) return false;
    setFilter(cfg.filter, true);
    highlightProduct(cfg.product);
    hideHeroSuggest();
    if (heroInput) {
      heroInput.value = query;
      if (heroClear) heroClear.hidden = false;
    }
    scrollToSelector('#products');
    toast('已为你筛选：' + cfg.label);
    return true;
  }

  (function initHeroSearch() {
    if (!heroInput) return;
    var form = $('#heroSearch');
    heroInput.addEventListener('input', renderHeroSuggest);
    heroInput.addEventListener('focus', function () {
      if (heroInput.value.trim()) renderHeroSuggest();
    });
    if (heroClear) {
      heroClear.addEventListener('click', function () {
        heroInput.value = '';
        heroClear.hidden = true;
        hideHeroSuggest();
        heroInput.focus();
      });
    }
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        submitHeroSearch();
      });
    }
    if (heroSuggest) {
      heroSuggest.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-result]');
        if (!btn) return;
        var item = SEARCH_INDEX[Number(btn.dataset.result)];
        navigateToResult(item);
      });
    }
    doc.addEventListener('click', function (e) {
      if (!e.target.closest('#heroSearch') && !e.target.closest('#heroSearchSuggest')) hideHeroSuggest();
    });
    window.addEventListener('resize', positionHeroSuggest);
    window.addEventListener('scroll', positionHeroSuggest, { passive: true });
    $$('.chip--search').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var q = chip.dataset.query;
        if (!applyQuickFilter(q)) {
          heroInput.value = q;
          submitHeroSearch();
        }
      });
    });
  })();

  /* 站内搜索浮层 */
  var searchOverlay = $('#searchOverlay');
  var overlayInput = $('#overlaySearchInput');
  var overlayResults = $('#overlaySearchResults');
  var overlayHint = $('#overlaySearchHint');

  function renderOverlayInitial() {
    if (!overlayResults || !overlayHint) return;
    overlayHint.textContent = '输入关键词，或试试下面的热门搜索：';
    overlayResults.innerHTML = quickMarkup();
  }

  function renderOverlayResults() {
    if (!overlayInput || !overlayResults || !overlayHint) return;
    var q = overlayInput.value.trim();
    if (!q) {
      renderOverlayInitial();
      return;
    }
    var results = searchIndex(q);
    if (results.length) {
      overlayHint.textContent = '找到 ' + results.length + ' 条与“' + q + '”相关的内容：';
      overlayResults.innerHTML = results.map(resultMarkup).join('');
    } else {
      overlayHint.textContent = '没有找到与“' + q + '”相关的内容，换个关键词试试：';
      overlayResults.innerHTML = quickMarkup();
    }
  }

  function openSearchOverlay(trigger) {
    if (!searchOverlay) return;
    overlayTrigger.search = trigger || doc.activeElement;
    searchOverlay.hidden = false;
    syncScrollLock();
    if (overlayInput) {
      overlayInput.value = '';
      renderOverlayInitial();
    }
    openFocus(searchOverlay, '#overlaySearchInput');
  }

  function closeSearchOverlay(restoreFocus) {
    if (!searchOverlay || searchOverlay.hidden) return;
    searchOverlay.hidden = true;
    syncScrollLock();
    if (restoreFocus !== false && overlayTrigger.search && typeof overlayTrigger.search.focus === 'function') {
      overlayTrigger.search.focus();
    }
  }

  (function initSearchOverlay() {
    if (!searchOverlay) return;
    var openBtn = $('#openSearch');
    if (openBtn) {
      openBtn.addEventListener('click', function () { openSearchOverlay(openBtn); });
    }
    var closeBtn = $('#overlaySearchClose');
    if (closeBtn) closeBtn.addEventListener('click', function () { closeSearchOverlay(true); });
    var backdrop = searchOverlay.querySelector('[data-close-search]');
    if (backdrop) backdrop.addEventListener('click', function () { closeSearchOverlay(true); });

    if (overlayInput) {
      overlayInput.addEventListener('input', renderOverlayResults);
      overlayInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var q = overlayInput.value.trim();
          if (!q) return;
          var results = searchIndex(q);
          if (results.length) navigateToResult(results[0]);
          else toast('没有找到相关绿化带，换个关键词试试');
        }
      });
    }

    if (overlayResults) {
      overlayResults.addEventListener('click', function (e) {
        var resultBtn = e.target.closest('[data-result]');
        if (resultBtn) {
          navigateToResult(SEARCH_INDEX[Number(resultBtn.dataset.result)]);
          return;
        }
        var termBtn = e.target.closest('[data-search-term]');
        if (termBtn && overlayInput) {
          overlayInput.value = termBtn.dataset.searchTerm;
          renderOverlayResults();
          overlayInput.focus();
        }
      });
    }

    var faqSearchBtn = $('#faqSearchBtn');
    if (faqSearchBtn) faqSearchBtn.addEventListener('click', function () { openSearchOverlay(faqSearchBtn); });

    doc.addEventListener('keydown', function (e) {
      var target = e.target;
      var typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (!typing && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
        if (searchOverlay.hidden && $('#productModal').hidden && $('#ronggeViewer').hidden && $('#bonusModal').hidden && !$('#cartDrawer').classList.contains('is-open')) {
          e.preventDefault();
          openSearchOverlay(doc.activeElement);
        }
      }
    });
  })();

  /* ---------- 产品筛选 ---------- */
  var filterChips = $$('.filter-chip');
  var productCount = $('#productCount');
  var productEmpty = $('#productEmpty');

  function setFilter(filter, silent) {
    currentFilter = filter || 'all';
    filterChips.forEach(function (chip) {
      var active = chip.dataset.filter === currentFilter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    var cards = $$('.product-card');
    var shown = 0;
    var counts = { all: 0 };
    cards.forEach(function (card) {
      var isXmasCard = card.classList.contains('xmas-only');
      if (isXmasCard && !xmasOn) {
        card.hidden = true;
        return;
      }
      var isNewYearCard = card.classList.contains('newyear-only');
      if (isNewYearCard && !newyearOn) {
        card.hidden = true;
        return;
      }
      var cats = (card.dataset.cats || '').split(' ');
      counts.all += 1;
      cats.forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
      var match = currentFilter === 'all' || cats.indexOf(currentFilter) !== -1;
      card.hidden = !match;
      if (match) {
        shown += 1;
        card.classList.add('is-visible');
      }
    });
    filterChips.forEach(function (chip) {
      var span = chip.querySelector('span');
      if (span) span.textContent = String(counts[chip.dataset.filter] || 0);
    });
    if (productCount) productCount.textContent = '显示 ' + shown + ' 款产品';
    if (productEmpty) productEmpty.hidden = shown !== 0;
    if (!silent) {
      // 让新出现的卡片有轻微的重新进入动画
      cards.forEach(function (card) {
        if (!card.hidden) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        }
      });
    }
  }

  (function initFilters() {
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        setFilter(chip.dataset.filter);
      });
    });
    if (productEmpty) {
      var btn = productEmpty.querySelector('[data-filter="all"]');
      if (btn) btn.addEventListener('click', function () { setFilter('all'); });
    }
    $$('[data-jump-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.jumpFilter;
        setFilter(filter, true);
        var first = $('.product-card:not([hidden])');
        if (first) highlightProduct(first.dataset.product);
        scrollToSelector('#products');
        toast('已为你筛选：' + (CAT_LABELS[filter] || '全部产品'));
      });
    });
  })();

  /* ---------- 词条链接与联名产品跳转 ---------- */
  (function initTermLinks() {
    doc.addEventListener('click', function (e) {
      var link = e.target.closest('[data-term]');
      if (!link) return;
      var key = link.getAttribute('data-term');
      var el = doc.getElementById('term-' + key);
      if (!el) return;
      e.preventDefault();
      scrollToEl(el);
      flashTerm(el);
      if (window.history && history.replaceState) {
        history.replaceState(null, '', '#term-' + key);
      }
    });
    $$('[data-term-jump]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var id = btn.getAttribute('data-term-jump');
        setFilter('all', true);
        highlightProduct(id);
        scrollToSelector('#products');
      });
    });
  })();

  /* ---------- 采购单 ---------- */
  var cartDrawer = $('#cartDrawer');
  var cartBody = $('#cartBody');
  var cartFoot = $('#cartFoot');
  var cartBadge = $('#cartBadge');

  function cartTotalCount() {
    var total = 0;
    cart.forEach(function (qty) { total += qty; });
    return total;
  }

  function cartTotals() {
    var qk = 0;
    var cash = 0;
    cart.forEach(function (qty, id) {
      var p = PRODUCTS[id];
      if (!p || !p.price) return;
      qk += qty * p.price.qk;
      cash += qty * p.price.cash;
    });
    return { qk: qk, cash: cash };
  }

  function totalHtml(t) {
    if (t.qk === 0) return '0 锅盔 <small>约 ¥0 · 失重，称不出来</small>';
    return t.qk + ' 锅盔 <small>约 ¥' + t.cash + '</small>';
  }

  function updateCartBadge(pulse) {
    if (!cartBadge) return;
    var total = cartTotalCount();
    cartBadge.hidden = total === 0;
    cartBadge.textContent = String(total);
    if (pulse && total > 0) {
      cartBadge.style.animation = 'none';
      void cartBadge.offsetWidth;
      cartBadge.style.animation = '';
    }
  }

  function renderCart() {
    if (!cartBody || !cartFoot) return;
    if (checkoutDone) {
      var doneTotals = cartTotals();
      cartBody.innerHTML = '<div class="checkout-success">' +
        '<span class="checkout-success__icon">' + icon('i-check') + '</span>' +
        '<h3>下单成功</h3>' +
        '<p>按参考价合计 <strong>' + doneTotals.qk + ' 锅盔</strong>（约 ¥' + doneTotals.cash + '），客服会尽快与您确认——如果客服存在的话。<br>全球总销量仍为 <strong>0 条</strong>。</p>' +
        '<div class="checkout-bonus">' +
          '<div class="checkout-bonus__head"><span class="checkout-bonus__icon">' + icon('i-gift') + '</span><strong>附赠服务已解锁</strong></div>' +
          '<p class="checkout-bonus__title">《荣哥图集》已加入本网站</p>' +
          '<p class="checkout-bonus__desc">11 幅荣哥课堂速写 · 可翻看 · 可下载 · 可弹语录</p>' +
          '<button class="btn btn--soft btn--sm btn--block" type="button" data-open-gallery>打开荣哥图集' + icon('i-arrow-right') + '</button>' +
        '</div>' +
        '<button class="btn btn--primary btn--block" type="button" data-continue>继续逛逛绿化带</button>' +
        '</div>';
      cartFoot.innerHTML = '<p class="cart-note" style="margin:0;text-align:center">参考价按锅盔计价，实际以面议为准。</p>';
      return;
    }

    if (cart.size === 0) {
      cartBody.innerHTML = '<div class="cart-empty">' +
        '<span class="cart-empty__icon">' + icon('i-bag') + '</span>' +
        '<h3>采购单还是空的</h3>' +
        '<p>全球总销量本来就是 0 条，你不买也很合理。<br>如果只是想体验一下加购的快乐，欢迎随便挑一捆。</p>' +
        '<button class="btn btn--primary btn--sm" type="button" data-go-products>去逛逛产品</button>' +
        '</div>';
      cartFoot.innerHTML = '';
      return;
    }

    var html = '';
    var totalCount = 0;
    cart.forEach(function (qty, id) {
      var p = PRODUCTS[id];
      if (!p) return;
      totalCount += qty;
      html += '<div class="cart-item">' +
        '<img src="' + p.img + '" alt="' + p.name + '" width="78" height="78">' +
        '<div class="cart-item__info">' +
        '<h3>' + p.name + '</h3>' +
        '<p class="cart-item__meta">' + p.kicker + ' · 参考价 ' + p.price.qk + ' ' + p.price.unit + '</p>' +
        '<div class="cart-item__controls">' +
        '<div class="qty" aria-label="' + p.name + ' 数量">' +
        '<button type="button" data-qty="-1" data-id="' + id + '" aria-label="减少一捆' + p.name + '">' + icon('i-minus') + '</button>' +
        '<span>' + qty + '</span>' +
        '<button type="button" data-qty="1" data-id="' + id + '" aria-label="增加一捆' + p.name + '">' + icon('i-plus') + '</button>' +
        '</div>' +
        '<button class="cart-item__remove" type="button" data-remove="' + id + '">' + icon('i-trash') + '移除</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    });
    cartBody.innerHTML = html;
    var totals = cartTotals();
    cartFoot.innerHTML = '<div class="cart-summary"><span>合计（' + totalCount + ' 件）</span><strong>' + totalHtml(totals) + '</strong></div>' +
      '<p class="cart-note">按参考价（锅盔）合计，实际以面议为准；全球总销量长期保持 0 条。</p>' +
      '<button class="btn btn--primary btn--block" type="button" data-checkout>去结算' + icon('i-arrow-right') + '</button>';
  }

  function addToCart(id) {
    var p = PRODUCTS[id];
    if (!p) return;
    cart.set(id, (cart.get(id) || 0) + 1);
    checkoutDone = false;
    renderCart();
    updateCartBadge(true);
    toast('已加入采购单：' + p.name + ' ×1');
  }

  function openCart(trigger) {
    if (!cartDrawer) return;
    overlayTrigger.cart = trigger || doc.activeElement;
    checkoutDone = false;
    renderCart();
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    openFocus(cartDrawer, 'button[data-close-cart]');
  }

  function closeCart(restoreFocus) {
    if (!cartDrawer || !cartDrawer.classList.contains('is-open')) return;
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    checkoutDone = false;
    renderCart();
    syncScrollLock();
    if (restoreFocus !== false && overlayTrigger.cart && typeof overlayTrigger.cart.focus === 'function') {
      overlayTrigger.cart.focus();
    }
  }

  (function initCart() {
    if (!cartDrawer) return;
    var cartBtn = $('#cartBtn');
    if (cartBtn) cartBtn.addEventListener('click', function () { openCart(cartBtn); });
    var ctaCart = $('#openCartFromCta');
    if (ctaCart) ctaCart.addEventListener('click', function () { openCart(ctaCart); });
    var footerCart = $('#footerCartBtn');
    if (footerCart) footerCart.addEventListener('click', function () { openCart(footerCart); });

    cartDrawer.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-close-cart]');
      if (closeBtn) {
        closeCart(true);
        return;
      }
      var qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        var id = qtyBtn.dataset.id;
        var delta = Number(qtyBtn.dataset.qty);
        var next = (cart.get(id) || 0) + delta;
        if (next <= 0) cart.delete(id);
        else cart.set(id, next);
        renderCart();
        updateCartBadge(false);
        openFocus(cartDrawer, 'button[data-close-cart]');
        return;
      }
      var removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        cart.delete(removeBtn.dataset.remove);
        renderCart();
        updateCartBadge(false);
        openFocus(cartDrawer, 'button[data-close-cart]');
        return;
      }
      if (e.target.closest('[data-checkout]')) {
        checkoutDone = true;
        var newlyUnlocked = unlockGallery();
        var hasXmasTree = cart.has('p6');
        var hasFirework = cart.has('p7');
        pendingBonusAfterBlessing = newlyUnlocked && hasXmasTree;
        renderCart();
        openFocus(cartDrawer, '[data-continue]');
        if (hasFirework) {
          addFireworksShots(cart.get('p7') || 0);
          window.setTimeout(function () {
            toast('烟花已就绪：每购买 1 束 +1 次发射，点右下角「发射烟花」放一场');
          }, 520);
        }
        if (hasXmasTree) {
          markXmasTreeBought();
          window.setTimeout(function () {
            openBlessingSequence($('[data-continue]', cartDrawer));
          }, 420);
        } else if (newlyUnlocked) {
          window.setTimeout(function () {
            openBonusModal($('[data-continue]', cartDrawer));
          }, 420);
        }
        return;
      }
      if (e.target.closest('[data-continue]')) {
        checkoutDone = false;
        closeCart(true);
        scrollToSelector('#products');
        return;
      }
      if (e.target.closest('[data-go-products]')) {
        closeCart(true);
        scrollToSelector('#products');
      }
    });
  })();

  /* 产品卡片加购 / 详情 */
  (function initProductActions() {
    doc.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.add);
        if (addBtn.closest('#productModal')) closeProductModal(true);
        return;
      }
      var detailBtn = e.target.closest('[data-detail]');
      if (detailBtn) openProductModal(detailBtn.dataset.detail, detailBtn);
    });
  })();

  /* ---------- 产品详情弹窗 ---------- */
  var productModal = $('#productModal');
  var modalContent = $('#modalContent');

  function openProductModal(id, trigger) {
    var p = PRODUCTS[id];
    if (!p || !productModal || !modalContent) return;
    overlayTrigger.modal = trigger || doc.activeElement;
    modalContent.innerHTML = '<div class="modal__media"><img src="' + p.img + '" alt="' + p.name + '" width="900" height="900"></div>' +
      '<div class="modal__body">' +
      '<div class="modal__badges">' + p.badges.map(function (b) { return '<span class="badge ' + b.cls + '">' + b.text + '</span>'; }).join('') + '</div>' +
      '<p class="modal__kicker">' + p.kicker + '</p>' +
      '<h2 id="modalTitle">' + p.name + '</h2>' +
      '<p class="modal__desc">' + p.longDesc + '</p>' +
      '<dl class="modal__specs">' + p.specs.map(function (row) { return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="modal__actions">' +
      '<button class="btn btn--primary btn--lg" type="button" data-add="' + p.id + '">' + icon('i-plus') + '加入采购单</button>' +
      '<button class="btn btn--ghost btn--lg" type="button" data-close-modal>继续逛逛</button>' +
      '</div>' +
      '</div>';
    productModal.hidden = false;
    syncScrollLock();
    openFocus(productModal, '[data-close-modal].modal__close');
  }

  function closeProductModal(restoreFocus) {
    if (!productModal || productModal.hidden) return;
    productModal.hidden = true;
    syncScrollLock();
    if (restoreFocus !== false && overlayTrigger.modal && typeof overlayTrigger.modal.focus === 'function') {
      overlayTrigger.modal.focus();
    }
  }

  (function initProductModal() {
    if (!productModal) return;
    productModal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-modal]')) closeProductModal(true);
    });
  })();

  /* ---------- 常见问题手风琴 ---------- */
  (function initFaq() {
    var items = $$('.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  })();

  /* ---------- 郑重提醒互动 ---------- */
  (function initNotice() {
    var reply = $('#noticeReply');
    var notCityBtn = $('#notCityBtn');
    var isCityBtn = $('#isCityBtn');
    if (!reply) return;
    var cityReplies = [
      '都说了不要再联系我们了！（系统提示：对方拒绝了你的咨询，并抱紧了自己的绿化带。）',
      '再联系也没有用！我们的绿化带只用来吃，不用来铺！（客服已把电话线拔了。）',
      '这是第 3 次提醒：不提供美化服务！请把绿化带留给大马和学生。（对方已读不回。）'
    ];
    var cityCount = 0;

    function show(text) {
      reply.textContent = text;
      reply.hidden = false;
    }

    if (notCityBtn) {
      notCityBtn.addEventListener('click', function () {
        show('好的，请继续浏览。但请记住：我们不提供绿化带美化服务，真的不提供。');
      });
    }
    if (isCityBtn) {
      isCityBtn.addEventListener('click', function () {
        show(cityReplies[cityCount % cityReplies.length]);
        cityCount += 1;
      });
    }
  })();

  /* ---------- 代言人按钮 ---------- */
  (function initEndorse() {
    var btn = $('#endorseBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      toast('代言通道已关闭：弗里曼说他要先吃完这捆绿化带。');
    });
  })();

  /* ---------- 复制采购暗号 ---------- */
  (function initCopy() {
    var btn = $('#copyCodeBtn');
    if (!btn) return;
    var code = '肚皮味绿化带，量大管饱，购买一次这辈子吃得完。';

    function fallbackCopy(text) {
      var ta = doc.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      doc.body.appendChild(ta);
      ta.select();
      var ok = false;
      try {
        ok = doc.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      doc.body.removeChild(ta);
      return ok;
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(function () {
          toast('采购暗号已复制，快拿去用吧');
        }).catch(function () {
          toast(fallbackCopy(code) ? '采购暗号已复制，快拿去用吧' : '复制失败，请手动复制暗号');
        });
      } else {
        toast(fallbackCopy(code) ? '采购暗号已复制，快拿去用吧' : '复制失败，请手动复制暗号');
      }
    });
  })();

  /* ---------- 荣哥图集：合作附赠服务 ---------- */
  var RONGGE_PHOTOS = [
    { file: 'rg-01', caption: '学什么啊你！', alt: '荣哥手绘速写：戴眼镜的荣哥，旁边写着“学什么啊你！”', w: 1600, h: 1278, tw: 640, th: 511 },
    { file: 'rg-02', caption: '荣哥本哥', alt: '荣哥手绘速写：荣哥半身像，背景写着大大的“荣哥”二字', w: 1600, h: 1600, tw: 640, th: 640 },
    { file: 'rg-03', caption: '越期中考试！', alt: '荣哥手绘速写：单行簿上被红笔涂画的荣哥，写着“越期中考试！”', w: 1600, h: 1230, tw: 640, th: 492 },
    { file: 'rg-04', caption: '5.22 · 荣哥立像', alt: '荣哥手绘速写：5.22 画的荣哥全身立像，旁边写着“荣哥”', w: 1182, h: 1600, tw: 473, th: 640 },
    { file: 'rg-05', caption: '讲话声，请听题', alt: '荣哥手绘速写：荣哥头戴蝴蝶结，周围是音符、讲话声和数学公式', w: 1600, h: 1158, tw: 640, th: 463 },
    { file: 'rg-06', caption: '红笔批改中', alt: '荣哥手绘速写：荣哥半身像，被红笔批改涂画', w: 1336, h: 1600, tw: 535, th: 640 },
    { file: 'rg-07', caption: '刘海版荣哥', alt: '荣哥手绘速写：留着厚刘海的荣哥正面像', w: 1600, h: 1010, tw: 640, th: 404 },
    { file: 'rg-08', caption: '眼镜特写', alt: '荣哥手绘速写：荣哥眼镜与鼻子的正面特写', w: 1600, h: 1200, tw: 640, th: 480 },
    { file: 'rg-09', caption: '讲台上的荣哥', alt: '荣哥手绘速写：荣哥全身立像，一只手抬起', w: 1200, h: 1600, tw: 480, th: 640 },
    { file: 'rg-10', caption: '旁边的“毛”', alt: '荣哥手绘速写：荣哥正面头像，右侧写着一个“毛”字', w: 1200, h: 1600, tw: 480, th: 640 },
    { file: 'rg-11', caption: '戴帽子的速写', alt: '荣哥手绘速写：戴着帽子的荣哥侧脸', w: 1204, h: 1600, tw: 482, th: 640 }
  ];
  var RONGGE_QUOTES = ['态度决定你的高度', '你学什么', '你学什么狗屁', '你这个态度怎么考普高', '只管努力，只管去做'];
  var GALLERY_KEY = 'greenbelt-rongge-gallery';

  var galleryLocked = $('#galleryLocked');
  var galleryBody = $('#galleryBody');
  var galleryGrid = $('#galleryGrid');
  var navGallery = $('#navGallery');
  var viewer = $('#ronggeViewer');
  var viewerImg = $('#viewerImg');
  var viewerIndexEl = $('#viewerIndex');
  var viewerTotalEl = $('#viewerTotal');
  var viewerCaption = $('#viewerCaption');
  var viewerDownload = $('#viewerDownload');
  var viewerStrip = $('#viewerStrip');
  var viewerQuote = $('#viewerQuote');
  var viewerQuoteText = $('#viewerQuoteText');
  var viewerFigure = $('#viewerFigure');
  var bonusModal = $('#bonusModal');
  var bonusTrigger = null;
  var viewerTrigger = null;
  var viewerIdx = 0;
  var quoteShowTimer = null;
  var quoteHideTimer = null;
  var lastQuote = -1;
  var galleryRendered = false;
  var galleryUnlocked = false;
  try { galleryUnlocked = window.localStorage.getItem(GALLERY_KEY) === '1'; } catch (err) { galleryUnlocked = false; }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function photoSrc(p, full) {
    return 'assets/img/rongge/' + p.file + (full ? '.jpg' : '-thumb.jpg');
  }

  function photoDownloadName(i) {
    return '荣哥图集-' + pad2(i + 1) + '.jpg';
  }

  function renderGallery() {
    if (galleryRendered || !galleryGrid) return;
    galleryRendered = true;
    galleryGrid.innerHTML = RONGGE_PHOTOS.map(function (p, i) {
      return '<figure class="gallery-item">' +
        '<button class="gallery-item__open" type="button" data-viewer-open="' + i + '" aria-label="查看第 ' + (i + 1) + ' 幅：' + p.caption + '">' +
          '<span class="gallery-item__frame"><img src="' + photoSrc(p, false) + '" alt="' + p.alt + '" width="' + p.tw + '" height="' + p.th + '" loading="lazy" decoding="async"></span>' +
          '<span class="gallery-item__overlay" aria-hidden="true">' + icon('i-expand') + '<span>点击查看</span></span>' +
        '</button>' +
        '<figcaption class="gallery-item__cap">' +
          '<span class="gallery-item__no">No.' + pad2(i + 1) + '</span>' +
          '<span class="gallery-item__title">' + p.caption + '</span>' +
          '<a class="gallery-item__dl" href="' + photoSrc(p, true) + '" download="' + photoDownloadName(i) + '" data-dl="' + i + '" aria-label="下载第 ' + (i + 1) + ' 幅：' + p.caption + '" title="下载这张照片">' + icon('i-download') + '</a>' +
        '</figcaption>' +
      '</figure>';
    }).join('');
    if (viewerStrip) {
      viewerStrip.innerHTML = '<div class="viewer__strip-inner">' + RONGGE_PHOTOS.map(function (p, i) {
        return '<button class="viewer__thumb" type="button" data-viewer-jump="' + i + '" aria-label="第 ' + (i + 1) + ' 幅：' + p.caption + '"><img src="' + photoSrc(p, false) + '" alt="" width="' + p.tw + '" height="' + p.th + '" loading="lazy"></button>';
      }).join('') + '</div>';
    }
    if (viewerTotalEl) viewerTotalEl.textContent = String(RONGGE_PHOTOS.length);
  }

  function applyGalleryState() {
    if (galleryLocked) galleryLocked.hidden = galleryUnlocked;
    if (galleryBody) galleryBody.hidden = !galleryUnlocked;
    if (galleryUnlocked) {
      renderGallery();
      if (navGallery) navGallery.hidden = false;
    }
  }

  function unlockGallery() {
    if (galleryUnlocked) return false;
    galleryUnlocked = true;
    try { window.localStorage.setItem(GALLERY_KEY, '1'); } catch (err) { /* 忽略隐私模式等异常 */ }
    applyGalleryState();
    return true;
  }

  function openBonusModal(trigger) {
    if (!bonusModal) return;
    bonusTrigger = trigger || doc.activeElement;
    bonusModal.hidden = false;
    syncScrollLock();
    openFocus(bonusModal, '[data-open-gallery]');
  }

  function closeBonusModal(restoreFocus) {
    if (!bonusModal || bonusModal.hidden) return;
    bonusModal.hidden = true;
    syncScrollLock();
    if (restoreFocus !== false && bonusTrigger && typeof bonusTrigger.focus === 'function') bonusTrigger.focus();
  }

  function showQuote() {
    if (!viewerQuote || !viewerQuoteText || !viewer || viewer.hidden) return;
    var pool = currentRonggeQuotes();
    var idx = Math.floor(Math.random() * pool.length);
    var guard = 0;
    while (pool.length > 1 && idx === lastQuote && guard < 12) {
      idx = Math.floor(Math.random() * pool.length);
      guard += 1;
    }
    lastQuote = idx;
    viewerQuoteText.textContent = pool[idx];
    if (viewerQuoteLabel) viewerQuoteLabel.textContent = (xmasOn && xmasTreeBought) ? '荣哥圣诞语录' : '荣哥语录';
    viewerQuote.hidden = false;
    viewerQuote.classList.remove('is-pop');
    void viewerQuote.offsetWidth;
    viewerQuote.classList.add('is-pop');
    window.clearTimeout(quoteHideTimer);
    quoteHideTimer = window.setTimeout(function () { viewerQuote.hidden = true; }, 2600);
  }

  function showViewerPhoto(i) {
    if (!viewer || !RONGGE_PHOTOS.length) return;
    var total = RONGGE_PHOTOS.length;
    viewerIdx = ((i % total) + total) % total;
    var p = RONGGE_PHOTOS[viewerIdx];
    if (viewerImg) {
      viewerImg.src = photoSrc(p, true);
      viewerImg.alt = p.alt;
      viewerImg.width = p.w;
      viewerImg.height = p.h;
      viewerImg.classList.remove('is-in');
      void viewerImg.offsetWidth;
      viewerImg.classList.add('is-in');
    }
    if (viewerIndexEl) viewerIndexEl.textContent = String(viewerIdx + 1);
    if (viewerCaption) viewerCaption.textContent = 'No.' + pad2(viewerIdx + 1) + ' · ' + p.caption;
    if (viewerDownload) {
      viewerDownload.href = photoSrc(p, true);
      viewerDownload.setAttribute('download', photoDownloadName(viewerIdx));
    }
    if (viewerStrip) {
      $$('.viewer__thumb', viewerStrip).forEach(function (t, k) {
        t.classList.toggle('is-active', k === viewerIdx);
        if (k === viewerIdx) t.setAttribute('aria-current', 'true');
        else t.removeAttribute('aria-current');
      });
      var active = viewerStrip.querySelector('.viewer__thumb.is-active');
      if (active && active.scrollIntoView) {
        active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
    // 预载相邻两张，翻页更顺
    var next = new Image();
    next.src = photoSrc(RONGGE_PHOTOS[(viewerIdx + 1) % total], true);
    var prev = new Image();
    prev.src = photoSrc(RONGGE_PHOTOS[(viewerIdx - 1 + total) % total], true);
    // 每翻到一幅新图，都弹一句随机荣哥语录
    window.clearTimeout(quoteShowTimer);
    if (viewerQuote) viewerQuote.hidden = true;
    quoteShowTimer = window.setTimeout(showQuote, 240);
  }

  function openViewer(i, trigger) {
    if (!viewer || !galleryUnlocked) return;
    renderGallery();
    viewerTrigger = trigger || doc.activeElement;
    viewer.hidden = false;
    syncScrollLock();
    showViewerPhoto(i || 0);
    openFocus(viewer, '[data-viewer-close]');
  }

  function closeViewer(restoreFocus) {
    if (!viewer || viewer.hidden) return;
    viewer.hidden = true;
    window.clearTimeout(quoteShowTimer);
    window.clearTimeout(quoteHideTimer);
    if (viewerQuote) viewerQuote.hidden = true;
    syncScrollLock();
    if (restoreFocus !== false && viewerTrigger && typeof viewerTrigger.focus === 'function') viewerTrigger.focus();
  }

  (function initRonggeGallery() {
    applyGalleryState();
    var galleryCartBtn = $('#galleryOpenCart');
    if (galleryCartBtn) galleryCartBtn.addEventListener('click', function () { openCart(galleryCartBtn); });
    if (!viewer) return;

    doc.addEventListener('click', function (e) {
      var openBtn = e.target.closest('[data-viewer-open]');
      if (openBtn) {
        openViewer(Number(openBtn.dataset.viewerOpen), openBtn);
        return;
      }
      var jump = e.target.closest('[data-viewer-jump]');
      if (jump) {
        showViewerPhoto(Number(jump.dataset.viewerJump));
        return;
      }
      var dl = e.target.closest('.gallery-item__dl');
      if (dl) {
        toast('已开始下载：' + photoDownloadName(Number(dl.dataset.dl)));
        return;
      }
      if (e.target.closest('[data-viewer-close]')) {
        closeViewer(true);
        return;
      }
      if (e.target.closest('[data-viewer-prev]')) {
        showViewerPhoto(viewerIdx - 1);
        return;
      }
      if (e.target.closest('[data-viewer-next]')) {
        showViewerPhoto(viewerIdx + 1);
        return;
      }
      if (e.target.closest('[data-open-gallery]')) {
        closeBonusModal(false);
        if (cartDrawer && cartDrawer.classList.contains('is-open')) closeCart(false);
        var gallerySec = $('#gallery');
        if (gallerySec) gallerySec.scrollIntoView({ behavior: 'auto', block: 'start' });
        openViewer(0, null);
        return;
      }
      if (e.target.closest('[data-close-bonus]')) {
        closeBonusModal(true);
      }
    });

    if (viewerDownload) {
      viewerDownload.addEventListener('click', function () {
        var p = RONGGE_PHOTOS[viewerIdx];
        if (p) toast('已开始下载：' + photoDownloadName(viewerIdx));
      });
    }

    // 看图模式：左右滑动翻页、轻点图片弹语录
    var drag = { x: 0, y: 0, down: false };
    if (viewerFigure) {
      viewerFigure.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        drag.down = true;
        drag.x = e.clientX;
        drag.y = e.clientY;
      });
      viewerFigure.addEventListener('pointerup', function (e) {
        if (!drag.down) return;
        drag.down = false;
        var dx = e.clientX - drag.x;
        var dy = e.clientY - drag.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          showViewerPhoto(viewerIdx + (dx < 0 ? 1 : -1));
        } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
          showQuote();
        }
      });
      viewerFigure.addEventListener('pointercancel', function () { drag.down = false; });
      viewerFigure.addEventListener('dragstart', function (e) { e.preventDefault(); });
    }
  })();

  /* ---------- 圣诞节主题：时间状态 / 装饰 / 互动 ---------- */
  var XMAS_BAR_KEY = 'greenbelt-xmas-bar-dismissed';
  var XMAS_TREE_KEY = 'greenbelt-xmas-tree-bought';
  var XMAS_SNOW_KEY = 'greenbelt-xmas-snow';
  var RONGGE_XMAS_QUOTES = [
    '荣哥祝你圣诞节快乐',
    '祝你考得上普高',
    '祝你态度良好',
    '圣诞快乐，态度决定你的高度',
    '圣诞节也要好好学习',
    '你学什么？学圣诞快乐',
    '只管努力，圣诞老人只管送礼',
    '你这个态度，怎么过好这个圣诞',
    '圣诞快乐，普高见',
    '你学什么狗屁，先吃棵圣诞树',
    '祝你圣诞快乐，考得上普高，态度良好',
    '圣诞节也要吃圣诞树'
  ];
  var XMAS_BLESSINGS = [
    { who: '大马', role: '狗屁补习班唯一指定接送马', img: 'assets/img/horse-xmas.jpg', text: '圣诞节也要吃圣诞树' },
    { who: '郭亏', role: '锅盔之父 · 狗屁补习班创始人', img: 'assets/img/guokui.jpg', text: '祝你圣诞吃锅盔' },
    { who: '山乞', role: '绿化带创始人 · 荣哥专属画师', img: 'assets/img/jiashan.jpg', text: '你过狗屁圣诞' }
  ];
  var GIFT_BLESSINGS = [
    { who: '大马', img: 'assets/img/horse-xmas.jpg', text: '圣诞节也要吃圣诞树！' },
    { who: '郭亏', img: 'assets/img/guokui.jpg', text: '祝你圣诞吃锅盔！' },
    { who: '山乞', img: 'assets/img/jiashan.jpg', text: '你过狗屁圣诞！' },
    { who: '荣哥', img: 'assets/img/rongge/rg-02-thumb.jpg', text: '荣哥祝你圣诞节快乐，态度决定你的高度！' },
    { who: '荣哥', img: 'assets/img/rongge/rg-02-thumb.jpg', text: '祝你考得上普高，圣诞快乐！' },
    { who: '弗里曼', img: 'assets/img/freeman-xmas.jpg', text: '圣诞快乐！吃完圣诞树，可以干 114514 个联合军。' },
    { who: '狗屁补习班', img: 'assets/img/logo-goupi.png', text: '狗屁补习班官网圣诞活动已上线，圣诞也要来补课。' },
    { who: '肚皮味绿化带', img: 'assets/img/product-tin.jpg', text: '圣诞树下挂满肚皮味，量大管饱。' },
    { who: '大马', img: 'assets/img/horse-xmas.jpg', text: '今晚我拉雪橇，记得多喂两根胡萝卜。' }
  ];
  var TREE_ORNAMENTS = {
    can: { name: '肚皮味罐头', img: 'assets/img/product-tin.jpg' },
    guokui: { name: '锅盔', img: 'assets/img/flatbread.jpg' },
    dama: { name: '大马', img: 'assets/img/horse-xmas.jpg' },
    'guokui-father': { name: '郭亏', img: 'assets/img/guokui.jpg' },
    freeman: { name: '弗里曼', img: 'assets/img/freeman-xmas.jpg' },
    star: { name: '圣诞星', star: true }
  };

  var xmasState = 'off';
  var xmasOn = false;
  var xmasTreeBought = false;
  var snowPref = true;
  var barDismissedFor = '';
  var xmasCountdownTimer = null;
  var xmasBoundaryTimer = null;
  var viewerQuoteLabel = $('#viewerQuoteLabel');
  var blessingModal = $('#blessingModal');
  var blessingBody = $('#blessingBody');
  var blessingIdx = 0;
  var blessingTimer = null;
  var blessingTrigger = null;
  var pendingBonusAfterBlessing = false;
  var treeSelected = 'can';
  var treeSlots = [];
  var giftRound = [];
  var giftOpened = 0;

  try { xmasTreeBought = window.localStorage.getItem(XMAS_TREE_KEY) === '1'; } catch (err) { xmasTreeBought = false; }
  try { snowPref = window.localStorage.getItem(XMAS_SNOW_KEY) !== '0'; } catch (err) { snowPref = true; }
  try { barDismissedFor = window.sessionStorage.getItem(XMAS_BAR_KEY) || ''; } catch (err) { barDismissedFor = ''; }

  function xmasParam() {
    var m = /[?&]xmas=([^&#]+)/.exec(window.location.search || '');
    return m ? decodeURIComponent(m[1]).toLowerCase() : '';
  }

  function computeXmasState(now) {
    var override = xmasParam();
    if (override === '1' || override === 'on' || override === 'xmas') return 'xmas';
    if (override === 'eve' || override === '24') return 'eve';
    if (override === '0' || override === 'off') return 'off';
    var y = now.getFullYear();
    var t = now.getTime();
    var eve = new Date(y, 11, 24, 0, 0, 0).getTime();
    var day = new Date(y, 11, 25, 0, 0, 0).getTime();
    var end = new Date(y, 11, 31, 12, 0, 0).getTime();
    if (t >= day && t < end) return 'xmas';
    if (t >= eve && t < day) return 'eve';
    return 'off';
  }

  function currentRonggeQuotes() {
    return (xmasOn && xmasTreeBought) ? RONGGE_XMAS_QUOTES : RONGGE_QUOTES;
  }

  function updateGalleryXmasBadge() {
    var badge = $('#galleryXmasBadge');
    if (badge) badge.hidden = !(xmasOn && xmasTreeBought);
  }

  function markXmasTreeBought() {
    if (xmasTreeBought) return;
    xmasTreeBought = true;
    try { window.localStorage.setItem(XMAS_TREE_KEY, '1'); } catch (err) { /* 忽略 */ }
    updateGalleryXmasBadge();
  }

  function swapXmasImages(on) {
    $$('img[data-xmas-src]').forEach(function (img) {
      if (on) {
        if (!img.dataset.normalSrc) img.dataset.normalSrc = img.getAttribute('src');
        img.setAttribute('src', img.dataset.xmasSrc);
      } else if (img.dataset.normalSrc) {
        img.setAttribute('src', img.dataset.normalSrc);
      }
    });
    $$('a[data-xmas-href]').forEach(function (a) {
      if (on) {
        if (!a.dataset.normalHref) {
          a.dataset.normalHref = a.getAttribute('href');
          a.dataset.normalDownload = a.getAttribute('download') || '';
        }
        a.setAttribute('href', a.dataset.xmasHref);
        if (a.dataset.xmasDownload) a.setAttribute('download', a.dataset.xmasDownload);
      } else if (a.dataset.normalHref) {
        a.setAttribute('href', a.dataset.normalHref);
        if (a.dataset.normalDownload) a.setAttribute('download', a.dataset.normalDownload);
      }
    });
  }

  /* 飘雪 */
  function buildSnow() {
    var snow = $('#xmasSnow');
    if (!snow || snow.dataset.built === '1') return;
    snow.dataset.built = '1';
    var count = window.innerWidth < 700 ? 18 : 34;
    var html = '';
    for (var i = 0; i < count; i++) {
      var size = (Math.random() * 6 + 4).toFixed(1);
      html += '<i class="snowflake" style="--x:' + (Math.random() * 100).toFixed(1) + '%;--size:' + size + 'px;--dur:' + (Math.random() * 10 + 9).toFixed(1) + 's;--delay:-' + (Math.random() * 18).toFixed(1) + 's;--drift:' + (Math.random() * 90 - 45).toFixed(0) + 'px;--op:' + (Math.random() * .5 + .35).toFixed(2) + '"></i>';
    }
    snow.innerHTML = html;
  }

  function updateSnow() {
    var festive = xmasOn || newyearOn || newyearEve;
    var show = festive && snowPref && !reduceMotion;
    var snow = $('#xmasSnow');
    if (snow) {
      buildSnow();
      snow.hidden = !show;
    }
    var btn = $('#snowToggle');
    if (btn) {
      btn.hidden = !festive || reduceMotion;
      btn.classList.toggle('is-off', !snowPref);
      btn.setAttribute('aria-pressed', String(snowPref));
      var t = $('#snowToggleText');
      if (t) t.textContent = snowPref ? '下雪中' : '雪停了';
    }
  }

  /* 平安夜倒计时 */
  function startXmasCountdown() {
    var el = $('#xmasCountdown');
    if (!el) return;
    var preview = xmasParam() === 'eve' || xmasParam() === '24';
    function tick() {
      var now = new Date();
      var target;
      if (preview) {
        target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0).getTime();
      } else {
        target = new Date(now.getFullYear(), 11, 25, 0, 0, 0).getTime();
      }
      var diff = target - now.getTime();
      if (diff <= 0) {
        if (!preview) applyXmasState(computeXmasState(new Date()));
        else el.textContent = '00:00:00';
        return;
      }
      var h = Math.floor(diff / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      el.textContent = pad2(h) + ':' + pad2(m) + ':' + pad2(s);
    }
    tick();
    xmasCountdownTimer = window.setInterval(tick, 1000);
  }

  function scheduleXmasBoundary() {
    window.clearTimeout(xmasBoundaryTimer);
    if (xmasParam()) return;
    var now = new Date();
    var y = now.getFullYear();
    var points = [new Date(y, 11, 24), new Date(y, 11, 25), new Date(y, 11, 31, 12), new Date(y + 1, 11, 24)];
    var next = null;
    for (var i = 0; i < points.length; i++) {
      if (points[i].getTime() > now.getTime()) { next = points[i]; break; }
    }
    if (!next) return;
    var delay = Math.min(next.getTime() - now.getTime() + 400, 2147483000);
    xmasBoundaryTimer = window.setTimeout(function () {
      applyXmasState(computeXmasState(new Date()));
    }, delay);
  }

  function applyXmasState(state) {
    xmasState = state;
    xmasOn = state === 'xmas';
    root.classList.toggle('xmas-on', xmasOn);
    root.classList.toggle('xmas-eve', state === 'eve');
    var bar = $('#xmasBar');
    if (bar) bar.hidden = state === 'off' || barDismissedFor === state;
    var hv = $('#heroVisual');
    if (hv) hv.setAttribute('aria-label', xmasOn ? '圣诞树与公司数据' : '绿色地球与公司数据');
    var noticeSec = $('#notice');
    if (noticeSec) noticeSec.setAttribute('aria-labelledby', xmasOn ? 'noticeTitleX' : 'noticeTitle');
    swapXmasImages(xmasOn);
    setFilter(currentFilter, true);
    updateGalleryXmasBadge();
    updateSnow();
    window.clearInterval(xmasCountdownTimer);
    xmasCountdownTimer = null;
    if (state === 'eve') startXmasCountdown();
    scheduleXmasBoundary();
  }

  /* ==========================================================================
     元旦主题（12/31 跨年倒计时 · 1/1–1/10 元旦 · 现代中国霓虹）
     ========================================================================== */
  var newyearState = 'off';
  var newyearOn = false;
  var newyearEve = false;
  var nyBarDismissedFor = '';
  var nyCountdownTimer = null;
  var nyBoundaryTimer = null;
  var fireworksShots = 0;
  var NY_BAR_KEY = 'greenbelt-ny-bar-dismissed';
  var FIREWORKS_KEY = 'greenbelt-fireworks-shots';
  var NY_CELEBRATE_KEY = 'greenbelt-ny-celebrated';

  try { fireworksShots = parseInt(window.localStorage.getItem(FIREWORKS_KEY) || '0', 10) || 0; } catch (err) { fireworksShots = 0; }
  try { nyBarDismissedFor = window.sessionStorage.getItem(NY_BAR_KEY) || ''; } catch (err) { nyBarDismissedFor = ''; }

  function newyearParam() {
    var m = /[?&]newyear=([^&#]+)/.exec(window.location.search || '');
    return m ? decodeURIComponent(m[1]).toLowerCase() : '';
  }

  function computeNewYearState(now) {
    var override = newyearParam();
    if (override === '1' || override === 'on' || override === 'newyear') return 'newyear';
    if (override === 'eve' || override === '31') return 'eve';
    if (override === '0' || override === 'off') return 'off';
    var t = now.getTime();
    // 元旦季跨越公历年：12/31 正午（eve）→ 次年 1/1–1/10。
    // 若当前已是 1 月，则本次元旦季的「eve」属于上一年（12/31），元旦日就在本年 1/1。
    var eveYear = (now.getMonth() === 0) ? now.getFullYear() - 1 : now.getFullYear();
    var eve = new Date(eveYear, 11, 31, 12, 0, 0).getTime();
    var day = new Date(eveYear + 1, 0, 1, 0, 0, 0).getTime();
    var end = new Date(eveYear + 1, 0, 11, 0, 0, 0).getTime();
    if (t >= day && t < end) return 'newyear';
    if (t >= eve && t < day) return 'eve';
    return 'off';
  }

  function startNewYearCountdown(mode) {
    var el = $('#nyCountdown');
    var barEl = $('#nyBarCountdown');
    var label = $('#nyCountdownLabel');
    function tick() {
      var now = new Date();
      if (mode === 'eve') {
        var target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0).getTime();
        var diff = target - now.getTime();
        if (diff <= 0) {
          maybeCelebrateNewYear();
          applyNewYearState(computeNewYearState(new Date()));
          return;
        }
        var h = Math.floor(diff / 3600000);
        var m = Math.floor((diff % 3600000) / 60000);
        var s = Math.floor((diff % 60000) / 1000);
        var t = pad2(h) + ':' + pad2(m) + ':' + pad2(s);
        if (el) el.textContent = t;
        if (barEl) barEl.textContent = t;
      } else {
        // 元旦已到：显示当前完整时间，精确到秒
        var cur = now.getFullYear() + '.' + pad2(now.getMonth() + 1) + '.' + pad2(now.getDate()) + '  ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(now.getSeconds());
        if (label) label.textContent = now.getFullYear() + ' · 此刻时间';
        if (el) el.textContent = cur;
      }
    }
    tick();
    nyCountdownTimer = window.setInterval(tick, 1000);
  }

  function scheduleNewYearBoundary() {
    window.clearTimeout(nyBoundaryTimer);
    if (newyearParam()) return;
    var now = new Date();
    var y = now.getFullYear();
    // 候选边界覆盖「上一年 12/31 正午 ~ 明年 12/31 正午」，兼容 1 月跨年场景。
    var points = [];
    for (var yr = y - 1; yr <= y + 1; yr++) {
      points.push(new Date(yr, 11, 31, 12));     // 12/31 正午（eve 开始）
      points.push(new Date(yr + 1, 0, 1, 0));    // 1/1 00:00（元旦开始）
      points.push(new Date(yr + 1, 0, 11, 0));   // 1/11 00:00（元旦结束）
    }
    points.sort(function (a, b) { return a.getTime() - b.getTime(); });
    var next = null;
    for (var i = 0; i < points.length; i++) {
      if (points[i].getTime() > now.getTime()) { next = points[i]; break; }
    }
    if (!next) return;
    var delay = Math.min(next.getTime() - now.getTime() + 400, 2147483000);
    nyBoundaryTimer = window.setTimeout(function () {
      applyNewYearState(computeNewYearState(new Date()));
    }, delay);
  }

  function applyNewYearState(state) {
    newyearState = state;
    newyearOn = state === 'newyear';
    newyearEve = state === 'eve';
    root.classList.toggle('newyear-on', newyearOn);
    root.classList.toggle('newyear-eve', newyearEve);
    var bar = $('#nyBar');
    if (bar) bar.hidden = state === 'off' || nyBarDismissedFor === state;
    var hv = $('#heroVisual');
    if (hv) {
      if (newyearOn) hv.setAttribute('aria-label', '红灯笼与环绕的跨年日期轨道');
      else if (newyearEve) hv.setAttribute('aria-label', '红灯笼与跨年倒计时');
      else if (!xmasOn) hv.setAttribute('aria-label', '绿色地球与公司数据');
    }
    var noticeSec = $('#notice');
    if (noticeSec) {
      if (newyearOn || newyearEve) noticeSec.setAttribute('aria-labelledby', 'noticeTitleN');
      else if (!xmasOn) noticeSec.setAttribute('aria-labelledby', 'noticeTitle');
    }
    setFilter(currentFilter, true);
    updateFireworkLaunchBtn();
    updateSnow();
    window.clearInterval(nyCountdownTimer);
    nyCountdownTimer = null;
    if (state === 'eve') startNewYearCountdown('eve');
    else if (state === 'newyear') startNewYearCountdown('newyear');
    if (state === 'newyear') maybeCelebrateNewYear();
    scheduleNewYearBoundary();
  }

  /* 元旦当天（1/1）首次进入即触发一次跨年庆祝：放烟花 + 祝福语（每日仅一次） */
  function maybeCelebrateNewYear() {
    var now = new Date();
    if (now.getMonth() !== 0 || now.getDate() !== 1) return false;
    var today = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate());
    var done = '';
    try { done = window.localStorage.getItem(NY_CELEBRATE_KEY) || ''; } catch (err) { /* 忽略 */ }
    if (done === today) return false;
    try { window.localStorage.setItem(NY_CELEBRATE_KEY, today); } catch (err) { /* 忽略 */ }
    window.setTimeout(launchNewYearCelebration, 650);
    return true;
  }

  /* 元旦顶栏关闭 */
  (function initNewYearDismiss() {
    var bar = $('#nyBar');
    if (!bar) return;
    bar.addEventListener('click', function (e) {
      if (!e.target.closest('[data-ny-dismiss]')) return;
      bar.hidden = true;
      nyBarDismissedFor = newyearState;
      try { window.sessionStorage.setItem(NY_BAR_KEY, newyearState); } catch (err) { /* 忽略 */ }
    });
  })();

  /* 购买烟花绿化带：每购买 1 束 +1 次发射 */
  function addFireworksShots(qty) {
    fireworksShots += (qty || 0);
    try { window.localStorage.setItem(FIREWORKS_KEY, String(fireworksShots)); } catch (err) { /* 忽略 */ }
    updateFireworkLaunchBtn();
  }

  /* 手动发射烟花按钮 */
  function updateFireworkLaunchBtn() {
    var btn = $('#fireworkLaunchBtn');
    var text = $('#fireworkLaunchText');
    if (btn) btn.hidden = !(newyearOn && fireworksShots > 0);
    if (text) text.textContent = fireworksShots > 0 ? ('发射烟花 ×' + fireworksShots) : '发射烟花';
  }

  (function initFireworkLaunch() {
    var btn = $('#fireworkLaunchBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (fireworksShots <= 0) return;
      fireworksShots -= 1;
      try { window.localStorage.setItem(FIREWORKS_KEY, String(fireworksShots)); } catch (err) { /* 忽略 */ }
      launchFireworks(1);
      updateFireworkLaunchBtn();
    });
  })();

  var fireworksCanvas = $('#fireworksCanvas');
  var fwCtx = null;
  var fwRAF = null;
  var fwParticles = [];
  var fwRockets = [];
  var fwImgParticles = [];
  var fwColors = ['#ff8c00', '#ffa500', '#ffb300', '#ffc94d', '#ffe08a', '#ff6a00', '#ffd166'];

  /* 烟花里炸开的图片（整活图，共 70 张） */
  var FW_IMAGES = [];
  for (var fi = 1; fi <= 70; fi++) {
    FW_IMAGES.push('assets/img/fireworks/fw-' + (fi < 100 ? (fi < 10 ? '00' + fi : '0' + fi) : '' + fi) + '.jpg');
  }
  var fwImgCache = [];
  var fwImgLoaded = false;

  function preloadFireworkImages() {
    if (fwImgLoaded) return;
    fwImgLoaded = true;
    FW_IMAGES.forEach(function (src) {
      var img = new Image();
      img.onload = function () { fwImgCache.push(img); };
      img.src = src;
    });
  }

  function randomFireworkImages(n) {
    var pool = fwImgCache.slice();
    var out = [];
    for (var i = 0; i < n && pool.length; i++) {
      out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    return out;
  }

  function launchFireworks(count) {
    if (!fireworksCanvas) return;
    count = count || 1;
    var shots = 9 * count;              // 每个烟花 9 发火箭
    var interval = count === 1 ? 560 : 400;
    var dur = shots * interval + 3600;
    var W = window.innerWidth, H = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    fireworksCanvas.classList.add('is-on');
    fireworksCanvas.width = W * dpr;
    fireworksCanvas.height = H * dpr;
    fwCtx = fireworksCanvas.getContext('2d');
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fwCtx.clearRect(0, 0, W, H);
    fwParticles = [];
    fwRockets = [];
    fwImgParticles = [];
    window.cancelAnimationFrame(fwRAF);
    var startedAt = Date.now();

    function spawnRocket() {
      fwRockets.push({
        x: W * (0.46 + Math.random() * 0.08),
        y: H + 4,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(9 + Math.random() * 3)
      });
    }
    function explode(x, y) {
      var color = fwColors[Math.floor(Math.random() * fwColors.length)];
      var cnt = 260;
      var power = 15;
      for (var i = 0; i < cnt; i++) {
        var ang = Math.random() * 6.283;
        var spd = (0.35 + Math.random() * 0.65) * power;
        fwParticles.push({ x: x, y: y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color: color, size: Math.random() * 2.6 + 1.2 });
      }
      // 图片粒子：随机取 15 张，同烟花粒子一样炸开
      var imgs = randomFireworkImages(15);
      for (var k = 0; k < imgs.length; k++) {
        var ang2 = Math.random() * 6.283;
        var spd2 = (0.4 + Math.random() * 0.6) * 7;
        fwImgParticles.push({
          x: x, y: y,
          vx: Math.cos(ang2) * spd2, vy: Math.sin(ang2) * spd2 - 1.2,
          rotation: Math.random() * 6.283,
          vrot: (Math.random() - 0.5) * 0.28,
          life: 1.5,
          img: imgs[k],
          size: 54 + Math.random() * 46
        });
      }
    }
    function frame() {
      var Ww = window.innerWidth, Hh = window.innerHeight;
      fwCtx.globalCompositeOperation = 'destination-out';
      fwCtx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      fwCtx.fillRect(0, 0, Ww, Hh);
      fwCtx.globalCompositeOperation = 'lighter';
      for (var i = fwRockets.length - 1; i >= 0; i--) {
        var r = fwRockets[i];
        r.x += r.vx; r.y += r.vy; r.vy += 0.14;
        fwCtx.fillStyle = 'rgba(255, 210, 120, .95)';
        fwCtx.beginPath(); fwCtx.arc(r.x, r.y, 2.4, 0, 6.283); fwCtx.fill();
        if (r.vy >= 0 || r.y <= Hh * 0.30) { explode(r.x, r.y); fwRockets.splice(i, 1); }
      }
      for (var j = fwParticles.length - 1; j >= 0; j--) {
        var p = fwParticles[j];
        p.x += p.vx; p.y += p.vy; p.vy += 0.026; p.life -= 0.011;
        if (p.life <= 0) { fwParticles.splice(j, 1); continue; }
        fwCtx.globalAlpha = Math.max(0, p.life);
        fwCtx.fillStyle = p.color;
        fwCtx.beginPath(); fwCtx.arc(p.x, p.y, p.size, 0, 6.283); fwCtx.fill();
        fwCtx.globalAlpha = 1;
      }
      // 图片粒子（正常混合）
      fwCtx.globalCompositeOperation = 'source-over';
      for (var k = fwImgParticles.length - 1; k >= 0; k--) {
        var ip = fwImgParticles[k];
        ip.x += ip.vx; ip.y += ip.vy; ip.vy += 0.05; ip.rotation += ip.vrot; ip.life -= 0.007;
        if (ip.life <= 0 || ip.y > Hh + ip.size) { fwImgParticles.splice(k, 1); continue; }
        fwCtx.globalAlpha = Math.min(1, ip.life);
        fwCtx.save();
        fwCtx.translate(ip.x, ip.y);
        fwCtx.rotate(ip.rotation);
        fwCtx.drawImage(ip.img, -ip.size / 2, -ip.size / 2, ip.size, ip.size);
        fwCtx.restore();
      }
      fwCtx.globalAlpha = 1;
      if (Date.now() - startedAt > dur && fwRockets.length === 0 && fwParticles.length === 0 && fwImgParticles.length === 0) {
        window.cancelAnimationFrame(fwRAF);
        fireworksCanvas.classList.remove('is-on');
        fwCtx.clearRect(0, 0, Ww, Hh);
        return;
      }
      fwRAF = window.requestAnimationFrame(frame);
    }
    var shotTimer = window.setInterval(function () {
      if (Date.now() - startedAt > dur) { window.clearInterval(shotTimer); return; }
      spawnRocket();
    }, interval);
    frame();
  }

  /* 跨年庆祝：放 3 个烟花 + 显示祝福文字 */
  function launchNewYearCelebration() {
    var cele = $('#nyCelebrate');
    if (cele) {
      cele.hidden = false;
      window.setTimeout(function () { cele.hidden = true; }, 7000);
    }
    launchFireworks(3);
  }

  /* 圣诞特供祝福弹窗：大马 → 郭亏 → 山乞 依次弹出 */
  function openBlessingSequence(trigger) {
    if (!blessingModal || !blessingBody) return;
    blessingTrigger = trigger || doc.activeElement;
    blessingIdx = 0;
    blessingModal.hidden = false;
    syncScrollLock();
    renderBlessing();
  }

  function closeBlessing(restoreFocus) {
    if (!blessingModal || blessingModal.hidden) return;
    window.clearTimeout(blessingTimer);
    blessingModal.hidden = true;
    syncScrollLock();
    if (restoreFocus !== false && blessingTrigger && typeof blessingTrigger.focus === 'function') blessingTrigger.focus();
    if (pendingBonusAfterBlessing) {
      pendingBonusAfterBlessing = false;
      window.setTimeout(function () {
        openBonusModal($('[data-continue]', cartDrawer) || blessingTrigger);
      }, 260);
    }
  }

  function renderBlessing() {
    window.clearTimeout(blessingTimer);
    if (blessingIdx < XMAS_BLESSINGS.length) {
      var b = XMAS_BLESSINGS[blessingIdx];
      var dots = '';
      for (var i = 0; i < XMAS_BLESSINGS.length; i++) dots += '<i class="' + (i <= blessingIdx ? 'is-on' : '') + '"></i>';
      blessingBody.innerHTML =
        '<p class="blessing__kicker">圣诞节绿化带 · 随单附赠祝福 <b>' + (blessingIdx + 1) + '</b> / ' + XMAS_BLESSINGS.length + '</p>' +
        '<div class="blessing__avatar"><img src="' + b.img + '" alt="' + b.who + '" width="208" height="208"><span class="santa-hat" aria-hidden="true">' + icon('i-santa-hat') + '</span></div>' +
        '<h2 class="blessing__who" id="blessingTitle">' + b.who + '</h2>' +
        '<p class="blessing__role">' + b.role + '</p>' +
        '<blockquote class="blessing__quote">“' + b.text + '”</blockquote>' +
        '<div class="blessing__dots" aria-hidden="true">' + dots + '</div>' +
        '<div class="blessing__actions"><button class="btn btn--xmas btn--lg" type="button" data-blessing-next>' + (blessingIdx === XMAS_BLESSINGS.length - 1 ? '收下全部祝福' : '下一条祝福') + ' ' + icon('i-arrow-right') + '</button></div>';
      openFocus(blessingModal, '[data-blessing-next]');
      blessingTimer = window.setTimeout(nextBlessing, 2800);
    } else {
      var list = XMAS_BLESSINGS.map(function (x) {
        return '<li><img src="' + x.img + '" alt="" width="42" height="42"><span>' + x.who + '</span><strong>' + x.text + '</strong></li>';
      }).join('');
      blessingBody.innerHTML =
        '<p class="blessing__kicker">三份圣诞祝福已送达</p>' +
        '<h2 class="blessing__who" id="blessingTitle">圣诞快乐！</h2>' +
        '<ul class="blessing__list">' + list + '</ul>' +
        '<div class="blessing__unlock">' + icon('i-xmas-star') + '<span><strong>荣哥圣诞语录已解锁。</strong>' + (galleryUnlocked ? '去「荣哥图集」点开任意一幅，听听荣哥的圣诞祝福。' : '结算任意一笔采购单解锁《荣哥图集》后，点开任意一幅，就能听到荣哥的圣诞祝福。') + '</span></div>' +
        '<div class="blessing__actions">' +
        '<button class="btn btn--xmas btn--lg" type="button" data-blessing-gallery>' + (galleryUnlocked ? '去荣哥图集听圣诞语录' : '去荣哥图集') + '</button>' +
        '<button class="btn btn--ghost btn--lg" type="button" data-close-blessing>收下祝福</button>' +
        '</div>';
      openFocus(blessingModal, '[data-blessing-gallery]');
    }
  }

  function nextBlessing() {
    window.clearTimeout(blessingTimer);
    if (blessingIdx >= XMAS_BLESSINGS.length) {
      closeBlessing(true);
      return;
    }
    blessingIdx += 1;
    renderBlessing();
  }

  /* 绿化带圣诞树装扮 */
  function renderTreeSlots(justIndex) {
    var slots = $$('.tree-slot');
    var filled = 0;
    slots.forEach(function (slot, i) {
      var key = treeSlots[i];
      var orn = key ? TREE_ORNAMENTS[key] : null;
      slot.classList.toggle('is-filled', !!orn);
      if (orn) filled += 1;
      if (orn) {
        slot.innerHTML = orn.star
          ? '<svg class="xicon tree-slot__star" aria-hidden="true"><use href="#i-xmas-star"></use></svg>'
          : '<img src="' + orn.img + '" alt="" width="52" height="52">';
        slot.setAttribute('aria-label', '第 ' + (i + 1) + ' 个位置：已挂' + orn.name + '，点击取下');
        slot.setAttribute('aria-pressed', 'true');
      } else {
        slot.innerHTML = '<span class="tree-slot__hint" aria-hidden="true"></span>';
        slot.setAttribute('aria-label', '空位 ' + (i + 1) + '，点击挂上' + TREE_ORNAMENTS[treeSelected].name);
        slot.setAttribute('aria-pressed', 'false');
      }
      if (justIndex === i && orn) {
        slot.classList.remove('is-new');
        void slot.offsetWidth;
        slot.classList.add('is-new');
      }
    });
    var countEl = $('#treeCount');
    if (countEl) countEl.textContent = String(filled);
    var done = $('#treeDone');
    var stage = $('#treeStage');
    var complete = filled === slots.length && slots.length > 0;
    if (done) done.hidden = !complete;
    if (stage) stage.classList.toggle('is-complete', complete);
    return { filled: filled, complete: complete, total: slots.length };
  }

  function treeSlotClick(i) {
    var before = renderTreeSlots(-1);
    if (treeSlots[i]) {
      treeSlots[i] = null;
      renderTreeSlots(-1);
      return;
    }
    treeSlots[i] = treeSelected;
    var after = renderTreeSlots(i);
    if (after.complete && !before.complete) {
      toast('绿化带圣诞树装扮完成！荣哥祝你圣诞节快乐');
    }
  }

  function treeReset() {
    treeSlots = [];
    renderTreeSlots(-1);
  }

  function treeAuto() {
    var order = ['can', 'guokui', 'dama', 'star', 'freeman', 'guokui-father', 'guokui', 'can', 'star'];
    var before = renderTreeSlots(-1);
    var k = 0;
    for (var i = 0; i < treeSlots.length; i++) {
      if (!treeSlots[i]) {
        treeSlots[i] = order[(i + k) % order.length];
        k += 1;
      }
    }
    var after = renderTreeSlots(-1);
    if (after.complete && !before.complete) {
      toast('绿化带圣诞树装扮完成！荣哥祝你圣诞节快乐');
    }
  }

  /* 圣诞礼物盒 */
  function newGiftRound() {
    var pool = GIFT_BLESSINGS.map(function (_, i) { return i; });
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    giftRound = pool.slice(0, 3);
    giftOpened = 0;
    $$('.gift-box').forEach(function (box) {
      box.classList.remove('is-open');
      box.disabled = false;
      var label = box.querySelector('.gift-box__label');
      if (label) label.textContent = '礼物盒 ' + (Number(box.dataset.gift) + 1);
    });
    var countEl = $('#giftCount');
    if (countEl) countEl.textContent = '0';
    var result = $('#giftResult');
    if (result) result.hidden = true;
    var ph = $('#giftPlaceholder');
    if (ph) ph.hidden = false;
    var reset = $('#giftReset');
    if (reset) reset.hidden = true;
    var note = $('#giftNote');
    if (note) note.textContent = '每个礼物盒只能拆一次，拆完 3 个可以再来一轮。';
  }

  function openGiftBox(box) {
    if (!box || box.classList.contains('is-open') || giftOpened >= 3) return;
    var idx = giftRound[giftOpened];
    var b = GIFT_BLESSINGS[idx];
    giftOpened += 1;
    box.classList.add('is-open');
    box.disabled = true;
    var label = box.querySelector('.gift-box__label');
    if (label) label.textContent = '已拆开';
    var countEl = $('#giftCount');
    if (countEl) countEl.textContent = String(giftOpened);
    var ph = $('#giftPlaceholder');
    if (ph) ph.hidden = true;
    var result = $('#giftResult');
    if (result) {
      var avatar = $('#giftAvatar');
      var who = $('#giftWho');
      var text = $('#giftText');
      if (avatar) { avatar.src = b.img; avatar.alt = b.who; }
      if (who) who.textContent = b.who + ' 的圣诞祝福';
      if (text) text.textContent = '“' + b.text + '”';
      result.hidden = true;
      void result.offsetWidth;
      result.hidden = false;
    }
    if (giftOpened >= 3) {
      var reset = $('#giftReset');
      if (reset) reset.hidden = false;
      var note = $('#giftNote');
      if (note) note.textContent = '三个礼物盒都拆完啦，点「再拆一轮」换一批祝福。';
    }
  }

  (function initXmas() {
    // 圣诞树挂位
    treeSlots = $$('.tree-slot').map(function () { return null; });
    $$('.tree-slot').forEach(function (slot) {
      slot.addEventListener('click', function () { treeSlotClick(Number(slot.dataset.slot)); });
    });
    $$('.ornament-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        treeSelected = chip.dataset.ornament;
        $$('.ornament-chip').forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        renderTreeSlots(-1);
      });
    });
    var treeResetBtn = $('#treeReset');
    if (treeResetBtn) treeResetBtn.addEventListener('click', treeReset);
    var treeAutoBtn = $('#treeAuto');
    if (treeAutoBtn) treeAutoBtn.addEventListener('click', treeAuto);

    // 礼物盒
    newGiftRound();
    $$('.gift-box').forEach(function (box) {
      box.addEventListener('click', function () { openGiftBox(box); });
    });
    var giftResetBtn = $('#giftReset');
    if (giftResetBtn) giftResetBtn.addEventListener('click', newGiftRound);

    // 圣诞特供 CTA / 提醒按钮
    var xmasBuyBtn = $('#xmasBuyBtn');
    if (xmasBuyBtn) xmasBuyBtn.addEventListener('click', goToXmasProduct);
    var xmasNoticeBuy = $('#xmasNoticeBuy');
    if (xmasNoticeBuy) xmasNoticeBuy.addEventListener('click', goToXmasProduct);
    var xmasNoticePass = $('#xmasNoticePass');
    if (xmasNoticePass) {
      xmasNoticePass.addEventListener('click', function () {
        var reply = $('#xmasNoticeReply');
        if (!reply) return;
        reply.textContent = '那就祝你圣诞快乐！圣诞树在那边，路过也可以顺手买一棵。';
        reply.hidden = false;
      });
    }
    var nyNoticeBuy = $('#nyNoticeBuy');
    if (nyNoticeBuy) nyNoticeBuy.addEventListener('click', goToNewYearProduct);
    var nyNoticePass = $('#nyNoticePass');
    if (nyNoticePass) {
      nyNoticePass.addEventListener('click', function () {
        var reply = $('#nyNoticeReply');
        if (!reply) return;
        reply.textContent = '那就祝你元旦快乐！烟花绿化带在那边，路过也可以顺手买一束放一场。';
        reply.hidden = false;
      });
    }

    // 顶栏关闭
    $$('[data-xmas-dismiss]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        barDismissedFor = xmasState;
        try { window.sessionStorage.setItem(XMAS_BAR_KEY, xmasState); } catch (err) { /* 忽略 */ }
        var bar = $('#xmasBar');
        if (bar) bar.hidden = true;
      });
    });

    // 下雪开关
    var snowBtn = $('#snowToggle');
    if (snowBtn) {
      snowBtn.addEventListener('click', function () {
        snowPref = !snowPref;
        try { window.localStorage.setItem(XMAS_SNOW_KEY, snowPref ? '1' : '0'); } catch (err) { /* 忽略 */ }
        updateSnow();
        toast(snowPref ? '下雪了，圣诞快乐！' : '雪停了');
      });
    }

    // 祝福弹窗内交互
    doc.addEventListener('click', function (e) {
      if (e.target.closest('[data-blessing-next]')) {
        nextBlessing();
        return;
      }
      if (e.target.closest('[data-close-blessing]')) {
        closeBlessing(true);
        return;
      }
      if (e.target.closest('[data-blessing-gallery]')) {
        pendingBonusAfterBlessing = false;
        closeBlessing(false);
        if (cartDrawer && cartDrawer.classList.contains('is-open')) closeCart(false);
        var g = $('#gallery');
        if (g) g.scrollIntoView({ behavior: 'auto', block: 'start' });
        if (galleryUnlocked) openViewer(0, null);
        else toast('先去采购单结算，解锁《荣哥图集》就能听到荣哥圣诞语录');
      }
    });

    applyXmasState(computeXmasState(new Date()));
    applyNewYearState(computeNewYearState(new Date()));
    preloadFireworkImages();
  })();

  function goToXmasProduct() {
    if (!xmasOn) return;
    setFilter('all', true);
    highlightProduct('p6');
    scrollToSelector('#products');
    toast('圣诞特供在第一个：圣诞节绿化带');
  }

  function goToNewYearProduct() {
    if (!newyearOn) return;
    setFilter('all', true);
    highlightProduct('p7');
    scrollToSelector('#products');
    toast('元旦特供在第一个：烟花绿化带');
  }

  /* ---------- 全局键盘：Esc 关闭浮层 + 焦点循环 ---------- */
  doc.addEventListener('keydown', function (e) {
    var modalOpen = productModal && !productModal.hidden;
    var searchOpen = searchOverlay && !searchOverlay.hidden;
    var cartOpen = cartDrawer && cartDrawer.classList.contains('is-open');
    var viewerOpen = viewer && !viewer.hidden;
    var bonusOpen = bonusModal && !bonusModal.hidden;
    var blessingOpen = blessingModal && !blessingModal.hidden;

    if (viewerOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeViewer(true);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showViewerPhoto(viewerIdx - 1);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showViewerPhoto(viewerIdx + 1);
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        var tag = e.target && e.target.tagName;
        if (tag !== 'BUTTON' && tag !== 'A') {
          e.preventDefault();
          showQuote();
          return;
        }
      }
    }

    if (e.key === 'Escape') {
      if (viewerOpen) {
        e.preventDefault();
        closeViewer(true);
        return;
      }
      if (blessingOpen) {
        e.preventDefault();
        closeBlessing(true);
        return;
      }
      if (bonusOpen) {
        e.preventDefault();
        closeBonusModal(true);
        return;
      }
      if (modalOpen) {
        e.preventDefault();
        closeProductModal(true);
        return;
      }
      if (searchOpen) {
        e.preventDefault();
        closeSearchOverlay(true);
        return;
      }
      if (cartOpen) {
        e.preventDefault();
        closeCart(true);
        return;
      }
    }

    if (e.key === 'Tab') {
      if (viewerOpen) trapFocus(e, viewer);
      else if (blessingOpen) trapFocus(e, blessingModal.querySelector('.modal__panel'));
      else if (bonusOpen) trapFocus(e, bonusModal.querySelector('.modal__panel'));
      else if (modalOpen) trapFocus(e, productModal.querySelector('.modal__panel'));
      else if (searchOpen) trapFocus(e, searchOverlay.querySelector('.search-overlay__panel'));
      else if (cartOpen) trapFocus(e, cartDrawer.querySelector('.drawer__panel'));
    }
  });

  /* 初始化：采购单空状态 + 产品筛选状态 */
  setFilter('all', true);
  renderCart();
  updateCartBadge(false);
})();
