(() => {
  "use strict";

  const SAVE_KEY = "quan_nho_dau_hem_save_v1";

  const CITIES = {
    hcm: {
      id: "hcm",
      name: "TP. HCM",
      icon: "🏙️",
      desc: "Khách rất đông, tip cao nhưng mặt bằng đắt.",
      rent: 120000,
      quotaBonus: 2,
      priceMult: 1.15,
      flowerDiscount: 1.0,
    },
    hanoi: {
      id: "hanoi",
      name: "Hà Nội",
      icon: "🍂",
      desc: "Cân bằng, khách thích trà và hoa tươi.",
      rent: 95000,
      quotaBonus: 1,
      priceMult: 1.05,
      flowerDiscount: 0.95,
    },
    dalat: {
      id: "dalat",
      name: "Đà Lạt",
      icon: "🌲",
      desc: "Giá nhập hoa rẻ hơn 25%, khí hậu mát mẻ.",
      rent: 80000,
      quotaBonus: 0,
      priceMult: 1.0,
      flowerDiscount: 0.75,
    },
    cantho: {
      id: "cantho",
      name: "Cần Thơ",
      icon: "🛶",
      desc: "Chi phí mặt bằng nhẹ nhàng, khách dễ tính.",
      rent: 60000,
      quotaBonus: 0,
      priceMult: 0.95,
      flowerDiscount: 0.95,
    },
  };

  const STALLS = {
    flower: {
      id: "flower",
      name: "Tiệm Hoa",
      icon: "🌸",
      desc: "Gói bó hoa, chọn giấy & nơ theo ý khách. Coi chừng hoa héo!",
      unlockCost: 900000,
      basePrice: 85000,
      groups: [
        { key: "main", label: "Chọn hoa chính", required: true, options: ["hoa_hong", "huong_duong", "hoa_ly", "hoa_lan"] },
        { key: "wrap", label: "Chọn giấy gói", required: true, options: ["giay_kraft", "giay_lua", "giay_do"] },
        { key: "extra", label: "Phụ kiện kèm", required: false, multi: true, options: ["no_ruy_bang", "thiep_chuc", "la_bac"] },
      ],
    },
    tea: {
      id: "tea",
      name: "Quán Trà Sữa",
      icon: "🧋",
      desc: "Pha chế đúng cốt trà, độ ngọt và topping khách dặn.",
      unlockCost: 1100000,
      basePrice: 48000,
      groups: [
        { key: "main", label: "Chọn cốt nước", required: true, options: ["tra_sua", "hong_tra", "ca_phe_sua", "matcha"] },
        { key: "sweet", label: "Độ ngọt / đá", required: true, fixed: ["Ít ngọt", "Vừa", "Ngọt đậm"] },
        { key: "extra", label: "Topping thêm", required: false, multi: true, options: ["tran_chau", "thach_dua", "kem_cheese"] },
      ],
    },
    rice: {
      id: "rice",
      name: "Xe Cơm Tấm",
      icon: "🍚",
      desc: "Bán cơm sườn, xôi mặn nóng hổi kèm topping đậm vị.",
      unlockCost: 1300000,
      basePrice: 55000,
      groups: [
        { key: "main", label: "Chọn món chính", required: true, options: ["com_suon", "xoi_man", "suon_bi_cha"] },
        { key: "extra", label: "Món ăn kèm", required: false, multi: true, options: ["trung_op", "mo_hanh", "cha_bong", "do_chua"] },
      ],
    },
  };

  const ITEMS = {
    // Hoa
    hoa_hong: { name: "Hoa hồng", icon: "🌹", cost: 28000, pack: 4, cat: "flower", spoil: true },
    huong_duong: { name: "Hướng dương", icon: "🌻", cost: 25000, pack: 4, cat: "flower", spoil: true },
    hoa_ly: { name: "Hoa ly", icon: "💐", cost: 34000, pack: 4, cat: "flower", spoil: true },
    hoa_lan: { name: "Lan hồ điệp", icon: "🪻", cost: 48000, pack: 3, cat: "flower", spoil: true },
    giay_kraft: { name: "Giấy kraft", icon: "📜", cost: 10000, pack: 6, cat: "flower" },
    giay_lua: { name: "Giấy lụa kem", icon: "🤍", cost: 12000, pack: 6, cat: "flower" },
    giay_do: { name: "Giấy đỏ đô", icon: "🟥", cost: 12000, pack: 6, cat: "flower" },
    no_ruy_bang: { name: "Nơ ruy băng", icon: "🎀", cost: 8000, pack: 6, cat: "flower" },
    thiep_chuc: { name: "Thiệp chúc", icon: "💌", cost: 7000, pack: 6, cat: "flower" },
    la_bac: { name: "Lá bạc", icon: "🌿", cost: 9000, pack: 6, cat: "flower" },

    // Trà sữa
    tra_sua: { name: "Trà sữa", icon: "🧋", cost: 14000, pack: 6, cat: "tea" },
    hong_tra: { name: "Hồng trà", icon: "🍹", cost: 11000, pack: 6, cat: "tea" },
    ca_phe_sua: { name: "Cà phê sữa", icon: "☕", cost: 12000, pack: 6, cat: "tea" },
    matcha: { name: "Matcha đá xay", icon: "🍵", cost: 17000, pack: 5, cat: "tea" },
    tran_chau: { name: "Trân châu", icon: "⚫", cost: 8000, pack: 8, cat: "tea" },
    thach_dua: { name: "Thạch dừa", icon: "🥥", cost: 7000, pack: 8, cat: "tea" },
    kem_cheese: { name: "Kem cheese", icon: "🧀", cost: 10000, pack: 6, cat: "tea" },

    // Cơm tấm / Xôi
    com_suon: { name: "Cơm sườn", icon: "🥩", cost: 20000, pack: 5, cat: "rice" },
    xoi_man: { name: "Xôi mặn", icon: "🍙", cost: 15000, pack: 6, cat: "rice" },
    suon_bi_cha: { name: "Sườn bì chả", icon: "🍱", cost: 26000, pack: 4, cat: "rice" },
    trung_op: { name: "Trứng ốp la", icon: "🍳", cost: 8000, pack: 8, cat: "rice" },
    mo_hanh: { name: "Mỡ hành", icon: "🧄", cost: 5000, pack: 10, cat: "rice" },
    cha_bong: { name: "Chà bông", icon: "🥢", cost: 9000, pack: 8, cat: "rice" },
    do_chua: { name: "Đồ chua", icon: "🥕", cost: 6000, pack: 10, cat: "rice" },
  };

  const WEATHERS = [
    { id: "sunny", label: "☀️ Nắng đẹp", mult: 1.0, theme: "theme-morning" },
    { id: "breeze", label: "🌤️ Mát trời", mult: 1.12, theme: "theme-noon" },
    { id: "rain", label: "🌧️ Mưa rào", mult: 0.85, theme: "theme-rain" },
    { id: "flood", label: "🌊 Triều cường", mult: 0.72, theme: "theme-rain" },
  ];

  const EVENTS = [
    { id: "none", label: "", mult: 1.0, favor: null },
    { id: "ram", label: "🌕 Rằm - khách mua hoa đông", mult: 1.25, favor: "flower" },
    { id: "mung1", label: "🏮 Mùng Một - khai lộc đầu tháng", mult: 1.22, favor: "flower" },
    { id: "valentine", label: "💘 Valentine - giá hoa +20%", mult: 1.35, favor: "flower" },
    { id: "2010", label: "💐 20/10 - đơn hoa tấp nập", mult: 1.38, favor: "flower" },
    { id: "weekend", label: "🎉 Cuối tuần - quán nước đông khách", mult: 1.2, favor: "tea" },
    { id: "tet", label: "🧧 Không khí Tết - tip đậm tay", mult: 1.45, favor: null },
  ];

  const HOUSES = [
    { level: 0, name: "Phòng trọ nhỏ", icon: "🏚️", cost: 0, repBonus: 0 },
    { level: 1, name: "Nhà cấp 4 gác lửng", icon: "🏠", cost: 1500000, repBonus: 6 },
    { level: 2, name: "Nhà phố 2 tầng", icon: "🏡", cost: 4200000, repBonus: 14 },
    { level: 3, name: "Biệt thự sân vườn", icon: "🏰", cost: 9500000, repBonus: 30 },
  ];

  const VEHICLES = [
    { level: 0, name: "Xe đạp cũ", icon: "🚲", cost: 0, energySave: 0 },
    { level: 1, name: "Xe máy Wave", icon: "🛵", cost: 1800000, energySave: 2 },
    { level: 2, name: "Ô tô gia đình", icon: "🚗", cost: 7500000, energySave: 4 },
  ];

  const CUSTOMERS = [
    { name: "Chị Lan", avatar: "👩", tag: "Hàng xóm đầu hẻm", line: "Em ơi làm lẹ giúp chị kịp giờ đón con nha!" },
    { name: "Anh Minh", avatar: "👨", tag: "Dân văn phòng", line: "Làm đúng y như anh dặn nhé, chiều nay họp quan trọng." },
    { name: "Bé Na", avatar: "👧", tag: "Học sinh cấp 3", line: "Nay con được điểm 10, ghé ủng hộ tiệm nè!" },
    { name: "Cô Tư", avatar: "👵", tag: "Khách quen lâu năm", line: "Cứ từ từ làm cho khéo nha cháu, cô không vội." },
    { name: "Chú Bảy", avatar: "👴", tag: "Bác bảo vệ", line: "Bán hàng có tâm là lúc nào cũng đông khách thôi!" },
    { name: "Chị Vy", avatar: "👩‍🦰", tag: "Khách đặt tặng bạn", line: "Nhớ làm đẹp xíu để chị chụp hình khoe nha~" },
    { name: "Anh Khang", avatar: "🧔", tag: "Shipper công nghệ", line: "Chạy nắng cả buổi, ghé tiệm nạp năng lượng tí." },
    { name: "Bạn Huy", avatar: "🧑", tag: "Sinh viên", line: "Đang chạy deadline, mong quán làm chuẩn bài!" },
  ];

  const FISHES = [
    { name: "Cá rô đồng", icon: "🐟", value: 35000 },
    { name: "Cá lóc bông", icon: "🐠", value: 65000 },
    { name: "Cá diêu hồng", icon: "🐡", value: 85000 },
    { name: "Tôm càng xanh", icon: "🦐", value: 110000 },
    { name: "Cá chép vàng may mắn", icon: "🎏", value: 180000 },
  ];

  // State
  let setupCity = "hcm";
  let setupStall = "flower";
  let state = null;
  let activeTab = "counter";
  let muted = false;
  let currentCustomer = null;
  let draft = { main: null, wrap: null, sweet: "Vừa", extra: [] };
  let patienceTimer = null;
  let fishState = "idle"; // idle | waiting | bite
  let fishTimeout = null;
  let audioCtx = null;

  // Helpers
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n).toLocaleString("vi-VN") + " đ";
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  function playSound(type) {
    if (muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      if (type === "coin") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now); osc.stop(now + 0.26);
      } else if (type === "bad") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(560, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now); osc.stop(now + 0.07);
      } else if (type === "bell") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(740, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.2);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now); osc.stop(now + 0.46);
      }
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg, kind = "") {
    const el = $("toast");
    el.textContent = msg;
    el.className = "toast" + (kind ? " " + kind : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function addLog(text, amount = null) {
    state.today.logs.unshift({ text, amount });
    if (state.today.logs.length > 30) state.today.logs.pop();
    renderLog();
  }

  function saveGame() {
    if (!state) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function newState(cityId, starterStall) {
    const inv = {};
    Object.keys(ITEMS).forEach((k) => { inv[k] = 0; });
    // Starter pack so player can immediately sell right on Day 1
    if (starterStall === "flower") {
      inv.hoa_hong = 6; inv.huong_duong = 5; inv.hoa_ly = 4; inv.hoa_lan = 2;
      inv.giay_kraft = 6; inv.giay_lua = 6; inv.giay_do = 5;
      inv.no_ruy_bang = 5; inv.thiep_chuc = 4; inv.la_bac = 4;
    } else if (starterStall === "tea") {
      inv.tra_sua = 8; inv.hong_tra = 7; inv.ca_phe_sua = 7; inv.matcha = 5;
      inv.tran_chau = 8; inv.thach_dua = 8; inv.kem_cheese = 6;
    } else {
      inv.com_suon = 7; inv.xoi_man = 7; inv.suon_bi_cha = 5;
      inv.trung_op = 8; inv.mo_hanh = 10; inv.cha_bong = 6; inv.do_chua = 8;
    }

    const city = CITIES[cityId];
    return {
      city: cityId,
      day: 1,
      money: 2000000,
      rep: 10,
      energy: 100,
      maxEnergy: 100,
      unlockedStalls: [starterStall],
      activeStall: starterStall,
      inventory: inv,
      bankSavings: 0,
      bankLoan: 0,
      goldBars: 0,
      goldPrice: 8200000,
      staff: 0,
      fridge: false,
      houseLevel: 0,
      vehicleLevel: 0,
      fishCount: 0,
      combo: 0,
      weather: "sunny",
      event: "none",
      today: {
        served: 0,
        quota: 6 + city.quotaBonus,
        revenue: 0,
        tips: 0,
        fishIncome: 0,
        logs: [{ text: "Dì Út bàn giao quán cùng 2.000.000 đ vốn. Chúc khai trương hồng phát!", amount: null }],
      },
    };
  }

  function getDaySlot() {
    const ratio = state.today.served / Math.max(1, state.today.quota);
    if (ratio < 0.35) return { label: "Sáng", theme: "theme-morning" };
    if (ratio < 0.7) return { label: "Trưa", theme: "theme-noon" };
    if (ratio < 1) return { label: "Chiều", theme: "theme-evening" };
    return { label: "Tối", theme: "theme-night" };
  }

  // ============ SETUP SCREEN ============
  function renderSetup() {
    const cityBox = $("city-choices");
    cityBox.innerHTML = "";
    Object.values(CITIES).forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "choice-card" + (setupCity === c.id ? " selected" : "");
      btn.innerHTML = `
        <div class="choice-icon">${c.icon}</div>
        <div class="choice-title">${c.name}</div>
        <div class="choice-sub">${c.desc}<br/>Thuê mặt bằng: <b>${fmt(c.rent)}/ngày</b></div>
      `;
      btn.onclick = () => { setupCity = c.id; playSound("click"); renderSetup(); };
      cityBox.appendChild(btn);
    });

    const stallBox = $("stall-choices");
    stallBox.innerHTML = "";
    Object.values(STALLS).forEach((s) => {
      const btn = document.createElement("button");
      btn.className = "choice-card" + (setupStall === s.id ? " selected" : "");
      btn.innerHTML = `
        <div class="choice-icon">${s.icon}</div>
        <div class="choice-title">${s.name}</div>
        <div class="choice-sub">${s.desc}</div>
      `;
      btn.onclick = () => { setupStall = s.id; playSound("click"); renderSetup(); };
      stallBox.appendChild(btn);
    });

    $("btn-continue-game").classList.toggle("hidden", !loadGame());
  }

  // ============ HUD & NAVIGATION ============
  function renderHUD() {
    const city = CITIES[state.city];
    const w = WEATHERS.find((x) => x.id === state.weather) || WEATHERS[0];
    const ev = EVENTS.find((x) => x.id === state.event) || EVENTS[0];
    const slot = getDaySlot();

    $("hud-money").textContent = fmt(state.money);
    $("hud-day").textContent = state.day;
    $("hud-slot").textContent = slot.label;
    $("hud-weather").textContent = w.label;
    $("hud-rep").textContent = state.rep;
    $("hud-city-label").textContent = `${city.icon} ${city.name}`;

    const evEl = $("hud-event");
    if (ev.label) {
      evEl.textContent = ev.label;
      evEl.classList.remove("hidden");
    } else {
      evEl.classList.add("hidden");
    }

    const pct = Math.max(0, Math.min(100, (state.energy / state.maxEnergy) * 100));
    $("hud-energy-bar").style.width = pct + "%";
    $("hud-energy-text").textContent = `${Math.round(state.energy)}/${state.maxEnergy}`;
    $("day-served").textContent = state.today.served;
    $("day-quota").textContent = state.today.quota;
    $("day-revenue").textContent = fmt(state.today.revenue);

    document.body.className = w.id === "rain" || w.id === "flood" ? "theme-rain" : slot.theme;
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".tab-view").forEach((el) => el.classList.add("hidden"));
    $("tab-" + tab).classList.remove("hidden");
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    if (tab === "counter") renderCounter();
    if (tab === "market") renderMarket();
    if (tab === "finance") renderFinance();
    if (tab === "home") renderUpgrades();
    if (tab === "relax") renderRelax();
  }

  function renderLog() {
    const box = $("day-log");
    box.innerHTML = state.today.logs.map((l) => `
      <div class="log-item">
        <span>${l.text}</span>
        ${l.amount !== null ? `<strong style="color:${l.amount >= 0 ? 'var(--green)' : 'var(--red)'}">${l.amount >= 0 ? '+' : ''}${fmt(l.amount)}</strong>` : ''}
      </div>
    `).join("");
  }

  // ============ CUSTOMER & COUNTER ============
  function stopPatience() {
    if (patienceTimer) { clearInterval(patienceTimer); patienceTimer = null; }
  }

  function resetDraft() {
    draft = { main: null, wrap: null, sweet: "Vừa", extra: [] };
  }

  function pickAvailableStallForOrder() {
    const current = state.activeStall;
    if (hasMinimalStock(current)) return current;
    const alt = state.unlockedStalls.find((sid) => hasMinimalStock(sid));
    return alt || current;
  }

  function hasMinimalStock(stallId) {
    const stall = STALLS[stallId];
    const mainGroup = stall.groups.find((g) => g.key === "main");
    const hasMain = mainGroup.options.some((k) => state.inventory[k] > 0);
    if (!hasMain) return false;
    const wrapGroup = stall.groups.find((g) => g.key === "wrap");
    if (wrapGroup && !wrapGroup.options.some((k) => state.inventory[k] > 0)) return false;
    return true;
  }

  function generateCustomer() {
    stopPatience();
    resetDraft();
    if (state.today.served >= state.today.quota) {
      currentCustomer = null;
      renderCounter();
      return;
    }

    const stallId = state.activeStall;
    if (!hasMinimalStock(stallId)) {
      currentCustomer = null;
      renderCounter();
      return;
    }

    const stall = STALLS[stallId];
    const profile = rand(CUSTOMERS);
    const req = {};

    const mainOpts = stall.groups.find((g) => g.key === "main").options.filter((k) => state.inventory[k] > 0);
    req.main = rand(mainOpts);

    const wrapGroup = stall.groups.find((g) => g.key === "wrap");
    if (wrapGroup) {
      const wrapOpts = wrapGroup.options.filter((k) => state.inventory[k] > 0);
      req.wrap = rand(wrapOpts);
    }

    const sweetGroup = stall.groups.find((g) => g.key === "sweet");
    if (sweetGroup) {
      req.sweet = rand(sweetGroup.fixed);
    }

    const extraGroup = stall.groups.find((g) => g.key === "extra");
    const availExtras = extraGroup.options.filter((k) => state.inventory[k] > 0);
    req.extra = [];
    if (availExtras.length > 0 && Math.random() < 0.85) {
      const count = Math.min(availExtras.length, Math.random() < 0.45 ? 2 : 1);
      const shuffled = [...availExtras].sort(() => Math.random() - 0.5);
      req.extra = shuffled.slice(0, count);
    }

    const maxPatience = 38 + state.staff * 10 + (CITIES[state.city].id === "cantho" ? 6 : 0);
    currentCustomer = {
      stallId,
      profile,
      req,
      patience: maxPatience,
      maxPatience,
    };

    playSound("bell");
    renderCounter();
    patienceTimer = setInterval(() => {
      if (!currentCustomer || activeTab !== "counter") return;
      currentCustomer.patience -= 0.5;
      const fill = $("patience-fill");
      if (fill) {
        const pct = Math.max(0, (currentCustomer.patience / currentCustomer.maxPatience) * 100);
        fill.style.width = pct + "%";
      }
      if (currentCustomer.patience <= 0) {
        stopPatience();
        state.combo = 0;
        state.rep = Math.max(1, state.rep - 1);
        state.today.served += 1;
        addLog(`${currentCustomer.profile.name} đợi lâu quá nên bỏ đi...`, 0);
        showToast("Khách đợi lâu quá nên bỏ đi!", "bad");
        playSound("bad");
        currentCustomer = null;
        renderHUD();
        saveGame();
        setTimeout(() => { if (activeTab === "counter") generateCustomer(); }, 600);
      }
    }, 500);
  }

  function renderStallTabs() {
    const box = $("stall-tabs");
    box.innerHTML = "";
    Object.values(STALLS).forEach((s) => {
      const unlocked = state.unlockedStalls.includes(s.id);
      const btn = document.createElement("button");
      btn.className = "stall-tab" + (state.activeStall === s.id ? " active" : "") + (!unlocked ? " locked" : "");
      btn.innerHTML = unlocked ? `${s.icon} ${s.name}` : `🔒 ${s.name} (${fmt(s.unlockCost)})`;
      btn.onclick = () => {
        if (!unlocked) {
          switchTab("home");
          showToast(`Mở khóa ${s.name} trong mục Cơ ngơi nhé!`);
          return;
        }
        if (state.activeStall !== s.id) {
          state.activeStall = s.id;
          stopPatience();
          currentCustomer = null;
          playSound("click");
          renderCounter();
        }
      };
      box.appendChild(btn);
    });
  }

  function renderCounter() {
    renderStallTabs();
    renderHUD();
    renderLog();
    const area = $("counter-area");
    const stall = STALLS[state.activeStall];

    if (state.today.served >= state.today.quota) {
      area.innerHTML = `
        <div class="empty-state">
          <div class="big-emoji">🌙</div>
          <h3>Hết lượt khách hôm nay rồi!</h3>
          <p style="margin:8px 0 14px;">Bạn đã phục vụ xong ${state.today.served} khách. Có thể đi chợ nhập hàng, câu cá thư giãn, hoặc tổng kết sang ngày mới!</p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button class="btn-primary" onclick="window.__app.endDay()">🌙 Tổng kết & Sang ngày mới</button>
            <button class="btn-secondary" onclick="window.__app.switchTab('market')">🛒 Đi chợ trước</button>
          </div>
        </div>
      `;
      return;
    }

    if (!hasMinimalStock(state.activeStall)) {
      area.innerHTML = `
        <div class="empty-state">
          <div class="big-emoji">📦</div>
          <h3>${stall.name} hết nguyên liệu chính rồi!</h3>
          <p style="margin:8px 0 14px;">Ghé <b>Chợ hàng</b> để nhập thêm hoa, trà sữa hoặc cơm tấm nhé.</p>
          <button class="btn-primary" onclick="window.__app.switchTab('market')">🛒 Đi chợ nhập hàng ngay</button>
        </div>
      `;
      return;
    }

    if (!currentCustomer) {
      area.innerHTML = `
        <div class="empty-state">
          <div class="big-emoji">${stall.icon}</div>
          <h3>Quầy ${stall.name} đã sẵn sàng!</h3>
          <p style="margin:8px 0 14px;">Bấm nút bên dưới để mở cửa đón vị khách tiếp theo.</p>
          <button class="btn-primary" id="btn-call-customer">🛎️ Mời khách vào quầy</button>
        </div>
      `;
      $("btn-call-customer").onclick = generateCustomer;
      return;
    }

    const req = currentCustomer.req;
    const reqTags = [];
    if (req.main) reqTags.push({ label: `${ITEMS[req.main].icon} ${ITEMS[req.main].name}`, ok: draft.main === req.main });
    if (req.wrap) reqTags.push({ label: `${ITEMS[req.wrap].icon} ${ITEMS[req.wrap].name}`, ok: draft.wrap === req.wrap });
    if (req.sweet) reqTags.push({ label: `🧊 ${req.sweet}`, ok: draft.sweet === req.sweet });
    req.extra.forEach((k) => reqTags.push({ label: `${ITEMS[k].icon} ${ITEMS[k].name}`, ok: draft.extra.includes(k) }));

    const pct = Math.max(0, (currentCustomer.patience / currentCustomer.maxPatience) * 100);

    const groupsHtml = stall.groups.map((g) => {
      if (g.fixed) {
        return `
          <div>
            <div class="group-label"><span>${g.label}</span></div>
            <div class="opt-row">
              ${g.fixed.map((val) => `
                <button class="opt-btn ${draft.sweet === val ? 'selected' : ''}" data-group="sweet" data-val="${val}">${val}</button>
              `).join("")}
            </div>
          </div>
        `;
      }
      return `
        <div>
          <div class="group-label"><span>${g.label}</span><span>${g.multi ? 'Chọn nhiều được' : 'Chọn 1'}</span></div>
          <div class="opt-row">
            ${g.options.map((k) => {
              const item = ITEMS[k];
              const stock = state.inventory[k] || 0;
              const isSel = g.multi ? draft.extra.includes(k) : draft[g.key] === k;
              return `<button class="opt-btn ${isSel ? 'selected' : ''}" data-group="${g.key}" data-val="${k}" ${stock <= 0 ? 'disabled' : ''}>${item.icon} ${item.name} (${stock})</button>`;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");

    area.innerHTML = `
      <div class="counter-grid">
        <div class="customer-box">
          <div class="customer-top">
            <div class="avatar">${currentCustomer.profile.avatar}</div>
            <div>
              <div class="customer-name">${currentCustomer.profile.name}</div>
              <div class="customer-tag">${currentCustomer.profile.tag}</div>
            </div>
          </div>
          <div class="speech">“${currentCustomer.profile.line}”</div>
          <div>
            <div class="group-label"><span>Yêu cầu đơn hàng:</span></div>
            <div class="order-tags">
              ${reqTags.map((t) => `<span class="tag ${t.ok ? 'matched' : ''}">${t.ok ? '✓ ' : ''}${t.label}</span>`).join("")}
            </div>
          </div>
          <div>
            <div class="group-label"><span>Độ kiên nhẫn</span><span>Combo: x${state.combo}</span></div>
            <div class="bar"><div id="patience-fill" class="bar-fill patience" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="workbench">
          ${groupsHtml}
          <div class="action-bar">
            <button class="btn-secondary" id="btn-clear-draft">↩️ Làm lại</button>
            <button class="btn-primary" id="btn-serve">✅ Giao đơn ngay</button>
          </div>
        </div>
      </div>
    `;

    area.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.onclick = () => {
        const g = btn.dataset.group;
        const val = btn.dataset.val;
        if (g === "extra") {
          const idx = draft.extra.indexOf(val);
          if (idx >= 0) draft.extra.splice(idx, 1);
          else draft.extra.push(val);
        } else {
          draft[g] = val;
        }
        playSound("click");
        renderCounter();
      };
    });

    $("btn-clear-draft").onclick = () => { resetDraft(); playSound("click"); renderCounter(); };
    $("btn-serve").onclick = serveOrder;
  }

  function serveOrder() {
    if (!currentCustomer) return;
    const stall = STALLS[currentCustomer.stallId];
    const req = currentCustomer.req;

    if (!draft.main || (req.wrap && !draft.wrap)) {
      showToast("Chưa chọn đủ nguyên liệu chính!", "bad");
      playSound("bad");
      return;
    }

    // Deduct stock
    state.inventory[draft.main] = Math.max(0, state.inventory[draft.main] - 1);
    if (draft.wrap) state.inventory[draft.wrap] = Math.max(0, state.inventory[draft.wrap] - 1);
    draft.extra.forEach((k) => { state.inventory[k] = Math.max(0, state.inventory[k] - 1); });

    // Check accuracy
    let correct = 0;
    let totalChecks = 1;
    if (draft.main === req.main) correct++;
    if (req.wrap) { totalChecks++; if (draft.wrap === req.wrap) correct++; }
    if (req.sweet) { totalChecks++; if (draft.sweet === req.sweet) correct++; }
    const missingExtras = req.extra.filter((k) => !draft.extra.includes(k)).length;
    const extraWrong = draft.extra.filter((k) => !req.extra.includes(k)).length;
    const perfect = correct === totalChecks && missingExtras === 0 && extraWrong === 0;

    const city = CITIES[state.city];
    const ev = EVENTS.find((x) => x.id === state.event) || EVENTS[0];
    let price = (stall.basePrice + draft.extra.length * 14000) * city.priceMult;
    if (ev.favor === stall.id) price *= 1.18;

    let tip = 0;
    if (perfect) {
      state.combo += 1;
      const patienceBonus = currentCustomer.patience / currentCustomer.maxPatience;
      tip = Math.round((12000 + state.combo * 4000 + patienceBonus * 15000 + state.rep * 400) / 1000) * 1000;
      state.rep += 1;
    } else {
      state.combo = 0;
      price *= 0.6;
      state.rep = Math.max(1, state.rep - 1);
    }

    const totalEarn = Math.round((price + tip) / 1000) * 1000;
    const energyCost = Math.max(3, 8 - VEHICLES[state.vehicleLevel].energySave);
    state.energy = Math.max(0, state.energy - energyCost);
    state.money += totalEarn;
    state.today.revenue += totalEarn;
    state.today.tips += tip;
    state.today.served += 1;

    stopPatience();
    if (perfect) {
      playSound("coin");
      showToast(`Chuẩn quá! +${fmt(totalEarn)} (tip ${fmt(tip)})`, "good");
      addLog(`Phục vụ hoàn hảo cho ${currentCustomer.profile.name}`, totalEarn);
    } else {
      playSound("bad");
      showToast(`Giao chưa đúng lắm... +${fmt(totalEarn)}`, "bad");
      addLog(`Giao lệch món cho ${currentCustomer.profile.name}`, totalEarn);
    }

    currentCustomer = null;
    saveGame();
    renderHUD();
    renderCounter();
  }

  // ============ MARKET ============
  function renderMarket() {
    const city = CITIES[state.city];
    $("market-note").textContent = city.flowerDiscount < 1
      ? `Ưu đãi ${city.name}: hoa giảm ${Math.round((1 - city.flowerDiscount) * 100)}% giá nhập`
      : "Hoa tươi để qua ngày dễ héo nếu chưa có tủ mát!";
    const box = $("market-list");
    const visibleItems = Object.entries(ITEMS).filter(([, item]) => state.unlockedStalls.includes(item.cat));
    box.innerHTML = visibleItems.map(([key, item]) => {
      const unitMult = item.cat === "flower" ? city.flowerDiscount : 1;
      const packPrice = Math.round((item.cost * item.pack * 0.72 * unitMult) / 1000) * 1000;
      const stock = state.inventory[key] || 0;
      return `
        <div class="item-card">
          <div>
            <div class="item-meta">
              <span class="item-title">${item.icon} ${item.name}</span>
              <span class="stock-badge">Kho: ${stock}</span>
            </div>
            <div class="item-desc" style="margin-top:4px;">${STALLS[item.cat].name} · Gói ${item.pack} phần${item.spoil ? ' · Dễ héo' : ''}</div>
          </div>
          <div class="item-meta">
            <span class="price">${fmt(packPrice)}</span>
            <button class="btn-primary btn-sm" data-buy="${key}" data-price="${packPrice}" ${state.money < packPrice ? 'disabled' : ''}>Nhập +${item.pack}</button>
          </div>
        </div>
      `;
    }).join("");

    box.querySelectorAll("[data-buy]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.buy;
        const price = Number(btn.dataset.price);
        if (state.money < price) return;
        state.money -= price;
        state.inventory[key] = (state.inventory[key] || 0) + ITEMS[key].pack;
        playSound("click");
        showToast(`Đã nhập ${ITEMS[key].pack} ${ITEMS[key].name}`);
        addLog(`Nhập hàng: ${ITEMS[key].name}`, -price);
        saveGame();
        renderHUD();
        renderMarket();
      };
    });
  }

  // ============ FINANCE ============
  function renderFinance() {
    $("gold-price").textContent = fmt(state.goldPrice);
    const box = $("finance-area");
    box.innerHTML = `
      <div class="item-card">
        <div>
          <div class="item-title">💵 Gửi tiết kiệm ngân hàng</div>
          <div class="item-desc">Lãi suất <b>3%/ngày</b>. Đang gửi: <b>${fmt(state.bankSavings)}</b></div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-primary btn-sm" id="btn-dep-500">Gửi 500k</button>
          <button class="btn-secondary btn-sm" id="btn-wd-500">Rút 500k</button>
        </div>
      </div>

      <div class="item-card">
        <div>
          <div class="item-title">💳 Vay vốn kinh doanh</div>
          <div class="item-desc">Lãi vay <b>4%/ngày</b>. Đang nợ: <b>${fmt(state.bankLoan)}</b></div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-teal btn-sm" id="btn-loan-1m">Vay 1 triệu</button>
          <button class="btn-secondary btn-sm" id="btn-pay-500">Trả nợ 500k</button>
        </div>
      </div>

      <div class="item-card">
        <div>
          <div class="item-title">🥇 Vàng miếng tích trữ</div>
          <div class="item-desc">Giá biến động mỗi ngày. Đang giữ: <b>${state.goldBars} chỉ</b> (ước tính ${fmt(state.goldBars * state.goldPrice)})</div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-primary btn-sm" id="btn-buy-gold" ${state.money < state.goldPrice ? 'disabled' : ''}>Mua 1 chỉ</button>
          <button class="btn-secondary btn-sm" id="btn-sell-gold" ${state.goldBars <= 0 ? 'disabled' : ''}>Bán 1 chỉ</button>
        </div>
      </div>
    `;

    $("btn-dep-500").onclick = () => {
      if (state.money < 500000) return showToast("Không đủ 500.000đ tiền mặt!", "bad");
      state.money -= 500000; state.bankSavings += 500000;
      playSound("coin"); saveGame(); renderHUD(); renderFinance();
    };
    $("btn-wd-500").onclick = () => {
      if (state.bankSavings < 500000) return showToast("Số dư tiết kiệm không đủ!", "bad");
      state.bankSavings -= 500000; state.money += 500000;
      playSound("coin"); saveGame(); renderHUD(); renderFinance();
    };
    $("btn-loan-1m").onclick = () => {
      if (state.bankLoan >= 5000000) return showToast("Đã đạt hạn mức vay 5 triệu!", "bad");
      state.bankLoan += 1000000; state.money += 1000000;
      playSound("coin"); showToast("Đã giải ngân 1.000.000đ!", "good");
      saveGame(); renderHUD(); renderFinance();
    };
    $("btn-pay-500").onclick = () => {
      const pay = Math.min(500000, state.bankLoan);
      if (pay <= 0) return showToast("Bạn không có khoản nợ nào!");
      if (state.money < pay) return showToast("Không đủ tiền mặt để trả nợ!", "bad");
      state.money -= pay; state.bankLoan -= pay;
      playSound("coin"); showToast(`Đã trả ${fmt(pay)} tiền nợ.`, "good");
      saveGame(); renderHUD(); renderFinance();
    };
    $("btn-buy-gold").onclick = () => {
      if (state.money < state.goldPrice) return;
      state.money -= state.goldPrice; state.goldBars += 1;
      playSound("coin"); showToast("Đã mua 1 chỉ vàng!", "good");
      saveGame(); renderHUD(); renderFinance();
    };
    $("btn-sell-gold").onclick = () => {
      if (state.goldBars <= 0) return;
      state.goldBars -= 1; state.money += state.goldPrice;
      playSound("coin"); showToast(`Đã bán 1 chỉ vàng (+${fmt(state.goldPrice)})`, "good");
      saveGame(); renderHUD(); renderFinance();
    };
  }

  // ============ UPGRADES & HOME ============
  function renderUpgrades() {
    const house = HOUSES[state.houseLevel];
    const veh = VEHICLES[state.vehicleLevel];
    $("home-summary").textContent = `${house.icon} ${house.name} · ${veh.icon} ${veh.name}`;
    const box = $("upgrades-area");

    const cards = [];

    // Unlock stalls
    Object.values(STALLS).forEach((s) => {
      if (!state.unlockedStalls.includes(s.id)) {
        cards.push(`
          <div class="item-card">
            <div>
              <div class="item-title">${s.icon} Mở khóa ${s.name}</div>
              <div class="item-desc">${s.desc}</div>
            </div>
            <div class="item-meta">
              <span class="price">${fmt(s.unlockCost)}</span>
              <button class="btn-primary btn-sm" data-unlock="${s.id}" ${state.money < s.unlockCost ? 'disabled' : ''}>Mở tiệm</button>
            </div>
          </div>
        `);
      }
    });

    // Fridge
    if (!state.fridge) {
      cards.push(`
        <div class="item-card">
          <div>
            <div class="item-title">🧊 Tủ mát bảo quản hoa</div>
            <div class="item-desc">Giúp hoa tươi qua đêm không bị héo hao hụt!</div>
          </div>
          <div class="item-meta">
            <span class="price">${fmt(650000)}</span>
            <button class="btn-primary btn-sm" id="btn-buy-fridge" ${state.money < 650000 ? 'disabled' : ''}>Mua ngay</button>
          </div>
        </div>
      `);
    }

    // Staff
    const staffCost = 700000 + state.staff * 500000;
    cards.push(`
      <div class="item-card">
        <div>
          <div class="item-title">🧑‍🍳 Thuê nhân viên phụ bán (${state.staff}/3)</div>
          <div class="item-desc">Tăng thời gian kiên nhẫn của khách & phụ thu thêm +110k/ngày (lương 45k/ngày).</div>
        </div>
        <div class="item-meta">
          <span class="price">${state.staff >= 3 ? 'Đã tối đa' : fmt(staffCost)}</span>
          <button class="btn-primary btn-sm" id="btn-hire-staff" ${state.staff >= 3 || state.money < staffCost ? 'disabled' : ''}>Tuyển thêm</button>
        </div>
      </div>
    `);

    // House upgrade
    const nextHouse = HOUSES[state.houseLevel + 1];
    cards.push(`
      <div class="item-card">
        <div>
          <div class="item-title">${house.icon} Nhà ở: ${house.name}</div>
          <div class="item-desc">${nextHouse ? `Nâng cấp lên <b>${nextHouse.icon} ${nextHouse.name}</b> (+${nextHouse.repBonus} uy tín)` : 'Bạn đã sở hữu căn biệt thự mơ ước!'}</div>
        </div>
        <div class="item-meta">
          <span class="price">${nextHouse ? fmt(nextHouse.cost) : 'Tối đa'}</span>
          <button class="btn-primary btn-sm" id="btn-up-house" ${!nextHouse || state.money < nextHouse.cost ? 'disabled' : ''}>Xây nhà</button>
        </div>
      </div>
    `);

    // Vehicle upgrade
    const nextVeh = VEHICLES[state.vehicleLevel + 1];
    cards.push(`
      <div class="item-card">
        <div>
          <div class="item-title">${veh.icon} Phương tiện: ${veh.name}</div>
          <div class="item-desc">${nextVeh ? `Sắm <b>${nextVeh.icon} ${nextVeh.name}</b> giúp bớt tốn năng lượng khi bán hàng.` : 'Đã có ô tô vi vu khắp phố!'}</div>
        </div>
        <div class="item-meta">
          <span class="price">${nextVeh ? fmt(nextVeh.cost) : 'Tối đa'}</span>
          <button class="btn-primary btn-sm" id="btn-up-veh" ${!nextVeh || state.money < nextVeh.cost ? 'disabled' : ''}>Mua xe</button>
        </div>
      </div>
    `);

    box.innerHTML = cards.join("");

    box.querySelectorAll("[data-unlock]").forEach((btn) => {
      btn.onclick = () => {
        const sid = btn.dataset.unlock;
        const s = STALLS[sid];
        if (state.money < s.unlockCost) return;
        state.money -= s.unlockCost;
        state.unlockedStalls.push(sid);
        state.rep += 5;
        playSound("bell");
        showToast(`Chúc mừng mở khóa ${s.name}!`, "good");
        addLog(`Mở thêm tiệm mới: ${s.name}`, -s.unlockCost);
        saveGame(); renderHUD(); renderUpgrades();
      };
    });

    const fBtn = $("btn-buy-fridge");
    if (fBtn) fBtn.onclick = () => {
      state.money -= 650000; state.fridge = true;
      playSound("coin"); showToast("Đã mua tủ mát bảo quản hoa!", "good");
      saveGame(); renderHUD(); renderUpgrades();
    };

    $("btn-hire-staff").onclick = () => {
      if (state.staff >= 3 || state.money < staffCost) return;
      state.money -= staffCost; state.staff += 1;
      playSound("coin"); showToast("Đã tuyển thêm nhân viên phụ bán!", "good");
      saveGame(); renderHUD(); renderUpgrades();
    };

    $("btn-up-house").onclick = () => {
      if (!nextHouse || state.money < nextHouse.cost) return;
      state.money -= nextHouse.cost;
      state.houseLevel += 1;
      state.rep += nextHouse.repBonus;
      playSound("bell");
      showToast(`Chúc mừng xây xong ${nextHouse.name}!`, "good");
      addLog(`Xây nhà mới: ${nextHouse.name}`, -nextHouse.cost);
      saveGame(); renderHUD(); renderUpgrades();
    };

    $("btn-up-veh").onclick = () => {
      if (!nextVeh || state.money < nextVeh.cost) return;
      state.money -= nextVeh.cost;
      state.vehicleLevel += 1;
      playSound("bell");
      showToast(`Chúc mừng sắm ${nextVeh.name}!`, "good");
      addLog(`Mua xe mới: ${nextVeh.name}`, -nextVeh.cost);
      saveGame(); renderHUD(); renderUpgrades();
    };
  }

  // ============ FISHING / RELAX ============
  function renderRelax() {
    $("fish-count").textContent = state.fishCount;
    const bobber = $("pond-bobber");
    const status = $("pond-status");
    const btn = $("btn-fish");

    if (fishState === "idle") {
      bobber.className = "bobber";
      bobber.textContent = "🛟";
      status.textContent = "Thả cần để thư giãn, hồi năng lượng và kiếm thêm tiền nhé!";
      btn.textContent = "🎣 Thả cần câu";
    } else if (fishState === "waiting") {
      bobber.className = "bobber waiting";
      bobber.textContent = "🎣";
      status.textContent = "Phao đang nhấp nhô... chờ cá cắn câu!";
      btn.textContent = "⏳ Đang chờ cá...";
    } else if (fishState === "bite") {
      bobber.className = "bobber bite";
      bobber.textContent = "🐟";
      status.textContent = "GIẬT CẦN NGAY! Cá đang cắn câu!";
      btn.textContent = "⚡ Giật cần ngay!";
    }
  }

  function handleFishClick() {
    if (fishState === "idle") {
      fishState = "waiting";
      playSound("click");
      renderRelax();
      clearTimeout(fishTimeout);
      fishTimeout = setTimeout(() => {
        fishState = "bite";
        playSound("bell");
        renderRelax();
        fishTimeout = setTimeout(() => {
          if (fishState === "bite") {
            fishState = "idle";
            showToast("Chậm tay mất rồi, cá chạy mất!", "bad");
            renderRelax();
          }
        }, 1900);
      }, randInt(1600, 3200));
    } else if (fishState === "waiting") {
      clearTimeout(fishTimeout);
      fishState = "idle";
      showToast("Kéo sớm quá chưa dính cá!");
      renderRelax();
    } else if (fishState === "bite") {
      clearTimeout(fishTimeout);
      fishState = "idle";
      const fish = rand(FISHES);
      state.money += fish.value;
      state.today.fishIncome += fish.value;
      state.fishCount += 1;
      state.energy = Math.min(state.maxEnergy, state.energy + 8);
      playSound("coin");
      showToast(`Câu được ${fish.icon} ${fish.name}! +${fmt(fish.value)}`, "good");
      addLog(`Câu cá: ${fish.name}`, fish.value);
      saveGame(); renderHUD(); renderRelax();
    }
  }

  // ============ END OF DAY ============
  function endDay() {
    stopPatience();
    currentCustomer = null;

    const city = CITIES[state.city];
    const staffBonus = state.staff * 110000;
    const staffWages = state.staff * 45000;
    const savingsInterest = Math.round((state.bankSavings * 0.03) / 1000) * 1000;
    const loanInterest = Math.round((state.bankLoan * 0.04) / 1000) * 1000;
    const rent = city.rent;

    // Flower spoilage
    let spoiled = 0;
    if (!state.fridge) {
      Object.entries(ITEMS).forEach(([k, item]) => {
        if (item.spoil && state.inventory[k] > 0) {
          const loss = Math.min(state.inventory[k], Math.ceil(state.inventory[k] * 0.2));
          state.inventory[k] -= loss;
          spoiled += loss;
        }
      });
    }

    const netDelta = staffBonus - staffWages - loanInterest - rent;
    state.money += netDelta;
    state.bankSavings += savingsInterest;

    $("summary-title").textContent = `🌙 Tổng kết Ngày ${state.day}`;
    $("summary-body").innerHTML = `
      <div class="summary-row"><span>Số khách phục vụ</span><strong>${state.today.served} khách</strong></div>
      <div class="summary-row"><span>Doanh thu bán hàng</span><strong style="color:var(--green)">+${fmt(state.today.revenue)}</strong></div>
      <div class="summary-row"><span>Thu nhập câu cá</span><strong style="color:var(--green)">+${fmt(state.today.fishIncome)}</strong></div>
      ${staffBonus > 0 ? `<div class="summary-row"><span>Nhân viên phụ bán</span><strong style="color:var(--green)">+${fmt(staffBonus)}</strong></div>` : ''}
      ${savingsInterest > 0 ? `<div class="summary-row"><span>Lãi tiết kiệm (vào sổ)</span><strong style="color:var(--green)">+${fmt(savingsInterest)}</strong></div>` : ''}
      <div class="summary-row"><span>Tiền thuê mặt bằng</span><strong style="color:var(--red)">-${fmt(rent)}</strong></div>
      ${staffWages > 0 ? `<div class="summary-row"><span>Lương nhân viên</span><strong style="color:var(--red)">-${fmt(staffWages)}</strong></div>` : ''}
      ${loanInterest > 0 ? `<div class="summary-row"><span>Lãi vay ngân hàng</span><strong style="color:var(--red)">-${fmt(loanInterest)}</strong></div>` : ''}
      ${spoiled > 0 ? `<div class="summary-row"><span>Hoa bị héo qua đêm</span><strong style="color:var(--red)">-${spoiled} bông</strong></div>` : ''}
      <div class="summary-row" style="border-bottom:none; font-size:1.05rem;"><span>Tiền mặt hiện tại</span><strong>${fmt(state.money)}</strong></div>
    `;

    $("summary-modal").classList.remove("hidden");
    saveGame();
  }

  function startNextDay() {
    $("summary-modal").classList.add("hidden");
    state.day += 1;
    state.energy = state.maxEnergy;
    state.combo = 0;

    // Weather & Event
    state.weather = rand(WEATHERS).id;
    state.event = Math.random() < 0.45 ? rand(EVENTS.slice(1)).id : "none";

    // Gold fluctuation
    const delta = randInt(-450000, 520000);
    state.goldPrice = Math.max(6800000, Math.min(11000000, state.goldPrice + delta));

    const w = WEATHERS.find((x) => x.id === state.weather);
    const ev = EVENTS.find((x) => x.id === state.event);
    const city = CITIES[state.city];
    const quota = Math.max(5, Math.round((6 + city.quotaBonus + Math.floor(state.rep / 15)) * w.mult * ev.mult));

    state.today = {
      served: 0,
      quota,
      revenue: 0,
      tips: 0,
      fishIncome: 0,
      logs: [{ text: `Bắt đầu ngày ${state.day} (${w.label})${ev.label ? ' · ' + ev.label : ''}`, amount: null }],
    };

    playSound("bell");
    saveGame();
    switchTab("counter");
    renderHUD();
  }

  // ============ INIT ============
  function startGame(loadedState = null) {
    state = loadedState || newState(setupCity, setupStall);
    $("setup-screen").classList.add("hidden");
    $("game-app").classList.remove("hidden");
    $("bottom-nav").classList.remove("hidden");
    saveGame();
    switchTab("counter");
    renderHUD();
  }

  function bindGlobalEvents() {
    $("btn-start-game").onclick = () => { playSound("bell"); startGame(null); };
    $("btn-continue-game").onclick = () => {
      const saved = loadGame();
      if (saved) { playSound("bell"); startGame(saved); }
    };

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.onclick = () => { playSound("click"); switchTab(btn.dataset.tab); };
    });

    $("btn-mute").onclick = () => {
      muted = !muted;
      $("btn-mute").textContent = muted ? "🔇" : "🔊";
    };
    $("btn-save").onclick = () => { saveGame(); showToast("Đã lưu tiến trình vào trình duyệt!", "good"); };
    $("btn-reset").onclick = () => {
      if (confirm("Chơi lại từ đầu? Toàn bộ tiến trình hiện tại sẽ bị xóa.")) {
        stopPatience();
        localStorage.removeItem(SAVE_KEY);
        state = null;
        currentCustomer = null;
        $("game-app").classList.add("hidden");
        $("bottom-nav").classList.add("hidden");
        $("setup-screen").classList.remove("hidden");
        renderSetup();
      }
    };

    $("btn-end-day").onclick = endDay;
    $("btn-sleep-early").onclick = endDay;
    $("btn-next-day").onclick = startNextDay;
    $("btn-fish").onclick = handleFishClick;
    $("btn-rest-tea").onclick = () => {
      if (state.money < 15000) return showToast("Không đủ 15.000đ mua trà đá!", "bad");
      state.money -= 15000;
      state.energy = Math.min(state.maxEnergy, state.energy + 25);
      playSound("coin");
      showToast("Trà đá mát lạnh! +25 năng lượng", "good");
      saveGame(); renderHUD();
    };
  }

  window.__app = { switchTab, endDay };

  bindGlobalEvents();
  renderSetup();
})();
