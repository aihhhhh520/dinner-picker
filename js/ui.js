var AppUI = (function () {
  var els = {};
  var state = {};

  var SEASON_LIST = ['春', '夏', '秋', '冬'];
  var SEASON_ICON = { '春': '🌸', '夏': '🌻', '秋': '🍁', '冬': '❄️' };
  var FESTIVAL_LIST = [
    { key: '春节', icon: '🧧' },
    { key: '元宵', icon: '🏮' },
    { key: '清明', icon: '🌿' },
    { key: '端午', icon: '🎋' },
    { key: '中秋', icon: '🥮' },
    { key: '冬至', icon: '❄️' },
    { key: '腊八', icon: '🥣' }
  ];
  var COMBO_OPTIONS = [
    { key: '3c1s', label: '三菜一汤', dishCount: 3, soupCount: 1 },
    { key: '2c1s', label: '两菜一汤', dishCount: 2, soupCount: 1 }
  ];
  var MODE_TABS = [
    { key: 'random', icon: '🎲', label: '随机' },
    { key: 'season', icon: '🌸', label: '季节' },
    { key: 'festival', icon: '🎉', label: '节日' },
    { key: 'combo', icon: '🍽️', label: '套餐' }
  ];

  function cacheElements() {
    els = {
      modeTabs: document.getElementById('modeTabs'),
      subTabWrap: document.getElementById('subTabWrap'),
      subTabs: document.getElementById('subTabs'),
      resultCard: document.getElementById('resultCard'),
      resultText: document.getElementById('resultText'),
      resultTag: document.getElementById('resultTag'),
      comboResult: document.getElementById('comboResult'),
      comboTitle: document.getElementById('comboTitle'),
      comboList: document.getElementById('comboList'),
      actionBtn: document.getElementById('actionBtn'),
      historyText: document.getElementById('historyText'),
      historyDish: document.getElementById('historyDish')
    };
  }

  function renderModeTabs() {
    var html = '';
    for (var i = 0; i < MODE_TABS.length; i++) {
      var t = MODE_TABS[i];
      html += '<span class="mode-tab' + (t.key === state.mode ? ' active' : '') + '" data-mode="' + t.key + '">' + t.icon + ' ' + t.label + '</span>';
    }
    els.modeTabs.innerHTML = html;
  }

  function renderSeasonTabs(selected) {
    var html = '';
    for (var i = 0; i < SEASON_LIST.length; i++) {
      var s = SEASON_LIST[i];
      html += '<span class="sub-tab' + (s === selected ? ' active' : '') + '" data-season="' + s + '">' + SEASON_ICON[s] + ' ' + s + '</span>';
    }
    els.subTabs.innerHTML = html;
    els.subTabWrap.style.display = 'block';
  }

  function renderFestivalTabs(selected) {
    var html = '';
    for (var i = 0; i < FESTIVAL_LIST.length; i++) {
      var f = FESTIVAL_LIST[i];
      html += '<span class="sub-tab' + (f.key === selected ? ' active' : '') + '" data-festival="' + f.key + '">' + f.icon + ' ' + f.key + '</span>';
    }
    els.subTabs.innerHTML = html;
    els.subTabWrap.style.display = 'block';
  }

  function renderComboTabs(selected) {
    var html = '';
    for (var i = 0; i < COMBO_OPTIONS.length; i++) {
      var c = COMBO_OPTIONS[i];
      html += '<span class="sub-tab' + (c.key === selected ? ' active' : '') + '" data-combo="' + c.key + '">' + c.label + '</span>';
    }
    els.subTabs.innerHTML = html;
    els.subTabWrap.style.display = 'block';
  }

  function hideSubTabs() {
    els.subTabWrap.style.display = 'none';
  }

  function showSingleResult(dish, tagText) {
    els.resultText.style.display = 'block';
    els.resultText.textContent = dish || '???';
    els.comboResult.style.display = 'none';
    if (tagText) {
      els.resultTag.textContent = tagText;
      els.resultTag.style.display = 'inline-block';
    } else {
      els.resultTag.style.display = 'none';
    }
    animateResult();
  }

  function showComboResult(items, comboKey) {
    els.resultText.style.display = 'none';
    els.resultTag.style.display = 'none';
    els.comboResult.style.display = 'block';

    var label = '';
    for (var i = 0; i < COMBO_OPTIONS.length; i++) {
      if (COMBO_OPTIONS[i].key === comboKey) { label = COMBO_OPTIONS[i].label; break; }
    }
    els.comboTitle.textContent = '🍽️ ' + label + ' 推荐';

    var html = '';
    var dishIcon = '<span class="combo-icon">🥇</span>';
    var soupIcon = '<span class="combo-icon">🥣</span>';
    for (var j = 0; j < items.length; j++) {
      var typeClass = AppLogic.classifyItem(items[j]) === '汤' ? 'soup-item' : 'dish-item';
      var icon = AppLogic.classifyItem(items[j]) === '汤' ? soupIcon : dishIcon;
      html += '<div class="combo-item ' + typeClass + '">' + icon + '<span>' + items[j].name + '</span></div>';
    }
    els.comboList.innerHTML = html;

    var allItems = els.comboList.querySelectorAll('.combo-item');
    for (var k = 0; k < allItems.length; k++) {
      allItems[k].classList.remove('bounce');
    }
    void els.comboList.offsetWidth;
    for (var k2 = 0; k2 < allItems.length; k2++) {
      allItems[k2].classList.add('bounce');
    }
    setTimeout(function () {
      var items2 = els.comboList.querySelectorAll('.combo-item');
      for (var k3 = 0; k3 < items2.length; k3++) {
        items2[k3].classList.remove('bounce');
      }
    }, 300);
  }

  function animateResult() {
    els.resultText.classList.remove('bounce');
    void els.resultText.offsetWidth;
    els.resultText.classList.add('bounce');
  }

  function renderHistory(dish, isCombo) {
    if (dish && dish !== '???') {
      els.historyDish.textContent = dish;
      els.historyText.style.display = 'block';
    } else {
      els.historyText.style.display = 'none';
    }
  }

  function updateActionBtn(mode) {
    var text = '🎲 随机选一个';
    if (mode === 'season') text = '🔄 换一道';
    if (mode === 'festival') text = '🔄 换一道';
    if (mode === 'combo') text = '🔄 换一套';
    els.actionBtn.textContent = text;
  }

  function getTagText(mode, subKey, dishObj) {
    if (mode === 'season' && subKey) {
      return SEASON_ICON[subKey] + ' ' + subKey + '季时令';
    }
    if (mode === 'festival' && subKey) {
      var icon = '🎉';
      for (var i = 0; i < FESTIVAL_LIST.length; i++) {
        if (FESTIVAL_LIST[i].key === subKey) { icon = FESTIVAL_LIST[i].icon; break; }
      }
      return icon + ' ' + subKey + '必吃';
    }
    if (mode === 'random' && dishObj) {
      if (dishObj.festival) return '🎉 ' + dishObj.festival + '特色';
      if (dishObj.season.length < 4 && dishObj.season.length > 0) {
        var s = dishObj.season[0];
        return SEASON_ICON[s] + ' ' + s + '季时令';
      }
    }
    return '';
  }

  function getSubKey(mode, state) {
    if (mode === 'season') return state.season || AppLogic.getCurrentSeason();
    if (mode === 'festival') return state.festival || AppLogic.getDefaultFestival();
    if (mode === 'combo') return state.comboKey || '3c1s';
    return null;
  }

  function doPick() {
    if (state.mode === 'combo') {
      doPickCombo();
      return;
    }
    var subKey = getSubKey(state.mode, state);
    var pool;
    if (state.mode === 'random') {
      pool = menu;
    } else if (state.mode === 'season') {
      pool = AppLogic.filterBySeason(subKey);
    } else if (state.mode === 'festival') {
      pool = AppLogic.filterByFestival(subKey);
    }
    if (!pool || pool.length === 0) {
      showSingleResult('暂无菜品');
      renderHistory(state.lastDish);
      return;
    }
    var picked = AppLogic.pickRandom(pool, state.lastDish);
    if (!picked) {
      showSingleResult('暂无菜品');
      return;
    }
    var tagText = getTagText(state.mode, subKey, picked);
    showSingleResult(picked.name, tagText);
    renderHistory(state.lastDish);
    state.lastDish = picked.name;
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastDish, picked.name);
  }

  function doPickCombo() {
    var option;
    for (var i = 0; i < COMBO_OPTIONS.length; i++) {
      if (COMBO_OPTIONS[i].key === state.comboKey) { option = COMBO_OPTIONS[i]; break; }
    }
    if (!option) option = COMBO_OPTIONS[0];

    var items = AppLogic.pickCombo(option.dishCount, option.soupCount);
    if (!items || items.length === 0) {
      showSingleResult('暂无菜品');
      return;
    }
    showComboResult(items, option.key);

    var names = [];
    for (var j = 0; j < items.length; j++) {
      names.push(items[j].name);
    }
    var comboStr = names.join('、');
    state.lastDish = comboStr;
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastDish, comboStr);
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastCombo, option.key);
  }

  function setMode(mode) {
    state.mode = mode;
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastMode, mode);
    renderModeTabs();
    updateActionBtn(mode);
    if (mode === 'random') {
      hideSubTabs();
      doPick();
    } else if (mode === 'season') {
      var season = state.season || AppLogic.getCurrentSeason();
      renderSeasonTabs(season);
      doPick();
    } else if (mode === 'festival') {
      var festival = state.festival || AppLogic.getDefaultFestival();
      renderFestivalTabs(festival);
      doPick();
    } else if (mode === 'combo') {
      var comboKey = state.comboKey || '3c1s';
      renderComboTabs(comboKey);
      doPick();
    }
  }

  function setSubSeason(season) {
    state.season = season;
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastSeason, season);
    renderSeasonTabs(season);
    doPick();
  }

  function setSubFestival(festival) {
    state.festival = festival;
    AppLogic.saveToStorage(AppLogic.STORAGE_KEYS.lastFestival, festival);
    renderFestivalTabs(festival);
    doPick();
  }

  function setComboOption(key) {
    state.comboKey = key;
    renderComboTabs(key);
    doPickCombo();
  }

  function bindEvents() {
    els.modeTabs.addEventListener('click', function (e) {
      var tab = e.target.closest('.mode-tab');
      if (!tab) return;
      var mode = tab.getAttribute('data-mode');
      if (mode === state.mode) return;
      setMode(mode);
    });

    els.subTabs.addEventListener('click', function (e) {
      var tab = e.target.closest('.sub-tab');
      if (!tab) return;
      if (state.mode === 'season') {
        var season = tab.getAttribute('data-season');
        if (season === state.season) return;
        setSubSeason(season);
      } else if (state.mode === 'festival') {
        var festival = tab.getAttribute('data-festival');
        if (festival === state.festival) return;
        setSubFestival(festival);
      } else if (state.mode === 'combo') {
        var comboKey = tab.getAttribute('data-combo');
        if (comboKey === state.comboKey) return;
        setComboOption(comboKey);
      }
    });

    els.actionBtn.addEventListener('click', function () {
      doPick();
    });
  }

  function init() {
    cacheElements();
    var saved = AppLogic.init();
    state.mode = saved.lastMode;
    state.season = saved.lastSeason;
    state.festival = saved.lastFestival;
    state.comboKey = saved.lastCombo || '3c1s';

    renderModeTabs();
    updateActionBtn(state.mode);

    if (state.mode === 'random') {
      hideSubTabs();
    } else if (state.mode === 'season') {
      renderSeasonTabs(state.season);
    } else if (state.mode === 'festival') {
      renderFestivalTabs(state.festival);
    } else if (state.mode === 'combo') {
      renderComboTabs(state.comboKey);
    }

    if (saved.lastDish) {
      if (state.mode === 'combo') {
        showSingleResult(saved.lastDish, '');
      } else {
        showSingleResult(saved.lastDish, '');
      }
      renderHistory(saved.lastDish);
      state.lastDish = saved.lastDish;
    } else {
      doPick();
      renderHistory('');
    }

    bindEvents();
  }

  return {
    init: init
  };
})();
