(() => {
  const ROUTE_URLS = {
    walk: "https://routing.openstreetmap.de/routed-foot/route/v1/driving/",
    ride: "https://routing.openstreetmap.de/routed-car/route/v1/driving/"
  };

  const STORAGE_KEY = "baguio_day_plan_v2";
  const GUIDE_SEEN_KEY = "baguio_seen_guide_v1";
  const STATE_KEY = "baguio_ui_state_v1";

  let currentDay = 1;
  let userLocation = null;
  let manualOriginPlace = null;
  let watchId = null;
  let userMarker = null;
  let routeLayer = null;
  let lastTouristSpot = null;
  let activeRouteTarget = null;
  let activeRouteMode = "walk";
  let isFullDayRoute = false;

  function saveUiState() {
    try {
      const payload = {
        currentDay,
        manualOriginId: manualOriginPlace ? manualOriginPlace.id : null,
        activeRouteTargetId: activeRouteTarget ? activeRouteTarget.id : null,
        activeRouteMode,
        isFullDayRoute
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
    } catch (_e) {}
  }

  function loadUiState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function findPlaceById(id) {
    if (!id) return null;
    if (id === CONDO.id) return CONDO;
    if (id === BUS_TERMINAL.id) return BUS_TERMINAL;
    return PLACES.find((p) => p.id === id) || null;
  }

  function getDefaultDayPlan() {
    return { 1: [], 2: [], 3: [] };
  }

  function loadDayPlan() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed[1]) && Array.isArray(parsed[2]) && Array.isArray(parsed[3])) {
          return parsed;
        }
      }
    } catch (_e) { }
    return getDefaultDayPlan();
  }

  function saveDayPlan() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dayPlan));
    } catch (_e) { }
  }

  let dayPlan = loadDayPlan();

  // DOM elements
  const menuBtn = document.getElementById("menu-btn");
  const spotsPillBtn = document.getElementById("spots-pill-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const navDrawer = document.getElementById("nav-drawer");
  const openGuideBtn = document.getElementById("open-guide-btn");
  const headerGuideBtn = document.getElementById("header-guide-btn");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");

  const dayButtons = document.querySelectorAll(".day-btn");
  const dayThemeEl = document.getElementById("day-theme");
  const mapSearchBtn = document.getElementById("map-search-btn");
  const sectionHeadingEl = document.getElementById("section-heading");
  const chooseSpotsBtn = document.getElementById("choose-spots-btn");
  const connectAllBtn = document.getElementById("connect-all-btn");
  const spotListEl = document.getElementById("spot-list");
  const locateBtn = document.getElementById("locate-btn");
  const foodBarBtn = document.getElementById("food-bar-btn");
  const condoBtn = document.getElementById("condo-btn");

  const routeBannerEl = document.getElementById("route-banner");
  const routeBodyEl = document.getElementById("route-body");
  const toggleRouteBtn = document.getElementById("toggle-route-btn");
  const routeTitleEl = document.getElementById("route-title");
  const routeStatsEl = document.getElementById("route-stats");
  const routeModeBtns = document.querySelectorAll("[data-switch-mode]");
  const commuteGuideEl = document.getElementById("commute-guide");
  const routeErrorEl = document.getElementById("route-error");
  const askFoodBtn = document.getElementById("ask-food-btn");
  const clearRouteBtn = document.getElementById("clear-route-btn");

  const sheetBackdrop = document.getElementById("sheet-backdrop");
  const bottomSheet = document.getElementById("bottom-sheet");
  const sheetTitle = document.getElementById("sheet-title");
  const sheetBody = document.getElementById("sheet-body");
  const sheetCloseBtn = document.getElementById("sheet-close-btn");

  // Initialize Leaflet Map at Baguio center / Condo
  const map = L.map("map", {
    center: [16.4135, 120.5985],
    zoom: 14,
    zoomControl: true,
    markerZoomAnimation: false
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const dayMarkersLayer = L.layerGroup().addTo(map);
  const exploreLayer = L.layerGroup();

  function updateExploreVisibility() {
    if (map.getZoom() >= 13) {
      if (!map.hasLayer(exploreLayer)) {
        map.addLayer(exploreLayer);
      }
    } else {
      if (map.hasLayer(exploreLayer)) {
        map.removeLayer(exploreLayer);
      }
    }
  }
  map.on("zoomend", updateExploreVisibility);
  updateExploreVisibility();

  // Condo Marker (always visible & highlighted)
  const condoIcon = L.divIcon({
    className: "special-pin-wrap",
    html: `
      <div class="special-pin-circle pin-condo">🏠</div>
      <span class="special-pin-label">Condo</span>
    `,
    iconSize: [46, 46],
    iconAnchor: [23, 23]
  });

  const condoMarker = L.marker([CONDO.lat, CONDO.lng], { icon: condoIcon, zIndexOffset: 900 }).addTo(map);
  condoMarker.on("click", () => {
    openSpotSheet(CONDO, true);
  });

  // Victory Liner Bus Drop-off Marker (always visible & highlighted)
  const busIcon = L.divIcon({
    className: "special-pin-wrap",
    html: `
      <div class="special-pin-circle pin-bus">🚌</div>
      <span class="special-pin-label bus">Victory Liner</span>
    `,
    iconSize: [46, 46],
    iconAnchor: [23, 23]
  });

  const busMarker = L.marker([BUS_TERMINAL.lat, BUS_TERMINAL.lng], { icon: busIcon, zIndexOffset: 900 }).addTo(map);
  busMarker.on("click", () => {
    openSpotSheet(BUS_TERMINAL, true);
  });

  // --- Helpers ---
  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistance(meters) {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  }

  function formatDuration(seconds) {
    const mins = Math.max(1, Math.round(seconds / 60));
    if (mins < 60) {
      return `${mins} min`;
    }
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs} hr ${rem} min` : `${hrs} hr`;
  }

  function buildGoogleMapsUrl(fromLat, fromLng, toLat, toLng, mode) {
    const travelmode = mode === "walk" ? "walking" : mode === "jeep" ? "transit" : "driving";
    return `https://www.google.com/maps/dir/?api=1&origin=${fromLat},${fromLng}&destination=${toLat},${toLng}&travelmode=${travelmode}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- Hamburger Drawer ---
  function openDrawer() {
    drawerBackdrop.classList.remove("hidden");
    navDrawer.classList.remove("hidden");
    menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawerBackdrop.classList.add("hidden");
    navDrawer.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  menuBtn.addEventListener("click", openDrawer);
  spotsPillBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  // --- Bottom Sheet Management (One popup at a time) ---
  function openSheet(title, htmlContent) {
    closeDrawer();
    sheetTitle.textContent = title;
    sheetBody.innerHTML = htmlContent;
    sheetBackdrop.classList.remove("hidden");
    bottomSheet.classList.remove("hidden");
  }

  function closeSheet() {
    sheetBackdrop.classList.add("hidden");
    bottomSheet.classList.add("hidden");
    sheetBody.innerHTML = "";
  }

  sheetCloseBtn.addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);

  function openSpotSheet(spot, isSpecialPin = false) {
    const isBus = spot.id === BUS_TERMINAL.id;
    const tipLabel = isBus ? "🚌 Pagbaba ng bus:" : isSpecialPin ? "📍 Note:" : "📸 Photo tip:";
    const timeLabel = isSpecialPin ? "📍 Location:" : "🕒 Best time:";
    const timeValue = isSpecialPin ? spot.subtitle : spot.bestTime;

    const busToCondoBtn = isBus
      ? `<button type="button" id="bus-to-condo-btn" class="btn btn-outline sheet-compact-btn">🏠 Route: Victory Liner → Condo</button>`
      : "";

    const imHereBtnHtml = `<button type="button" id="im-here-btn" class="btn btn-outline sheet-compact-btn">📍 I'm here (Start routes from here)</button>`;

    const heroHtml = spot.image
      ? `
        <div class="sheet-hero">
          <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" />
          <div class="sheet-hero-badges">
            ${spot.rating ? `<span class="rating-pill">★ ${spot.rating} (${escapeHtml(spot.reviews)})</span>` : ""}
            ${spot.tag ? `<span class="vibe-pill">${escapeHtml(spot.tag)}</span>` : ""}
          </div>
        </div>
      `
      : spot.rating
        ? `<p class="spot-meta-row" style="margin-bottom:10px;"><span class="rating-pill">★ ${spot.rating} (${escapeHtml(spot.reviews)})</span>${spot.tag ? `<span class="vibe-pill">${escapeHtml(spot.tag)}</span>` : ""}</p>`
        : "";

    const feeHtml = spot.fee
      ? `<p><strong>🎟️ Entrance Fee:</strong> ${escapeHtml(spot.fee)}</p>`
      : "";
    const trafficHtml = spot.traffic
      ? `<div class="traffic-banner">🚦 <strong>Traffic:</strong> ${escapeHtml(spot.traffic)}</div>`
      : "";

    const html = `
      ${heroHtml}
      ${feeHtml}
      <p><strong>${tipLabel}</strong> ${escapeHtml(spot.photoTip)}</p>
      <p><strong>${timeLabel}</strong> ${escapeHtml(timeValue)}</p>
      ${trafficHtml}
      <div class="sheet-actions-3">
        <button type="button" class="btn btn-primary" data-route-mode="walk">🚶 Lakad</button>
        <button type="button" class="btn btn-accent" data-route-mode="jeep">🚌 Jeep</button>
        <button type="button" class="btn btn-secondary" data-route-mode="ride">🚕 Taxi</button>
      </div>
      ${imHereBtnHtml}
      ${busToCondoBtn}
    `;
    openSheet(spot.name, html);

    document.getElementById("im-here-btn").addEventListener("click", () => {
      manualOriginPlace = spot;
      saveUiState();
      updateUserMarker(spot.lat, spot.lng);
      map.setView([spot.lat, spot.lng], 16, { animate: true });
      closeSheet();
    });

    if (isBus) {
      document.getElementById("bus-to-condo-btn").addEventListener("click", () => {
        closeSheet();
        startRouteTo(CONDO, "ride", {
          askFoodAfter: false,
          customOrigin: {
            lat: BUS_TERMINAL.lat,
            lng: BUS_TERMINAL.lng,
            label: "From Victory Liner"
          }
        });
      });
    }

    sheetBody.querySelectorAll("[data-route-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-route-mode");
        closeSheet();
        startRouteTo(spot, mode, { askFoodAfter: !isSpecialPin && spot.type === "tourist" });
      });
    });
  }

  // --- Always show all Food Pins on Explore Layer (auto-hidden when zoomed out <= 13) ---
  function renderAllFoodPins() {
    PLACES.filter((p) => p.type === "food").forEach((f) => {
      const icon = L.divIcon({
        className: "custom-pin pin-food",
        html: "🍽️",
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });
      const marker = L.marker([f.lat, f.lng], { icon }).addTo(exploreLayer);
      marker.on("click", () => {
        map.setView([f.lat, f.lng], 17, { animate: true });
        openSpotSheet(f, false);
      });
    });
  }

  // --- Day Rendering ---
  function renderDay(day) {
    currentDay = day;
    dayButtons.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.day) === day);
    });

    dayThemeEl.textContent = `Day ${day} • ${DAY_INFO[day].theme}`;
    sectionHeadingEl.textContent = `Day ${day} Spots`;
    dayMarkersLayer.clearLayers();
    exploreLayer.clearLayers();
    renderAllFoodPins();

    const selectedIds = dayPlan[day] || [];
    const allTouristSpots = PLACES.filter((p) => p.type === "tourist");
    const daySpots = selectedIds
      .map((id) => allTouristSpots.find((p) => p.id === id))
      .filter(Boolean);
    spotsPillBtn.textContent = `${daySpots.length} ${daySpots.length === 1 ? "spot" : "spots"}`;
    connectAllBtn.classList.toggle("hidden", daySpots.length < 2);

    const boundsPoints = [[CONDO.lat, CONDO.lng]];
    spotListEl.innerHTML = "";

    // Always render ALL tourist spots on the map (no number merging); highlight added spots
    allTouristSpots.forEach((spot) => {
      const planIdx = selectedIds.indexOf(spot.id);
      const inPlan = planIdx !== -1;
      const emojiChar = spot.tag ? spot.tag.split(" ")[0] : "📍";
      const imgOrEmoji = spot.image
        ? `<img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" />`
        : `<span>${emojiChar}</span>`;

      const pinHtml = inPlan
        ? `
          <span class="pin-plan-badge">✓ ${planIdx + 1}</span>
          <div class="pin-photo">${imgOrEmoji}</div>
          <span class="pin-plan-label">${escapeHtml(spot.name)}</span>
        `
        : `<div class="pin-photo">${imgOrEmoji}</div>`;

      const icon = L.divIcon({
        className: `pin-photo-wrap${inPlan ? " in-plan" : ""}`,
        html: pinHtml,
        iconSize: inPlan ? [56, 56] : [40, 40],
        iconAnchor: inPlan ? [28, 28] : [20, 20]
      });

      const marker = L.marker([spot.lat, spot.lng], {
        icon,
        zIndexOffset: inPlan ? 700 : 100
      }).addTo(dayMarkersLayer);

      marker.on("click", () => {
        openSpotSheet(spot);
      });
    });
    updateExploreVisibility();

    if (daySpots.length === 0) {
      spotListEl.innerHTML = `
        <div class="empty-day-msg">
          No spots in Day ${day} itinerary yet.<br />
          Tap any photo pin on the map, or tap <strong>"➕ Add / Edit"</strong> above!
        </div>
      `;
    }

    daySpots.forEach((spot, index) => {
      const pinNum = index + 1;
      boundsPoints.push([spot.lat, spot.lng]);

      const emojiChar = spot.tag ? spot.tag.split(" ")[0] : "📍";

      // Compact Spot Card inside Tara Plano Drawer
      const isSelected = activeRouteTarget && activeRouteTarget.id === spot.id;
      const card = document.createElement("article");
      card.className = `spot-card${isSelected ? " active-spot" : ""}`;
      card.dataset.spotId = spot.id;
      const thumbHtml = spot.image
        ? `<img class="spot-thumb" src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" loading="lazy" />`
        : `<span class="picker-emoji-thumb" style="width:100%;height:100%;">${emojiChar}</span>`;

      card.innerHTML = `
        <div class="spot-card-header">
          <div class="spot-thumb-wrap">
            ${thumbHtml}
            <span class="spot-num-badge">${pinNum}</span>
          </div>
          <div class="spot-title-meta">
            <h4>${escapeHtml(spot.name)}</h4>
            <div class="spot-meta-row">
              <span class="rating-pill">★ ${spot.rating}</span>
              <span class="vibe-pill">${escapeHtml(spot.tag)}</span>
              ${spot.fee ? `<span class="fee-pill">🎟️ ${escapeHtml(spot.fee)}</span>` : ""}
            </div>
          </div>
          <span class="spot-tap-hint">Info ›</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary" data-walk>🚶 Lakad</button>
          <button type="button" class="btn btn-accent" data-jeep>🚌 Jeep</button>
          <button type="button" class="btn btn-secondary" data-ride>🚕 Taxi</button>
        </div>
      `;

      card.querySelector(".spot-card-header").addEventListener("click", () => {
        closeDrawer();
        map.setView([spot.lat, spot.lng], 16, { animate: true });
        openSpotSheet(spot);
      });

      card.querySelector("[data-walk]").addEventListener("click", () => {
        closeDrawer();
        startRouteTo(spot, "walk", { askFoodAfter: true });
      });

      card.querySelector("[data-jeep]").addEventListener("click", () => {
        closeDrawer();
        startRouteTo(spot, "jeep", { askFoodAfter: true });
      });

      card.querySelector("[data-ride]").addEventListener("click", () => {
        closeDrawer();
        startRouteTo(spot, "ride", { askFoodAfter: true });
      });

      spotListEl.appendChild(card);
    });

    if (!routeLayer && boundsPoints.length > 1) {
      map.fitBounds(boundsPoints, { padding: [36, 36] });
    }
  }

  dayButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      clearRoute();
      renderDay(Number(btn.dataset.day));
      saveUiState();
    });
  });

  // --- Per-day Spot Chooser (with Suggested, Filters & Search) ---
  const DAY_SUGGESTED_IDS = {
    1: ["cathedral", "session-road", "burnham-park", "night-market", "sm-baguio", "baguio-museum"],
    2: ["mines-view", "good-shepherd", "wright-park", "the-mansion", "camp-john-hay", "botanical-garden", "teachers-camp"],
    3: ["public-market", "mirador-park", "lourdes-grotto", "bencab-museum", "tam-awan-village", "bell-church"]
  };

  function openDayChooserSheet() {
    const allTouristSpots = PLACES.filter((p) => p.type === "tourist")
      .slice()
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));

    let searchQuery = "";
    let activeFilter = "suggested"; // "suggested" | "top" | "nearby" | "all"

    const html = `
      <div class="picker-controls">
        <input
          type="search"
          id="picker-search-input"
          class="picker-search-input"
          placeholder="🔍 Search all ${allTouristSpots.length} spots..."
          aria-label="Search spots"
        />
        <div class="picker-filter-row">
          <button type="button" class="filter-chip active" data-filter="suggested">✨ Suggested</button>
          <button type="button" class="filter-chip" data-filter="top">⭐ 4.6+</button>
          <button type="button" class="filter-chip" data-filter="nearby">🚶 Near Condo</button>
          <button type="button" class="filter-chip" data-filter="all">All (${allTouristSpots.length})</button>
          <span id="picker-count" class="picker-count"></span>
        </div>
      </div>
      <div id="picker-list" class="picker-list"></div>
      <div class="sheet-actions picker-sticky-actions">
        <button type="button" id="picker-reset-btn" class="btn btn-outline">🗑️ Clear Day</button>
        <button type="button" id="picker-done-btn" class="btn btn-primary">✓ Done</button>
      </div>
    `;

    openSheet(`Add spots • Day ${currentDay}`, html);

    const searchInput = document.getElementById("picker-search-input");
    const filterBtns = sheetBody.querySelectorAll("[data-filter]");
    const pickerListEl = document.getElementById("picker-list");
    const pickerCountEl = document.getElementById("picker-count");

    function renderPickerItems() {
      const selectedIds = dayPlan[currentDay] || [];
      const q = searchQuery.trim().toLowerCase();
      const suggestedSet = DAY_SUGGESTED_IDS[currentDay] || [];

      const filtered = allTouristSpots.filter((spot) => {
        if (q) {
          const haystack = `${spot.name} ${spot.tag || ""} ${spot.photoTip || ""}`.toLowerCase();
          return haystack.includes(q);
        }
        if (activeFilter === "suggested") {
          return suggestedSet.includes(spot.id) || selectedIds.includes(spot.id);
        }
        if (activeFilter === "top") {
          return (spot.rating || 0) >= 4.6;
        }
        if (activeFilter === "nearby") {
          return haversineKm(CONDO.lat, CONDO.lng, spot.lat, spot.lng) <= 1.6;
        }
        return true;
      });

      pickerCountEl.textContent = `${filtered.length} shown`;

      if (filtered.length === 0) {
        pickerListEl.innerHTML = `<div class="empty-day-msg">No spots match your search.</div>`;
        return;
      }

      pickerListEl.innerHTML = filtered
        .map((spot) => {
          const isChecked = selectedIds.includes(spot.id);
          const emojiChar = spot.tag ? spot.tag.split(" ")[0] : "📍";
          const thumbHtml = spot.image
            ? `<img class="picker-thumb" src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" loading="lazy" />`
            : `<span class="picker-emoji-thumb">${emojiChar}</span>`;
          const isSuggested = suggestedSet.includes(spot.id);
          const dayLabel = isSuggested ? `✨ Suggested for Day ${currentDay}` : spot.day ? `Day ${spot.day} spot` : "Extra spot";

          return `
            <label class="picker-item ${isChecked ? "selected" : ""}">
              <input type="checkbox" value="${escapeHtml(spot.id)}" ${isChecked ? "checked" : ""} />
              ${thumbHtml}
              <span class="picker-item-text">
                <span class="picker-item-name">${escapeHtml(spot.name)}</span>
                <span class="spot-meta-row">
                  <span class="rating-pill">★ ${spot.rating} (${escapeHtml(spot.reviews)})</span>
                  <span class="vibe-pill">${escapeHtml(spot.tag)}</span>
                </span>
                <span class="picker-item-sub">${dayLabel}</span>
              </span>
            </label>
          `;
        })
        .join("");

      pickerListEl.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
          const id = checkbox.value;
          const label = checkbox.closest(".picker-item");
          if (checkbox.checked) {
            if (!dayPlan[currentDay].includes(id)) {
              dayPlan[currentDay].push(id);
            }
            label.classList.add("selected");
          } else {
            dayPlan[currentDay] = dayPlan[currentDay].filter((item) => item !== id);
            label.classList.remove("selected");
          }
          saveDayPlan();
          renderDay(currentDay);
        });
      });
    }

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderPickerItems();
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderPickerItems();
      });
    });

    document.getElementById("picker-reset-btn").addEventListener("click", () => {
      dayPlan[currentDay] = [];
      saveDayPlan();
      renderDay(currentDay);
      renderPickerItems();
    });

    document.getElementById("picker-done-btn").addEventListener("click", closeSheet);

    renderPickerItems();
  }

  chooseSpotsBtn.addEventListener("click", openDayChooserSheet);

  // --- Map Search & Zoom to Place ---
  function openMapSearchSheet() {
    const allSearchable = [
      { ...CONDO, tag: "🏠 Condo", rating: null },
      { ...BUS_TERMINAL, tag: "🚌 Bus Drop-off", rating: null },
      ...PLACES
    ];

    const html = `
      <div class="picker-controls">
        <input
          type="search"
          id="map-search-input"
          class="picker-search-input"
          placeholder="🔍 Type spot, kainan, condo, or bus..."
          aria-label="Search map places"
        />
      </div>
      <div id="map-search-results" class="picker-list"></div>
    `;

    openSheet("🔍 Find on Map", html);

    const inputEl = document.getElementById("map-search-input");
    const resultsEl = document.getElementById("map-search-results");

    function renderResults() {
      const q = inputEl.value.trim().toLowerCase();
      const matches = allSearchable.filter((p) => {
        if (!q) return true;
        const text = `${p.name} ${p.tag || ""} ${p.type || ""} ${p.photoTip || ""}`.toLowerCase();
        return text.includes(q);
      });

      if (matches.length === 0) {
        resultsEl.innerHTML = `<div class="empty-day-msg">No places found.</div>`;
        return;
      }

      resultsEl.innerHTML = matches
        .map((p, idx) => {
          const fallbackEmoji = p.type === "food" ? "🍽️" : p.tag ? p.tag.split(" ")[0] : "📍";
          const thumbHtml = p.image
            ? `<img class="picker-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />`
            : `<span class="picker-emoji-thumb">${fallbackEmoji}</span>`;
          const typeLabel = p.type === "food" ? "🍽️ Kainan" : p.tag || "📍 Place";

          return `
            <button type="button" class="picker-item search-result-btn" data-search-idx="${idx}">
              ${thumbHtml}
              <span class="picker-item-text">
                <span class="picker-item-name">${escapeHtml(p.name)}</span>
                <span class="spot-meta-row">
                  ${p.rating ? `<span class="rating-pill">★ ${p.rating}</span>` : ""}
                  <span class="vibe-pill">${escapeHtml(typeLabel)}</span>
                </span>
              </span>
            </button>
          `;
        })
        .join("");

      resultsEl.querySelectorAll("[data-search-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = matches[Number(btn.getAttribute("data-search-idx"))];
          closeSheet();
          map.setView([chosen.lat, chosen.lng], 17, { animate: true });
          const isSpecial = chosen.id === CONDO.id || chosen.id === BUS_TERMINAL.id;
          openSpotSheet(chosen, isSpecial);
        });
      });
    }

    inputEl.addEventListener("input", renderResults);
    renderResults();
    setTimeout(() => inputEl.focus(), 80);
  }

  mapSearchBtn.addEventListener("click", openMapSearchSheet);

  // --- Geolocation (Live Blue Dot) ---
  function updateUserMarker(lat, lng) {
    userLocation = { lat, lng };
    if (!userMarker) {
      const blueDotIcon = L.divIcon({
        className: "user-blue-dot",
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });
      userMarker = L.marker([lat, lng], { icon: blueDotIcon, zIndexOffset: 1000 }).addTo(map);
    } else {
      userMarker.setLatLng([lat, lng]);
    }
  }

  function showLocationHelpSheet() {
    const html = `
      <p>Can't get your location right now. You can still use the map (routes will start from the <strong>Condo</strong>).</p>
      <p><strong>How to turn on Location:</strong></p>
      <p>1. Open this link in <strong>Chrome</strong> or <strong>Safari</strong> (not inside Messenger).</p>
      <p>2. Tap the lock or settings icon beside the website link at the top.</p>
      <p>3. Set <strong>Location → Allow</strong>, then tap <strong>"Nasaan ako?"</strong> again.</p>
    `;
    openSheet("Turn on Location", html);
  }

  function startWatchingLocation(centerOnFix = false) {
    if (!("geolocation" in navigator)) {
      openSheet("No GPS", "<p>GPS location isn't supported here. Routes will start from the Condo.</p>");
      return;
    }

    if (watchId !== null && userLocation && centerOnFix) {
      map.setView([userLocation.lat, userLocation.lng], 16, { animate: true });
      return;
    }

    if (centerOnFix) {
      locateBtn.textContent = "📍 Finding you...";
    }

    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
    }

    let centeredOnce = false;
    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        updateUserMarker(latitude, longitude);
        locateBtn.textContent = "📍 Nasaan ako?";
        if (centerOnFix && !centeredOnce) {
          centeredOnce = true;
          map.setView([latitude, longitude], 16, { animate: true });
        }
      },
      (err) => {
        locateBtn.textContent = "📍 Nasaan ako?";
        if (err.code === 1) {
          showLocationHelpSheet();
        } else if (centerOnFix) {
          openSheet(
            "Weak GPS signal",
            "<p>Can't find your exact spot yet. Try stepping outside or tap <strong>Nasaan ako?</strong> again.</p>"
          );
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000
      }
    );
  }

  locateBtn.addEventListener("click", () => {
    manualOriginPlace = null;
    saveUiState();
    startWatchingLocation(true);
  });

  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions
      .query({ name: "geolocation" })
      .then((res) => {
        if (res.state === "granted") {
          startWatchingLocation(false);
        }
      })
      .catch(() => { });
  }

  // --- Routing ---
  function highlightActiveCard(spotId) {
    document.querySelectorAll(".spot-card").forEach((card) => {
      card.classList.toggle("active-spot", card.dataset.spotId === spotId);
    });
  }

  function setRouteMinimized(minimized) {
    routeBannerEl.classList.toggle("minimized", minimized);
    routeBodyEl.classList.toggle("hidden", minimized);
    toggleRouteBtn.textContent = minimized ? "▴ Show" : "▾ Hide";
  }

  toggleRouteBtn.addEventListener("click", () => {
    const isMin = routeBannerEl.classList.contains("minimized");
    setRouteMinimized(!isMin);
  });

  function clearRoute() {
    if (routeLayer) {
      map.removeLayer(routeLayer);
      routeLayer = null;
    }
    activeRouteTarget = null;
    isFullDayRoute = false;
    highlightActiveCard(null);
    setRouteMinimized(false);
    routeBannerEl.classList.add("hidden");
    commuteGuideEl.classList.add("hidden");
    routeErrorEl.classList.add("hidden");
    askFoodBtn.classList.add("hidden");
    saveUiState();
  }

  clearRouteBtn.addEventListener("click", clearRoute);

  routeModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeRouteTarget) return;
      const newMode = btn.getAttribute("data-switch-mode");
      if (newMode !== activeRouteMode) {
        startRouteTo(activeRouteTarget, newMode, { askFoodAfter: false });
      }
    });
  });

  async function startRouteTo(destination, mode, options = {}) {
    activeRouteTarget = destination;
    activeRouteMode = mode;
    isFullDayRoute = false;
    saveUiState();
    highlightActiveCard(destination.id);

    routeModeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-switch-mode") === mode);
    });

    const origin = options.customOrigin
      ? options.customOrigin
      : manualOriginPlace
        ? { lat: manualOriginPlace.lat, lng: manualOriginPlace.lng, label: `From ${manualOriginPlace.name}` }
        : userLocation
          ? { lat: userLocation.lat, lng: userLocation.lng, label: "From your location" }
          : { lat: CONDO.lat, lng: CONDO.lng, label: "From Condo" };

    const modeLabel = mode === "walk" ? "🚶 Lakad" : mode === "jeep" ? "🚌 Jeep" : "🚕 Taxi";
    const routeEndpoint = mode === "walk" ? ROUTE_URLS.walk : ROUTE_URLS.ride;

    if (routeLayer) {
      map.removeLayer(routeLayer);
      routeLayer = null;
    }

    const routeModeSwitchEl = document.getElementById("route-mode-switch");
    if (routeModeSwitchEl) routeModeSwitchEl.classList.remove("hidden");

    setRouteMinimized(false);
    routeBannerEl.classList.remove("hidden");
    routeTitleEl.textContent = `${modeLabel} → ${destination.name}`;
    routeStatsEl.innerHTML = `<span class="stat-chip stat-chip-muted">Loading route...</span>`;
    routeErrorEl.classList.add("hidden");

    if (mode === "jeep" && destination.commute) {
      commuteGuideEl.innerHTML = `
        <div><strong>🚌 Jeep Signboard:</strong> ${escapeHtml(destination.commute.jeep)}</div>
        <div><strong>📍 Terminal / Sakayan:</strong> ${escapeHtml(destination.commute.terminal)}</div>
        <div><strong>💵 Pamasahe:</strong> ${escapeHtml(destination.commute.fare)}</div>
        <div><strong>💡 Tip:</strong> ${escapeHtml(destination.commute.note)}</div>
      `;
      commuteGuideEl.classList.remove("hidden");
    } else {
      commuteGuideEl.classList.add("hidden");
    }

    if (options.askFoodAfter) {
      lastTouristSpot = destination;
      askFoodBtn.classList.remove("hidden");
    } else if (destination.type !== "tourist") {
      askFoodBtn.classList.add("hidden");
    }

    const url = `${routeEndpoint}${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (!data.routes || data.routes.length === 0) {
        throw new Error("No route found");
      }

      const route = data.routes[0];
      const lineColor = mode === "walk" ? "#163a2b" : mode === "jeep" ? "#b45309" : "#1d4ed8";
      routeLayer = L.geoJSON(route.geometry, {
        style: {
          color: lineColor,
          weight: 6,
          opacity: 0.88,
          dashArray: mode === "walk" ? "8, 8" : null
        }
      }).addTo(map);

      map.fitBounds(routeLayer.getBounds(), { padding: [36, 36] });

      const distText = formatDistance(route.distance);
      const timeText = formatDuration(route.duration);
      const trafficChip = destination.traffic
        ? `<span class="stat-chip stat-chip-muted">${escapeHtml(destination.traffic)}</span>`
        : "";
      routeStatsEl.innerHTML = `
        <span class="stat-chip">📏 ${distText}</span>
        <span class="stat-chip">⏱️ ~${timeText}</span>
        <span class="stat-chip stat-chip-muted">${origin.label}</span>
        ${trafficChip}
      `;

      if (options.askFoodAfter) {
        showFoodPromptSheet(destination);
      }
    } catch (_err) {
      routeStatsEl.innerHTML = `<span class="stat-chip stat-chip-muted">${origin.label}</span>`;
      routeErrorEl.textContent =
        "Sorry, couldn't load the route on the map right now. Tap Open in Google Maps below for directions.";
      routeErrorEl.classList.remove("hidden");
      map.setView([destination.lat, destination.lng], 15, { animate: true });
    }
  }

  // --- Connect All Spots (Multi-Stop Auto-Order) ---
  async function connectAllDaySpots() {
    const selectedIds = dayPlan[currentDay] || [];
    if (selectedIds.length < 2) return;

    const allTourist = PLACES.filter((p) => p.type === "tourist");
    const remaining = selectedIds
      .map((id) => allTourist.find((p) => p.id === id))
      .filter(Boolean);

    const origin = manualOriginPlace
      ? { lat: manualOriginPlace.lat, lng: manualOriginPlace.lng, label: `From ${manualOriginPlace.name}` }
      : userLocation
        ? { lat: userLocation.lat, lng: userLocation.lng, label: "From your location" }
        : { lat: CONDO.lat, lng: CONDO.lng, label: "From Condo" };

    // Greedy nearest-neighbor ordering
    const ordered = [];
    let curLat = origin.lat;
    let curLng = origin.lng;
    while (remaining.length > 0) {
      let bestIdx = 0;
      let bestDist = Infinity;
      remaining.forEach((spot, idx) => {
        const d = haversineKm(curLat, curLng, spot.lat, spot.lng);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      const next = remaining.splice(bestIdx, 1)[0];
      ordered.push(next);
      curLat = next.lat;
      curLng = next.lng;
    }

    dayPlan[currentDay] = ordered.map((s) => s.id);
    saveDayPlan();
    closeDrawer();
    renderDay(currentDay);

    if (routeLayer) {
      map.removeLayer(routeLayer);
      routeLayer = null;
    }
    activeRouteTarget = null;
    isFullDayRoute = true;
    saveUiState();
    highlightActiveCard(null);

    const routeModeSwitchEl = document.getElementById("route-mode-switch");
    if (routeModeSwitchEl) routeModeSwitchEl.classList.add("hidden");
    commuteGuideEl.classList.add("hidden");
    askFoodBtn.classList.add("hidden");

    const coordsList = [`${origin.lng},${origin.lat}`, ...ordered.map((s) => `${s.lng},${s.lat}`)].join(";");

    routeBannerEl.classList.remove("hidden");
    setRouteMinimized(false);
    routeTitleEl.textContent = `🗺️ Day ${currentDay} Full Route (${ordered.length} spots)`;
    routeStatsEl.innerHTML = `<span class="stat-chip stat-chip-muted">Connecting ${ordered.length} spots...</span>`;
    routeErrorEl.classList.add("hidden");

    const url = `${ROUTE_URLS.ride}${coordsList}?overview=full&geometries=geojson`;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!data.routes || data.routes.length === 0) throw new Error("No route found");

      const route = data.routes[0];
      routeLayer = L.geoJSON(route.geometry, {
        style: { color: "#163a2b", weight: 6, opacity: 0.9 }
      }).addTo(map);
      map.fitBounds(routeLayer.getBounds(), { padding: [36, 36] });

      const stopNames = ordered.map((s, i) => `${i + 1}. ${s.name}`).join(" → ");
      routeStatsEl.innerHTML = `
        <span class="stat-chip">📏 ${formatDistance(route.distance)}</span>
        <span class="stat-chip">⏱️ ~${formatDuration(route.duration)}</span>
        <span class="stat-chip stat-chip-muted">${origin.label}</span>
        <span class="stat-chip stat-chip-muted" style="white-space:normal;">${escapeHtml(stopNames)}</span>
      `;
    } catch (_err) {
      routeStatsEl.innerHTML = `<span class="stat-chip stat-chip-muted">${origin.label}</span>`;
      routeErrorEl.textContent = "Couldn't connect all spots on the map right now. Tap Open in Google Maps below.";
      routeErrorEl.classList.remove("hidden");
    }
  }

  connectAllBtn.addEventListener("click", connectAllDaySpots);

  // --- "Balik sa Condo" ---
  condoBtn.addEventListener("click", () => {
    const origin = userLocation || { lat: CONDO.lat, lng: CONDO.lng };
    const distKm = haversineKm(origin.lat, origin.lng, CONDO.lat, CONDO.lng);
    const mode = distKm <= 1.2 ? "walk" : "ride";
    startRouteTo(CONDO, mode, { askFoodAfter: false });
  });

  // --- Food Popup ("Gutom na ba kayo?") ---
  function showFoodPromptSheet(spot) {
    const html = `
      <p>Want to see the 3 nearest food spots near <strong>${escapeHtml(spot.name)}</strong>?</p>
      <div class="sheet-actions">
        <button type="button" id="food-yes-btn" class="btn btn-primary">Yes, kain na!</button>
        <button type="button" id="food-no-btn" class="btn btn-outline">Not yet</button>
      </div>
    `;
    openSheet("🍽️ Gutom na ba kayo?", html);

    document.getElementById("food-yes-btn").addEventListener("click", () => {
      showNearestFoodSheet(spot);
    });
    document.getElementById("food-no-btn").addEventListener("click", closeSheet);
  }

  function showNearestFoodSheet(spot) {
    const allFood = PLACES.filter((p) => p.type === "food")
      .map((f) => ({
        ...f,
        distKm: haversineKm(spot.lat, spot.lng, f.lat, f.lng)
      }))
      .sort((a, b) => a.distKm - b.distKm);

    let activeCat = "all";
    let foodQuery = "";

    const html = `
      <div class="picker-controls">
        <input
          type="search"
          id="food-search-input"
          class="picker-search-input"
          placeholder="🔍 Search kainan, coffee, pizza, fast food..."
          aria-label="Search food places"
        />
        <div class="picker-filter-row">
          <button type="button" class="filter-chip active" data-food-cat="all">All</button>
          <button type="button" class="filter-chip" data-food-cat="coffee">☕ Coffee</button>
          <button type="button" class="filter-chip" data-food-cat="filipino">🍽️ Filipino</button>
          <button type="button" class="filter-chip" data-food-cat="fastfood">🍔 Fast Food</button>
          <button type="button" class="filter-chip" data-food-cat="casual">🍕 Pizza & Grill</button>
        </div>
      </div>
      <div id="food-results-list"></div>
    `;

    openSheet(`🍽️ Near ${spot.name}`, html);

    const foodSearchInput = document.getElementById("food-search-input");
    const catBtns = sheetBody.querySelectorAll("[data-food-cat]");
    const listEl = document.getElementById("food-results-list");

    function renderFoodList() {
      const q = foodQuery.trim().toLowerCase();
      const filtered = allFood
        .filter((f) => {
          if (activeCat !== "all" && f.foodCategory !== activeCat) return false;
          if (!q) return true;
          const haystack = `${f.name} ${f.tag || ""} ${f.photoTip || ""}`.toLowerCase();
          return haystack.includes(q);
        })
        .slice(0, q ? 20 : activeCat === "all" ? 3 : 6);

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="empty-day-msg">No kainan in this category.</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((f, idx) => {
          const distText = formatDistance(f.distKm * 1000);
          return `
            <div class="food-item">
              <div class="food-item-head" data-food-zoom="${idx}" style="cursor:pointer;">
                <h3>${escapeHtml(f.name)} <span class="spot-tap-hint">📍 View ›</span></h3>
              </div>
              <div class="spot-meta-row" style="margin-bottom: 6px;">
                ${f.rating ? `<span class="rating-pill">★ ${f.rating} (${escapeHtml(f.reviews)})</span>` : ""}
                ${f.tag ? `<span class="vibe-pill">${escapeHtml(f.tag)}</span>` : ""}
                <span class="food-dist" style="margin: 0;">~${distText} from ${escapeHtml(spot.name)}</span>
              </div>
              <p>${escapeHtml(f.photoTip)}</p>
              <div class="card-actions">
                <button type="button" class="btn btn-primary" data-food-idx="${idx}" data-mode="walk">🚶 Lakad</button>
                <button type="button" class="btn btn-accent" data-food-idx="${idx}" data-mode="jeep">🚌 Jeep</button>
                <button type="button" class="btn btn-secondary" data-food-idx="${idx}" data-mode="ride">🚕 Taxi</button>
              </div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-food-zoom]").forEach((el) => {
        el.addEventListener("click", () => {
          const chosenFood = filtered[Number(el.getAttribute("data-food-zoom"))];
          closeSheet();
          map.setView([chosenFood.lat, chosenFood.lng], 17, { animate: true });
          openSpotSheet(chosenFood, false);
        });
      });

      listEl.querySelectorAll("[data-food-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-food-idx"));
          const mode = btn.getAttribute("data-mode");
          const chosenFood = filtered[idx];
          closeSheet();
          startRouteTo(chosenFood, mode, { askFoodAfter: false });
        });
      });
    }

    foodSearchInput.addEventListener("input", () => {
      foodQuery = foodSearchInput.value;
      renderFoodList();
    });

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-food-cat");
        catBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderFoodList();
      });
    });

    renderFoodList();
  }

  askFoodBtn.addEventListener("click", () => {
    if (lastTouristSpot) {
      showNearestFoodSheet(lastTouristSpot);
    }
  });

  foodBarBtn.addEventListener("click", () => {
    if (activeRouteTarget && activeRouteTarget.type === "tourist") {
      showNearestFoodSheet(activeRouteTarget);
    } else if (userLocation) {
      showNearestFoodSheet({
        name: "your location",
        lat: userLocation.lat,
        lng: userLocation.lng
      });
    } else if (lastTouristSpot) {
      showNearestFoodSheet(lastTouristSpot);
    } else {
      showNearestFoodSheet(CONDO);
    }
  });

  // --- First-Time Welcome Guide (3-step visual slides) ---
  function openWelcomeGuideSheet() {
    const slides = [
      {
        icon: "🗺️",
        title: "Tap any Photo or 🍽️ Pin",
        desc: "Check ratings, entrance fees & traffic—or tap 📍 I'm here to start routes from that spot."
      },
      {
        icon: "📋",
        title: "Plan with Tara Plano",
        desc: "Pick spots for Day 1–3, then tap Connect All Spots to auto-order the shortest route."
      },
      {
        icon: "🚌",
        title: "Walk, Jeep, or Taxi",
        desc: "See jeepney signboards & terminals, find Kainan Nearby, or tap Balik Condo anytime."
      }
    ];

    let step = 0;

    const markSeen = () => {
      try {
        localStorage.setItem(GUIDE_SEEN_KEY, "1");
      } catch (_e) {}
    };

    function renderSlide() {
      const s = slides[step];
      const dotsHtml = slides
        .map((_, idx) => `<span class="guide-dot${idx === step ? " active" : ""}"></span>`)
        .join("");
      const isLast = step === slides.length - 1;

      const html = `
        <div class="guide-slide">
          <div class="guide-hero-icon">${s.icon}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
          <div class="guide-dots">${dotsHtml}</div>
          <div class="guide-nav">
            <button type="button" id="guide-skip-btn" class="btn btn-outline">Skip</button>
            <button type="button" id="guide-next-btn" class="btn btn-primary">
              ${isLast ? "🌲 Tara na!" : "Next →"}
            </button>
          </div>
        </div>
      `;

      openSheet(`Quick Guide (${step + 1}/${slides.length})`, html);

      document.getElementById("guide-skip-btn").addEventListener("click", () => {
        markSeen();
        closeSheet();
      });

      document.getElementById("guide-next-btn").addEventListener("click", () => {
        if (isLast) {
          markSeen();
          closeSheet();
        } else {
          step += 1;
          renderSlide();
        }
      });
    }

    sheetCloseBtn.addEventListener("click", markSeen, { once: true });
    sheetBackdrop.addEventListener("click", markSeen, { once: true });
    renderSlide();
  }

  openGuideBtn.addEventListener("click", openWelcomeGuideSheet);
  headerGuideBtn.addEventListener("click", openWelcomeGuideSheet);

  // Initial render & restore saved state on refresh
  const savedUi = loadUiState();
  const initialDay = savedUi && [1, 2, 3].includes(savedUi.currentDay) ? savedUi.currentDay : 1;
  if (savedUi && savedUi.manualOriginId) {
    const restoredOrigin = findPlaceById(savedUi.manualOriginId);
    if (restoredOrigin) {
      manualOriginPlace = restoredOrigin;
      updateUserMarker(restoredOrigin.lat, restoredOrigin.lng);
    }
  }

  renderDay(initialDay);

  if (savedUi && savedUi.isFullDayRoute && (dayPlan[initialDay] || []).length >= 2) {
    connectAllDaySpots();
  } else if (savedUi && savedUi.activeRouteTargetId) {
    const restoredTarget = findPlaceById(savedUi.activeRouteTargetId);
    if (restoredTarget) {
      startRouteTo(restoredTarget, savedUi.activeRouteMode || "walk", { askFoodAfter: false });
    }
  }

  try {
    if (!localStorage.getItem(GUIDE_SEEN_KEY)) {
      openWelcomeGuideSheet();
    }
  } catch (_e) {}
})();
