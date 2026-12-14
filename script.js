// ========== قائمة الموبايل (شغالة في كل الصفحات) ==========
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// ========== بيانات ألعاب PS5 وصورها ==========
const gamesLibrary = {
  "PES 19":           { img: "images/pes19.jpg",   cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "PES 21":           { img: "images/pes21.jpg",   cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "FIFA 19":          { img: "images/fifa19.jpg",  cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "FC 25":            { img: "images/fc25.jpg",    cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "FC 26":            { img: "images/fc26.jpg",    cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "FC 27":            { img: "images/fc27.jpg",    cat: "كرة قدم", icon: "⚽", theme: "theme-football" },
  "GTA 6":            { img: "images/gta6.jpg",    cat: "عالم مفتوح", icon: "🌴", theme: "theme-gta" },
  "God of War":       { img: "images/gow.jpg",     cat: "أكشن ومغامرة", icon: "🪓", theme: "theme-gow" },
  "Crash":            { img: "images/crash.jpg",   cat: "مغامرة وسباق", icon: "🦊", theme: "theme-crash" },
  "Tomb Raider":      { img: "images/tomb.jpg",    cat: "مغامرة", icon: "🏹", theme: "theme-tomb" },
  "Call of Duty III": { img: "images/cod3.jpg",    cat: "شوتر وحرب", icon: "🔫", theme: "theme-cod" },
  "Call of Duty IV":  { img: "images/cod4.jpg",    cat: "شوتر وحرب", icon: "🔫", theme: "theme-cod" }
};

// ========== توزيع الألعاب على الـ 5 أجهزة ==========
const ps5Devices = [
  {
    id: 1,
    name: "جهاز 1",
    games: ["PES 19", "GTA 6", "FC 27", "FIFA 19"]
  },
  {
    id: 2,
    name: "جهاز 2",
    games: ["PES 19", "GTA 6", "FC 27", "God of War", "Crash"]
  },
  {
    id: 3,
    name: "جهاز 3",
    games: ["PES 19", "FIFA 19", "PES 21", "Tomb Raider", "Call of Duty III"]
  },
  {
    id: 4,
    name: "جهاز 4",
    games: ["PES 19", "FIFA 19", "PES 21", "Tomb Raider", "Call of Duty III", "FC 25"]
  },
  {
    id: 5,
    name: "جهاز 5",
    games: ["PES 19", "FIFA 19", "PES 21", "Tomb Raider", "Call of Duty IV", "FC 26"]
  }
];

// ========== تشغيل صفحة PS5 ==========
const ps5Grid = document.getElementById('ps5DevicesGrid');
const ps5Search = document.getElementById('ps5Search');
const filterBtns = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

let selectedDevice = 'all';

function renderPS5Devices(searchTerm = '') {
  if (!ps5Grid) return;

  ps5Grid.innerHTML = '';
  const query = searchTerm.trim().toLowerCase();
  let visibleCount = 0;

  ps5Devices.forEach(device => {
    // فلترة حسب زرار الجهاز
    if (selectedDevice !== 'all' && String(device.id) !== selectedDevice) {
      return;
    }

    // فلترة حسب البحث
    const matchesSearch = query === '' || device.games.some(game => game.toLowerCase().includes(query));
    if (!matchesSearch) return;

    visibleCount++;

    const gamesHTML = device.games.map(gameName => {
      const info = gamesLibrary[gameName] || { img: "", cat: "PS5", icon: "🎮", theme: "theme-cod" };
      const isMatch = query !== '' && gameName.toLowerCase().includes(query);

      return `
        <div class="game-poster-card ${isMatch ? 'highlight' : ''}">
          <div class="game-poster-fallback ${info.theme}">${info.icon}</div>
          <img src="${info.img}" alt="${gameName}" class="game-poster-img" onerror="this.style.display='none'">
          <div class="game-poster-overlay">
            <div class="game-poster-title">${gameName}</div>
            <div class="game-poster-cat">${info.cat}</div>
          </div>
        </div>
      `;
    }).join('');

    const card = document.createElement('div');
    card.className = 'ps5-device-card';
    card.innerHTML = `
      <div class="device-header">
        <span class="device-num">🎮 ${device.name} (PS5)</span>
        <span class="device-badge">${device.games.length} ألعاب</span>
      </div>
      <div class="games-poster-grid">
        ${gamesHTML}
      </div>
    `;

    ps5Grid.appendChild(card);
  });

  if (noResults) {
    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

if (ps5Grid) {
  renderPS5Devices();

  // البحث اللحظي
  ps5Search.addEventListener('input', (e) => {
    renderPS5Devices(e.target.value);
  });

  // أزرار الفلترة
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDevice = btn.dataset.device;
      renderPS5Devices(ps5Search.value);
    });
  });
}

// ========== بيانات وتشغيل صفحة PC ==========
const pcGames = [
  { name: "Fortnite",             img: "images/fortnite.jpg",  cat: "باتل رويال",    icon: "🪂", theme: "theme-br" },
  { name: "PUBG",                 img: "images/pubg.jpg",      cat: "باتل رويال",    icon: "🪖", theme: "theme-br" },
  { name: "Free Fire",            img: "images/freefire.jpg",  cat: "باتل رويال",    icon: "🔥", theme: "theme-br" },
  { name: "Call of Duty Warzone", img: "images/warzone.jpg",   cat: "باتل رويال",    icon: "🎯", theme: "theme-cod" },
  { name: "Valorant",             img: "images/valorant.jpg",  cat: "شوتر",          icon: "🔫", theme: "theme-fps" },
  { name: "CrossFire",            img: "images/crossfire.jpg", cat: "شوتر",          icon: "💥", theme: "theme-fps" },
  { name: "Medal of Honor",       img: "images/medal.jpg",     cat: "شوتر",          icon: "🎖️", theme: "theme-cod" },
  { name: "League of Legends",    img: "images/lol.jpg",       cat: "أكشن ومغامرة",  icon: "⚔️", theme: "theme-moba" },
  { name: "GTA 5",                img: "images/gta5.jpg",      cat: "أكشن ومغامرة",  icon: "🌴", theme: "theme-gta" },
  { name: "Tomb Raider",          img: "images/tomb.jpg",      cat: "أكشن ومغامرة",  icon: "🏹", theme: "theme-tomb" },
  { name: "Blur",                 img: "images/blur.jpg",      cat: "سباق ورياضة",   icon: "🏎️", theme: "theme-race" },
  { name: "Rocket League",        img: "images/rocket.jpg",    cat: "سباق ورياضة",   icon: "⚽", theme: "theme-rocket" }
];

const pcGamesGrid = document.getElementById('pcGamesGrid');
const pcSearch = document.getElementById('pcSearch');
const pcFilterBtns = document.querySelectorAll('#pcFilters .filter-btn');
const pcNoResults = document.getElementById('pcNoResults');

let selectedPCCat = 'all';

function renderPCGames(searchTerm = '') {
  if (!pcGamesGrid) return;

  pcGamesGrid.innerHTML = '';
  const query = searchTerm.trim().toLowerCase();

  const filtered = pcGames.filter(game => {
    const matchCat = selectedPCCat === 'all' || game.cat === selectedPCCat;
    const matchText = query === '' || game.name.toLowerCase().includes(query) || game.cat.includes(query);
    return matchCat && matchText;
  });

  filtered.forEach(game => {
    const isMatch = query !== '' && game.name.toLowerCase().includes(query);
    const card = document.createElement('div');
    card.className = `game-poster-card ${isMatch ? 'highlight' : ''}`;
    card.innerHTML = `
      <div class="game-poster-fallback ${game.theme}">${game.icon}</div>
      <img src="${game.img}" alt="${game.name}" class="game-poster-img" onerror="this.style.display='none'">
      <div class="game-poster-overlay">
        <div class="game-poster-title">${game.name}</div>
        <div class="game-poster-cat">${game.cat}</div>
      </div>
    `;
    pcGamesGrid.appendChild(card);
  });

  if (pcNoResults) {
    pcNoResults.style.display = filtered.length === 0 ? 'block' : 'none';
  }
}

if (pcGamesGrid) {
  renderPCGames();

  pcSearch.addEventListener('input', (e) => {
    renderPCGames(e.target.value);
  });

  pcFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pcFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPCCat = btn.dataset.cat;
      renderPCGames(pcSearch.value);
    });
  });
}