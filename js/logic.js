var AppLogic = (function () {
  var STORAGE_KEYS = {
    lastDish: 'dinner_lastDish',
    lastMode: 'dinner_lastMode',
    lastSeason: 'dinner_lastSeason',
    lastFestival: 'dinner_lastFestival',
    lastCombo: 'dinner_lastCombo'
  };

  function getCurrentSeason() {
    var month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) return '春';
    if (month >= 6 && month <= 8) return '夏';
    if (month >= 9 && month <= 11) return '秋';
    return '冬';
  }

  function getFestivalByMonth(month) {
    var map = {
      1: { name: '腊八', month: 1 },
      2: { name: '春节', month: 2 },
      4: { name: '清明', month: 4 },
      6: { name: '端午', month: 6 },
      9: { name: '中秋', month: 9 },
      12: { name: '冬至', month: 12 }
    };
    if (map[month]) return map[month].name;
    var all = Object.values(map);
    all.sort(function (a, b) { return a.month - b.month; });
    for (var i = 0; i < all.length; i++) {
      if (all[i].month >= month) return all[i].name;
    }
    return all[0].name;
  }

  function getDefaultFestival() {
    var month = new Date().getMonth() + 1;
    return getFestivalByMonth(month);
  }

  function filterBySeason(season) {
    return menu.filter(function (item) {
      return item.season.indexOf(season) !== -1;
    });
  }

  function filterByFestival(festival) {
    return menu.filter(function (item) {
      return item.festival === festival;
    });
  }

  function pickRandom(pool, exclude) {
    if (!pool || pool.length === 0) return null;
    if (exclude === undefined || exclude === null) exclude = '';
    var maxAttempts = 10;
    for (var i = 0; i < maxAttempts; i++) {
      var idx = Math.floor(Math.random() * pool.length);
      if (pool[idx].name !== exclude || pool.length <= 1) {
        return pool[idx];
      }
    }
    var fallback = Math.floor(Math.random() * pool.length);
    return pool[fallback];
  }

  function classifyItem(item) {
    var name = item.name;
    if (name.indexOf('汤') !== -1 || name.indexOf('羹') !== -1) return '汤';
    if (name.indexOf('饭') !== -1 || name.indexOf('面') !== -1 || name.indexOf('粉') !== -1 ||
        name.indexOf('饺') !== -1 || name.indexOf('包') !== -1 || name.indexOf('饼') !== -1 ||
        name.indexOf('馍') !== -1 || name.indexOf('粥') !== -1 || name.indexOf('团') !== -1 ||
        name ==='糍粑' || name ==='年糕' || name ==='粽子' || name ==='月饼' ||
        name ==='八宝饭' || name ==='发糕' || name ==='煎饼果子' || name ==='烤冷面') {
      return '主食';
    }
    return '菜';
  }

  function getDishesPool() {
    return menu.filter(function (item) {
      return classifyItem(item) === '菜';
    });
  }

  function getSoupsPool() {
    return menu.filter(function (item) {
      return classifyItem(item) === '汤';
    });
  }

  function pickCombo(numDishes, numSoups) {
    var dishes = getDishesPool();
    var soups = getSoupsPool();
    var result = [];
    var usedNames = {};

    for (var i = 0; i < numDishes; i++) {
      var picked = null;
      for (var attempt = 0; attempt < 20; attempt++) {
        var idx = Math.floor(Math.random() * dishes.length);
        var candidate = dishes[idx];
        if (!usedNames[candidate.name] || dishes.length <= numDishes) {
          picked = candidate;
          break;
        }
      }
      if (!picked) {
        picked = dishes[Math.floor(Math.random() * dishes.length)];
      }
      result.push(picked);
      usedNames[picked.name] = true;
    }

    for (var j = 0; j < numSoups; j++) {
      var pickedSoup = null;
      for (var attempt2 = 0; attempt2 < 20; attempt2++) {
        var idx2 = Math.floor(Math.random() * soups.length);
        var candidate2 = soups[idx2];
        if (!usedNames[candidate2.name] || soups.length <= numSoups) {
          pickedSoup = candidate2;
          break;
        }
      }
      if (!pickedSoup) {
        pickedSoup = soups[Math.floor(Math.random() * soups.length)];
      }
      result.push(pickedSoup);
      usedNames[pickedSoup.name] = true;
    }

    return result;
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function loadFromStorage(key) {
    try {
      return localStorage.getItem(key) || '';
    } catch (e) {
      return '';
    }
  }

  function init() {
    return {
      lastDish: loadFromStorage(STORAGE_KEYS.lastDish) || '',
      lastMode: loadFromStorage(STORAGE_KEYS.lastMode) || 'random',
      lastSeason: loadFromStorage(STORAGE_KEYS.lastSeason) || getCurrentSeason(),
      lastFestival: loadFromStorage(STORAGE_KEYS.lastFestival) || getDefaultFestival(),
      lastCombo: loadFromStorage(STORAGE_KEYS.lastCombo) || ''
    };
  }

  return {
    getCurrentSeason: getCurrentSeason,
    getDefaultFestival: getDefaultFestival,
    getFestivalByMonth: getFestivalByMonth,
    filterBySeason: filterBySeason,
    filterByFestival: filterByFestival,
    pickRandom: pickRandom,
    classifyItem: classifyItem,
    pickCombo: pickCombo,
    saveToStorage: saveToStorage,
    loadFromStorage: loadFromStorage,
    init: init,
    STORAGE_KEYS: STORAGE_KEYS
  };
})();
