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
    alien: '外星特供'
  };

  var PRODUCTS = {
    p1: {
      id: 'p1',
      name: '肚皮味绿化带',
      kicker: '大马饲料的不二之选',
      cats: ['feed', 'student', 'snack'],
      img: 'assets/img/product-tin.jpg',
      badges: [{ text: '热销 TOP 1', cls: 'badge--hot' }, { text: '大马饲料', cls: 'badge--light' }],
      desc: '肚皮味绿化带尤受欢迎，销量占总绿化带的 70%，是做大马饲料的不二之选。入口是肚皮的幻觉，回味是草本的清香。',
      longDesc: '肚皮味绿化带尤受欢迎，销量占总绿化带的 70%，是做大马饲料的不二之选。入口是肚皮的幻觉，回味是草本的清香。采用墨绿色罐装，摆在货架上显得非常正规——虽然公司并不存在。',
      specs: [
        ['口味', '肚皮味（草本回甘）'],
        ['适用对象', '大马 / 学生 / 人类'],
        ['销量占比', '70%'],
        ['规格', '1 捆 / 1 车 / 1 辈子'],
        ['采购方式', '面议']
      ]
    },
    p2: {
      id: 'p2',
      name: '原味绿化带',
      kicker: '城市绿化带标准风味',
      cats: ['feed', 'snack'],
      img: 'assets/img/hero-city.jpg',
      badges: [{ text: '经典款', cls: 'badge--green' }],
      desc: '城市绿化带的源头标准款。不挑对象、不挑场合，量大管饱，适合第一次接触绿化带的谨慎食客。',
      longDesc: '城市绿化带的源头标准款。不挑对象、不挑场合，量大管饱，适合第一次接触绿化带的谨慎食客。原料来自阳光充足的城市草坪，经滚木车间流水线处理后成捆出厂。',
      specs: [
        ['口味', '原味（城市绿化带标准风味）'],
        ['适用对象', '全物种'],
        ['规格', '按捆 / 按亩 / 按心情'],
        ['年产量', '100 万亿夸克（全线）'],
        ['采购方式', '面议']
      ]
    },
    p3: {
      id: 'p3',
      name: '锅盔夹绿化带',
      kicker: '米面（锅盔）× 绿化带',
      cats: ['student', 'snack'],
      img: 'assets/img/flatbread.jpg',
      badges: [{ text: '学生餐', cls: 'badge--green' }, { text: '联名', cls: 'badge--light' }],
      desc: '把米面和绿化带夹在一起，碳水加纤维，学生餐的新搭子。建议搭配饮品（马尿）食用。',
      longDesc: '把米面（锅盔）和绿化带夹在一起，碳水加纤维，学生餐的新搭子。外皮烤得金黄酥脆，内里塞满新鲜绿化带，建议搭配饮品（马尿）食用——当然，现实中请选择正常饮用水。',
      specs: [
        ['口味', '锅盔麦香 + 草本清香'],
        ['适用对象', '学生 / 人类'],
        ['建议搭配', '饮品（马尿）'],
        ['规格', '1 个 / 2 个 / 课间加餐'],
        ['采购方式', '面议']
      ]
    },
    p4: {
      id: 'p4',
      name: '微重力绿化带',
      kicker: '部分外星人专享',
      cats: ['alien', 'snack'],
      img: 'assets/img/space-pouch.jpg',
      badges: [{ text: '外星特供', cls: 'badge--blue' }],
      desc: '为部分外星人设计的微重力漂浮包装，撕开即食，失重环境下也不掉渣。地球人也可以买，但吃完可能会想给联合军竖大拇指。',
      longDesc: '为部分外星人设计的微重力漂浮包装，撕开即食，失重环境下也不掉渣。地球人也可以买，但吃完可能会想给联合军竖大拇指。包装上的神秘符号翻译过来是“量大管饱”。',
      specs: [
        ['口味', '微重力特调'],
        ['适用对象', '部分外星人 / 好奇地球人'],
        ['包装', '漂浮自封袋'],
        ['规格', '1 袋（约 0 克，因为失重）'],
        ['采购方式', '面议']
      ]
    },
    p5: {
      id: 'p5',
      name: '课间加餐盒',
      kicker: '狗屁补习班 · 课间指定加餐',
      cats: ['student', 'feed'],
      img: 'assets/img/meal-tray.jpg',
      badges: [{ text: '补习班联名', cls: 'badge--red' }, { text: '学生餐', cls: 'badge--light' }],
      desc: '肚皮、锅盔、饮品（马尿）与绿化带的一站式组合。课间十分钟，能量一整节。',
      longDesc: '肚皮、锅盔、饮品（马尿）与绿化带的一站式组合。课间十分钟，能量一整节。由狗屁补习班提供课后食用场景，是学生餐与大马饲料的跨界联名之作。',
      specs: [
        ['口味', '综合拼盘'],
        ['适用对象', '学生 / 大马'],
        ['联名方', '狗屁补习班'],
        ['规格', '1 盒 / 1 顿 / 1 节课'],
        ['采购方式', '面议']
      ]
    }
  };

  var SEARCH_INDEX = [
    { type: '产品', title: '肚皮味绿化带', desc: '销量占比 70% · 大马饲料的不二之选', target: '#products', product: 'p1', keywords: '肚皮味 绿化带 大马饲料 学生餐 热销 70 罐头 产品' },
    { type: '产品', title: '原味绿化带', desc: '城市绿化带标准风味 · 经典款', target: '#products', product: 'p2', keywords: '原味 经典 绿化带 全物种 产品' },
    { type: '产品', title: '锅盔夹绿化带', desc: '米面（锅盔）× 绿化带 · 学生餐新搭子', target: '#products', product: 'p3', keywords: '锅盔 米面 夹 绿化带 学生餐 产品' },
    { type: '产品', title: '微重力绿化带', desc: '部分外星人专享 · 漂浮包装', target: '#products', product: 'p4', keywords: '外星 特供 微重力 太空 漂浮 产品' },
    { type: '产品', title: '课间加餐盒', desc: '狗屁补习班联名 · 学生餐一站式组合', target: '#products', product: 'p5', keywords: '课间 加餐 盒 狗屁补习班 联名 学生餐 产品' },
    { type: '公司', title: '公司简介', desc: '成立于公元前 2070 年，城市绿化带的源头公司', target: '#about', keywords: '公司 简介 成立 公元前 2070 10000 分店 外星人 源头 销量 0 条' },
    { type: '业务', title: '学生餐', desc: '肉类（肚皮）、米面（锅盔）、饮品（马尿）与绿化带', target: '#business', keywords: '学生餐 学生 肚皮 锅盔 马尿 菜品 营养 健康 食堂' },
    { type: '业务', title: '大马饲料', desc: '量大管饱，合约问题需甲方自费购买', target: '#business', keywords: '大马 饲料 马 自费 购买 合约 啃食 路边 主营业务' },
    { type: '业务', title: '人类与部分外星人', desc: '跨物种供应，从日常配菜到微重力特供', target: '#business', keywords: '人类 外星人 跨物种 供应 零食 特供' },
    { type: '合作', title: '狗屁补习班', desc: '公司战略合作伙伴，大马需求增长的重要推手', target: '#business', keywords: '狗屁 补习班 合作 伙伴 联名 战略' },
    { type: '流程', title: '生产流程：滚木车间', desc: '滚木车间、马尿肥料、精心照料与全球部署', target: '#process', keywords: '生产 流程 滚木 车间 肥料 马尿 百草枯 DDT 夸克 年产量 流水线 车间' },
    { type: '历史', title: '发展史及趋势', desc: '从大马无草可吃到绿化带包围大马', target: '#history', keywords: '历史 发展史 趋势 工业革命 城市 大马 无草可吃 包围 百年' },
    { type: '代言', title: '戈登·弗里曼代言', desc: '弗里曼吃了都说好，我吃完以后可以干 114514 个联合军', target: '#spokesperson', keywords: '弗里曼 戈登 Gorden likes 代言 联合军 114514 海报 应援 竖大拇指' },
    { type: '提醒', title: '郑重提醒：不提供美化服务', desc: '请城市美化相关工程人员不要再联系我们了', target: '#notice', keywords: '提醒 城市美化 工程 不提供 美化服务 不要再联系 绿化 工程人员' },
    { type: '联系', title: '联系方式与采购暗号', desc: '网址：（暂无）· 全球总部：城市绿化带某处', target: '#contact', keywords: '联系 网址 暂无 采购 暗号 复制 电话 地址 总部 客服' },
    { type: '问答', title: '绿化带真的能吃吗？', desc: '不能。现实中绿化带不是食品，请勿食用。', target: '#faq', faq: 0, keywords: '能吃 食品 安全 绿化带 食用 真的' },
    { type: '问答', title: '为什么全球总销量是 0 条？', desc: '因为公司不存在，也没有主营业务。', target: '#faq', faq: 1, keywords: '销量 0 条 为什么 统计 单位 主营业务' },
    { type: '问答', title: '10000º 家分店是什么意思？', desc: '原文如此，我们决定尊重原文。', target: '#faq', faq: 2, keywords: '10000 分店 意思 单位 上标 温度' },
    { type: '问答', title: '“大马”到底是谁？', desc: '可能是一位同学、一位老师，也可能是一匹真的马。', target: '#faq', faq: 3, keywords: '大马 是谁 马 同学 老师' },
    { type: '问答', title: '你们接城市绿化美化的单吗？', desc: '不接！绿化带仅为食品供应。', target: '#faq', faq: 4, keywords: '美化 绿化 工程 接单 服务 不接' },
    { type: '问答', title: '狗屁补习班是什么机构？', desc: '原文设定的公司合作伙伴。', target: '#faq', faq: 5, keywords: '狗屁补习班 机构 合作 伙伴' },
    { type: '问答', title: '百草枯、DDT 是怎么回事？', desc: '原文玩梗，现实中均为有毒农药，绝不能用于食品。', target: '#faq', faq: 6, keywords: '百草枯 DDT 农药 有毒 玩梗 安全' }
  ];

  var QUICK_TERMS = ['肚皮味', '大马饲料', '学生餐', '戈登·弗里曼', '发展史', '10000º', '百草枯', '城市美化'];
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
    doc.body.classList.toggle('no-scroll', searchOpen || modalOpen || cartOpen);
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

  /* ---------- 顶部声明条 ---------- */
  (function initTopbar() {
    var topbar = $('#topbar');
    var close = $('#topbarClose');
    if (!topbar || !close) return;
    close.addEventListener('click', function () {
      topbar.hidden = true;
    });
  })();

  /* ---------- 页头滚动 / 导航高亮 / 回到顶部 ---------- */
  (function initScrollUI() {
    var header = $('#siteHeader');
    var toTop = $('#toTop');
    var navLinks = $$('.nav__link');
    var sectionMap = {
      home: '#home',
      about: '#home',
      business: '#home',
      products: '#products',
      process: '#process',
      history: '#history',
      spokesperson: '#spokesperson',
      notice: '',
      faq: '#faq',
      contact: '#faq'
    };
    var sections = ['home', 'about', 'business', 'products', 'process', 'history', 'spokesperson', 'notice', 'faq', 'contact']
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
      var target = sectionMap[currentId];
      if (target) {
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === target;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      }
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
      if (window.innerWidth > 1024 && !nav.hidden) setOpen(false);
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
      var haystack = (item.title + ' ' + item.desc + ' ' + item.keywords + ' ' + item.type).toLowerCase();
      return tokens.every(function (token) { return haystack.indexOf(token) !== -1; });
    });
  }

  function resultMarkup(item) {
    return '<button class="search-result" type="button" data-result="' + SEARCH_INDEX.indexOf(item) + '">' +
      '<span class="search-result__icon">' + icon(item.type === '产品' ? 'i-leaf' : (item.type === '问答' ? 'i-info' : (item.type === '代言' ? 'i-star' : (item.type === '流程' ? 'i-shield' : (item.type === '历史' ? 'i-clock' : (item.type === '提醒' ? 'i-alert' : 'i-arrow-up-right')))))) + '</span>' +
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
      if (!e.target.closest('#heroSearch')) hideHeroSuggest();
    });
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
        if (searchOverlay.hidden && $('#productModal').hidden && !$('#cartDrawer').classList.contains('is-open')) {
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
    cards.forEach(function (card) {
      var cats = (card.dataset.cats || '').split(' ');
      var match = currentFilter === 'all' || cats.indexOf(currentFilter) !== -1;
      card.hidden = !match;
      if (match) {
        shown += 1;
        card.classList.add('is-visible');
      }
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
      cartBody.innerHTML = '<div class="checkout-success">' +
        '<span class="checkout-success__icon">' + icon('i-check') + '</span>' +
        '<h3>下单成功（并没有）</h3>' +
        '<p>感谢参与恶搞！由于本公司不存在，这笔订单已进入量子叠加态：既已下单，又没下单。<br>全球总销量仍为 <strong>0 条</strong>。</p>' +
        '<button class="btn btn--primary btn--block" type="button" data-continue>继续逛逛绿化带</button>' +
        '</div>';
      cartFoot.innerHTML = '<p class="cart-note" style="margin:0;text-align:center">本页面为虚构恶搞作品，不会产生任何真实交易。</p>';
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
        '<p class="cart-item__meta">' + p.kicker + ' · 采购方式：面议</p>' +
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
    cartFoot.innerHTML = '<div class="cart-summary"><span>合计（' + totalCount + ' 件）</span><strong>面议</strong></div>' +
      '<p class="cart-note">全球总销量长期保持 0 条，价格体系尚在量子叠加中。结算仅为恶搞演示，不会产生真实订单。</p>' +
      '<button class="btn btn--primary btn--block" type="button" data-checkout>去结算（并不会发货）' + icon('i-arrow-right') + '</button>';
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
        renderCart();
        openFocus(cartDrawer, '[data-continue]');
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
      '<p class="modal__fineprint">※ 恶搞产品，现实中不存在。绿化带不是食品，请勿食用。</p>' +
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
          toast('采购暗号已复制，快拿去（并不会有人回复）');
        }).catch(function () {
          toast(fallbackCopy(code) ? '采购暗号已复制，快拿去（并不会有人回复）' : '复制失败，请手动复制暗号');
        });
      } else {
        toast(fallbackCopy(code) ? '采购暗号已复制，快拿去（并不会有人回复）' : '复制失败，请手动复制暗号');
      }
    });
  })();

  /* ---------- 全局键盘：Esc 关闭浮层 + 焦点循环 ---------- */
  doc.addEventListener('keydown', function (e) {
    var modalOpen = productModal && !productModal.hidden;
    var searchOpen = searchOverlay && !searchOverlay.hidden;
    var cartOpen = cartDrawer && cartDrawer.classList.contains('is-open');

    if (e.key === 'Escape') {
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
      if (modalOpen) trapFocus(e, productModal.querySelector('.modal__panel'));
      else if (searchOpen) trapFocus(e, searchOverlay.querySelector('.search-overlay__panel'));
      else if (cartOpen) trapFocus(e, cartDrawer.querySelector('.drawer__panel'));
    }
  });

  /* 初始化：采购单空状态 + 产品筛选状态 */
  setFilter('all', true);
  renderCart();
  updateCartBadge(false);
})();
