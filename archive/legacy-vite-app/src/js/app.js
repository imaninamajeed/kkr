const body = document.body;
const heatmap = document.getElementById("heatmap");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("dashboard-search");
const filtersPanel = document.getElementById("filters-panel");
const notificationsPanel = document.getElementById("notifications-panel");
const zoneSelect = document.getElementById("zone-select");
const rangeSelect = document.getElementById("range-select");
const zoneFilter = document.getElementById("zone-filter");
const dateFilter = document.getElementById("date-filter");
const navItems = Array.prototype.slice.call(
  document.querySelectorAll(".nav-item"),
);
const cards = Array.prototype.slice.call(
  document.querySelectorAll("[data-card]"),
);
const page = body.dataset.page || "executive";
const getConfiguredGoogleMapsApiKey = () => {
  const key = (window.NITMC_GOOGLE_MAPS_API_KEY || "").trim();
  return key.startsWith("%VITE_") && key.endsWith("%") ? "" : key;
};
const googleMapsApiKey = getConfiguredGoogleMapsApiKey();

let selectedSeverity = "all";
let toastTimer;
let tooltip;
let realMap;
let streetLayer;
let satelliteLayer;
let nightLayer;
let roadOverlayLayer;
let googleMap;
let googleTrafficLayer;
let googleMapsLoading;
let roadLayerRequested = Boolean(googleMapsApiKey);
let trafficLayerRequested = false;
let detailDrawer;
let lastDrawerTrigger;

const dashboardProfiles = {
  executive: {
    "All Zones": {
      zoneSubtext: "National Overview",
      congestion: "24.1%",
      incidents: "128",
      zoneCongestion: "24.1%",
      trafficJams: "186",
      health: "72",
      healthStatus: "Good",
    },
    "Northern Corridor": {
      zoneSubtext: "Regional Overview",
      congestion: "18.7%",
      incidents: "74",
      zoneCongestion: "18.7%",
      trafficJams: "92",
      health: "79",
      healthStatus: "Stable",
    },
    "Central Klang Valley": {
      zoneSubtext: "Regional Overview",
      congestion: "32.8%",
      incidents: "156",
      zoneCongestion: "32.8%",
      trafficJams: "224",
      health: "61",
      healthStatus: "Watch",
    },
    "Southern Gateway": {
      zoneSubtext: "Regional Overview",
      congestion: "21.4%",
      incidents: "88",
      zoneCongestion: "21.4%",
      trafficJams: "118",
      health: "75",
      healthStatus: "Good",
    },
    "East Coast": {
      zoneSubtext: "Regional Overview",
      congestion: "14.2%",
      incidents: "43",
      zoneCongestion: "14.2%",
      trafficJams: "56",
      health: "84",
      healthStatus: "Smooth",
    },
  },
  operation: {
    "Kuala Lumpur": {
      zoneSubtext: "Operational Zone",
      center: [3.139, 101.6869],
      congestion: "31%",
      incidents: "24",
      queue: "6.4 km",
      delay: "+18 min",
      hotspots: "17",
      actions: "12/18",
      labels: ["Kuala Lumpur", "Ampang", "Bangsar"],
    },
    "Central Klang Valley": {
      zoneSubtext: "Operational Zone",
      center: [3.0738, 101.5183],
      congestion: "36%",
      incidents: "31",
      queue: "8.1 km",
      delay: "+24 min",
      hotspots: "23",
      actions: "15/22",
      labels: ["Klang Valley", "Petaling Jaya", "Cheras"],
    },
    Ampang: {
      zoneSubtext: "Operational Zone",
      center: [3.1499, 101.7602],
      congestion: "27%",
      incidents: "14",
      queue: "4.2 km",
      delay: "+11 min",
      hotspots: "9",
      actions: "8/11",
      labels: ["Ampang", "Setiawangsa", "Melawati"],
    },
    Bangsar: {
      zoneSubtext: "Operational Zone",
      center: [3.1292, 101.6791],
      congestion: "22%",
      incidents: "11",
      queue: "3.6 km",
      delay: "+9 min",
      hotspots: "7",
      actions: "6/9",
      labels: ["Bangsar", "Mid Valley", "Brickfields"],
    },
  },
  tdc: {
    SRT_VIDS_005: {
      zoneSubtext: "Duta Ramp B WB",
      center: [3.1658, 101.6642],
      volume: "82,430",
      speed: "46",
      density: "High",
      los: "B-C",
      health: "96%",
    },
    A002F: {
      zoneSubtext: "Jalan Pahang",
      center: [3.168853, 101.698327],
      volume: "6,120",
      speed: "52",
      density: "Medium",
      los: "B",
      health: "98%",
    },
    A037F: {
      zoneSubtext: "Jalan Damansara",
      center: [3.134666, 101.696914],
      volume: "8,430",
      speed: "41",
      density: "High",
      los: "D",
      health: "91%",
    },
    CN095F: {
      zoneSubtext: "Critical Sensor",
      center: [3.1524, 101.7136],
      volume: "10,220",
      speed: "29",
      density: "Severe",
      los: "F",
      health: "84%",
    },
  },
  smart: {
    "Junction 107": {
      zoneSubtext: "Jalan Tun Perak / Leboh Ampang",
      center: [3.148691, 101.696996],
      delay: "42",
      queue: "390",
      phases: "8",
      efficiency: "84%",
      risk: "12%",
      actions: "4",
      siteType: "Signalised cross junction",
      siteLayout: "cross",
      phaseLabels: ["A", "B", "E", "F"],
      delayPattern: [48, 52, 43, 57, 62, 54, 71, 66, 58, 76],
    },
    "Junction 104": {
      zoneSubtext: "Jalan Tun Perak / Jalan Raja Laut",
      center: [3.150993, 101.695167],
      delay: "35",
      queue: "340",
      phases: "8",
      efficiency: "80%",
      risk: "10%",
      actions: "3",
      siteType: "Offset four-arm junction",
      siteLayout: "offset",
      phaseLabels: ["A", "C", "D", "F"],
      delayPattern: [34, 38, 42, 37, 45, 49, 41, 53, 47, 51],
    },
    "Junction 108": {
      zoneSubtext: "Jalan Tun Perak / Jalan H.S. Lee",
      center: [3.148321, 101.697487],
      delay: "24",
      queue: "180",
      phases: "6",
      efficiency: "88%",
      risk: "6%",
      actions: "1",
      siteType: "T-junction with protected turn",
      siteLayout: "t",
      phaseLabels: ["A", "B", "C", "D"],
      delayPattern: [22, 24, 20, 28, 31, 26, 29, 33, 27, 30],
    },
    "Junction 113": {
      zoneSubtext: "Jalan Gereja / Jalan Raja Chulan",
      center: [3.148632, 101.699351],
      delay: "22",
      queue: "160",
      phases: "6",
      efficiency: "90%",
      risk: "5%",
      actions: "1",
      siteType: "Y-junction signal control",
      siteLayout: "y",
      phaseLabels: ["A", "B", "E", "F2"],
      delayPattern: [20, 22, 25, 23, 27, 29, 24, 31, 26, 28],
    },
    "Junction 121": {
      zoneSubtext: "Jalan Sultan Ismail / Jalan Ampang",
      center: [3.157042, 101.711351],
      delay: "39",
      queue: "310",
      phases: "8",
      efficiency: "81%",
      risk: "11%",
      actions: "3",
      siteType: "Five-arm urban junction",
      siteLayout: "five-arm",
      phaseLabels: ["A", "B", "C", "E"],
      delayPattern: [31, 35, 38, 34, 42, 47, 44, 50, 46, 54],
    },
    "Junction 126": {
      zoneSubtext: "Jalan Pudu / Jalan Imbi",
      center: [3.144826, 101.713716],
      delay: "56",
      queue: "460",
      phases: "10",
      efficiency: "73%",
      risk: "18%",
      actions: "5",
      siteType: "Offset junction with slip lane",
      siteLayout: "slip",
      phaseLabels: ["A", "D", "E", "G"],
      delayPattern: [44, 51, 48, 57, 61, 59, 68, 72, 66, 79],
    },
    "Junction 132": {
      zoneSubtext: "Jalan Raja Chulan / Jalan Bukit Bintang",
      center: [3.148381, 101.708871],
      delay: "27",
      queue: "190",
      phases: "6",
      efficiency: "89%",
      risk: "6%",
      actions: "1",
      siteType: "Compact four-arm junction",
      siteLayout: "compact",
      phaseLabels: ["A", "B", "C", "F"],
      delayPattern: [25, 28, 24, 30, 33, 29, 31, 35, 30, 32],
    },
    "Junction 145": {
      zoneSubtext: "Jalan Kuching / Jalan Ipoh",
      center: [3.174982, 101.681912],
      delay: "41",
      queue: "360",
      phases: "8",
      efficiency: "79%",
      risk: "13%",
      actions: "3",
      siteType: "Wide arterial cross junction",
      siteLayout: "arterial",
      phaseLabels: ["A", "B", "D", "H"],
      delayPattern: [36, 39, 44, 40, 46, 52, 49, 55, 51, 58],
    },
    "Junction 158": {
      zoneSubtext: "Jalan Bangsar / Jalan Maarof",
      center: [3.128892, 101.679262],
      delay: "24",
      queue: "175",
      phases: "6",
      efficiency: "91%",
      risk: "4%",
      actions: "1",
      siteType: "T-junction corridor signal",
      siteLayout: "t-reverse",
      phaseLabels: ["A", "B", "C", "D"],
      delayPattern: [21, 23, 22, 26, 28, 25, 29, 31, 27, 30],
    },
    "Junction 166": {
      zoneSubtext: "Jalan Loke Yew / Jalan Chan Sow Lin",
      center: [3.128219, 101.711046],
      delay: "37",
      queue: "330",
      phases: "8",
      efficiency: "82%",
      risk: "10%",
      actions: "2",
      siteType: "Skewed industrial junction",
      siteLayout: "skew",
      phaseLabels: ["A", "C", "E", "F"],
      delayPattern: [33, 36, 39, 35, 41, 45, 43, 48, 44, 50],
    },
    "Junction 174": {
      zoneSubtext: "Jalan Cheras / Jalan Peel",
      center: [3.132215, 101.726825],
      delay: "53",
      queue: "430",
      phases: "10",
      efficiency: "75%",
      risk: "17%",
      actions: "5",
      siteType: "Large multi-phase junction",
      siteLayout: "large",
      phaseLabels: ["A", "B", "E", "G"],
      delayPattern: [46, 49, 55, 52, 60, 63, 58, 69, 64, 73],
    },
    "Junction 189": {
      zoneSubtext: "Jalan Duta / Jalan Semantan",
      center: [3.157826, 101.665219],
      delay: "26",
      queue: "205",
      phases: "6",
      efficiency: "88%",
      risk: "6%",
      actions: "1",
      siteType: "Roundabout metered entry",
      siteLayout: "roundabout",
      phaseLabels: ["A", "B", "D", "F"],
      delayPattern: [24, 26, 25, 29, 31, 28, 30, 34, 29, 32],
    },
  },
};

const initRealMap = () => {
  const mapEl =
    document.getElementById("real-map") ||
    document.getElementById("tdc-real-map") ||
    document.getElementById("smart-real-map") ||
    document.getElementById("journey-real-map") ||
    document.getElementById("map-service-real-map") ||
    document.getElementById("cp-real-map") ||
    document.getElementById("bus-real-map") ||
    document.getElementById("predictive-real-map") ||
    document.getElementById("sustainability-real-map") ||
    document.getElementById("road-safety-real-map") ||
    document.getElementById("data-quality-real-map") ||
    document.getElementById("bottleneck-real-map");
  const mapCard =
    document.querySelector(".operation-map-card") ||
    document.querySelector(".tdc-map-card") ||
    document.querySelector(".smart-map-card") ||
    document.querySelector(".journey-map-card") ||
    document.querySelector(".ms-map-card") ||
    document.querySelector(".cp-map-card") ||
    document.querySelector(".bus-map-card") ||
    document.querySelector(".pred-map-card") ||
    document.querySelector(".sust-map-card") ||
    document.querySelector(".rs-map-card") ||
    document.querySelector(".dq-map-card") ||
    document.querySelector(".bn-map-card");
  const tdcProfile =
    dashboardProfiles.tdc && zoneSelect
      ? dashboardProfiles.tdc[zoneSelect.value]
      : null;
  const smartProfile =
    dashboardProfiles.smart && zoneSelect
      ? dashboardProfiles.smart[zoneSelect.value]
      : null;
  const pageProfile =
    page === "tdc" ? tdcProfile : page === "smart" ? smartProfile : null;
  const journeyDefaultCenter = [3.09, 101.63];
  const msDefaultCenter = [3.12, 101.66];
  const cpDefaultCenter = [3.16, 101.67];
  const busDefaultCenter = [3.09, 101.56];
  const predDefaultCenter = [3.148, 101.693];
  const sustDefaultCenter = [3.148, 101.693];
  const rsDefaultCenter = [3.148, 101.693];
  const dqDefaultCenter = [3.148, 101.693];
  const bnDefaultCenter = [3.148, 101.693];
  const initialCenter =
    pageProfile && pageProfile.center
      ? pageProfile.center
      : page === "journey"
        ? journeyDefaultCenter
        : page === "map-service"
          ? msDefaultCenter
          : page === "city-planner"
            ? cpDefaultCenter
            : page === "bus"
              ? busDefaultCenter
              : page === "predictive"
                ? predDefaultCenter
                : page === "sustainability"
                  ? sustDefaultCenter
                  : page === "road-safety"
                    ? rsDefaultCenter
                    : page === "data-quality"
                      ? dqDefaultCenter
                      : page === "bottleneck"
                        ? bnDefaultCenter
                        : [3.139, 101.6869];
  const initialZoom =
    page === "operation"
      ? 12
      : page === "journey"
        ? 11
        : page === "map-service" ||
            page === "city-planner" ||
            page === "predictive" ||
            page === "sustainability" ||
            page === "road-safety" ||
            page === "data-quality" ||
            page === "bottleneck"
          ? 12
          : page === "bus"
            ? 11
            : 13;

  if (!mapEl || typeof L === "undefined") return;

  realMap = L.map(mapEl, {
    attributionControl: true,
    zoomControl: false,
    dragging: true,
    scrollWheelZoom: false,
  }).setView(initialCenter, initialZoom);

  streetLayer = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    },
  ).addTo(realMap);

  satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri",
    },
  );

  nightLayer = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    },
  );

  roadOverlayLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      opacity: 0.82,
      attribution: "Transportation &copy; Esri",
    },
  ).addTo(realMap);

  if (mapCard) mapCard.classList.add("has-real-map");
  setTimeout(() => realMap.invalidateSize(), 100);

  if (googleMapsApiKey && (roadLayerRequested || trafficLayerRequested)) {
    initGoogleMap();
  }
};

const setRealMapBase = (base) => {
  if (!realMap || !streetLayer || !satelliteLayer || !nightLayer) return;

  [streetLayer, satelliteLayer, nightLayer].forEach((layer) => {
    if (realMap.hasLayer(layer)) realMap.removeLayer(layer);
  });

  if (base === "satellite") {
    satelliteLayer.addTo(realMap);
  } else if (base === "night") {
    nightLayer.addTo(realMap);
  } else {
    streetLayer.addTo(realMap);
  }
};

const getSelectedMapBase = () => {
  const selected = document.querySelector(".map-toggle button.selected");
  return selected ? selected.dataset.mapBase || "map" : "map";
};

const applyMapTheme = () => {
  const mapCard = document.querySelector(".operation-map-card");
  const tdcMapCard = document.querySelector(".tdc-map-card");
  const smartMapCard = document.querySelector(".smart-map-card");
  const journeyMapCard = document.querySelector(".journey-map-card");
  const msMapCard = document.querySelector(".ms-map-card");
  const cpMapCard = document.querySelector(".cp-map-card");
  const busMapCard = document.querySelector(".bus-map-card");
  const predMapCard = document.querySelector(".pred-map-card");
  const sustMapCard = document.querySelector(".sust-map-card");
  const rsMapCard = document.querySelector(".rs-map-card");
  const dqMapCard = document.querySelector(".dq-map-card");
  const bnMapCard = document.querySelector(".bn-map-card");
  const darkMode = body.classList.contains("dark");
  const preferredBase = getSelectedMapBase();
  const satelliteNight = darkMode && preferredBase === "satellite";

  [
    mapCard,
    tdcMapCard,
    smartMapCard,
    journeyMapCard,
    msMapCard,
    cpMapCard,
    busMapCard,
    predMapCard,
    sustMapCard,
    rsMapCard,
    dqMapCard,
    bnMapCard,
  ].forEach((card) => {
    if (!card) return;
    card.classList.toggle(
      "is-night",
      darkMode && preferredBase !== "satellite",
    );
    card.classList.toggle(
      "is-satellite",
      !darkMode && preferredBase === "satellite",
    );
    card.classList.toggle("is-satellite-night", satelliteNight);
  });

  setRealMapBase(
    darkMode && preferredBase !== "satellite" ? "night" : preferredBase,
  );
  syncGoogleMapBase();
};

const moveRealMapToProfile = (profile) => {
  if (!realMap || !profile || !profile.center) return;
  realMap.invalidateSize();
  realMap.flyTo(profile.center, 13, {
    animate: true,
    duration: 0.65,
  });

  if (googleMap) {
    googleMap.setCenter({ lat: profile.center[0], lng: profile.center[1] });
    googleMap.setZoom(13);
  }
};

const syncGoogleMapBase = () => {
  if (!googleMap) return;
  const preferredBase = getSelectedMapBase();
  googleMap.setMapTypeId(preferredBase === "satellite" ? "hybrid" : "roadmap");
};

const updateGoogleMapVisibility = (mapCard) => {
  if (!mapCard) return;
  const showGoogleMap = roadLayerRequested || trafficLayerRequested;
  mapCard.classList.toggle("has-google-map", showGoogleMap);
  mapCard.classList.toggle("has-google-traffic", trafficLayerRequested);
};

const showGoogleRoads = (enabled) => {
  const mapCard = document.querySelector(".operation-map-card");
  roadLayerRequested = enabled;

  if (!mapCard) return;

  if (!enabled) {
    updateGoogleMapVisibility(mapCard);
    return;
  }

  if (!googleMapsApiKey) {
    roadLayerRequested = false;
    updateGoogleMapVisibility(mapCard);
    showToast(
      "Google Roads needs a Maps JavaScript API key in NITMC_GOOGLE_MAPS_API_KEY.",
    );
    return;
  }

  initGoogleMap();
};

const showGoogleTraffic = (enabled) => {
  const mapCard = document.querySelector(".operation-map-card");
  trafficLayerRequested = enabled;

  if (!mapCard) return;

  if (!enabled) {
    if (googleTrafficLayer) googleTrafficLayer.setMap(null);
    updateGoogleMapVisibility(mapCard);
    return;
  }

  if (!googleMapsApiKey) {
    trafficLayerRequested = false;
    updateGoogleMapVisibility(mapCard);
    showToast(
      "Google Traffic needs a Maps JavaScript API key in NITMC_GOOGLE_MAPS_API_KEY.",
    );
    return;
  }

  initGoogleMap();
};

const initGoogleMap = () => {
  const googleMapEl = document.getElementById("google-map");
  const mapCard = document.querySelector(".operation-map-card");
  const zone = zoneSelect ? zoneSelect.value : "Kuala Lumpur";
  const profile = dashboardProfiles.operation
    ? dashboardProfiles.operation[zone]
    : null;
  const center = profile && profile.center ? profile.center : [3.139, 101.6869];

  if (!googleMapEl || !googleMapsApiKey) return;

  if (window.google && window.google.maps) {
    if (!googleMap) {
      googleMap = new google.maps.Map(googleMapEl, {
        center: { lat: center[0], lng: center[1] },
        zoom: 13,
        disableDefaultUI: true,
        gestureHandling: "greedy",
        mapTypeId: getSelectedMapBase() === "satellite" ? "hybrid" : "roadmap",
      });
      googleTrafficLayer = new google.maps.TrafficLayer();
    }

    syncGoogleMapBase();
    googleMap.setCenter({ lat: center[0], lng: center[1] });
    googleTrafficLayer.setMap(trafficLayerRequested ? googleMap : null);
    updateGoogleMapVisibility(mapCard);
    return;
  }

  if (googleMapsLoading) return;
  googleMapsLoading = true;

  const script = document.createElement("script");
  script.src =
    "https://maps.googleapis.com/maps/api/js?key=" +
    encodeURIComponent(googleMapsApiKey);
  script.async = true;
  script.defer = true;
  script.onload = () => {
    googleMapsLoading = false;
    initGoogleMap();
  };
  script.onerror = () => {
    googleMapsLoading = false;
    showToast("Google Maps failed to load. Check the API key and billing.");
  };
  document.head.appendChild(script);
};

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
};

const humanizePageName = (value) => {
  return String(value || "dashboard")
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const cleanText = (value) =>
  String(value || "")
    .replace(/\s+/g, " ")
    .trim();

const getCardTitle = (card) => {
  if (!card) return "Source Record";
  const titleNode = card.querySelector(".card-title");
  if (!titleNode) return "Source Record";
  const clone = titleNode.cloneNode(true);
  clone.querySelectorAll(".info, .badge").forEach((node) => node.remove());
  return cleanText(clone.textContent) || "Source Record";
};

const getRecordStatus = (element) => {
  const statusNode = element ? element.querySelector(".status, .badge") : null;
  if (statusNode && cleanText(statusNode.textContent))
    return cleanText(statusNode.textContent);
  const severity =
    element &&
    (element.dataset.severity ||
      (element.closest("[data-severity]") || {}).dataset.severity);
  if (severity === "danger") return "High";
  if (severity === "warning") return "Watch";
  return "Live";
};

const getTableHeaders = (row) => {
  const table = row ? row.closest("table") : null;
  return table
    ? Array.prototype.slice
        .call(table.querySelectorAll("thead th"))
        .map((th) => cleanText(th.textContent))
    : [];
};

const createField = (label, value) => ({ label, value: cleanText(value) });

const getCorridorFromRecord = (record) => {
  const candidates = [record.title, record.subtitle].concat(
    (record.fields || []).map((field) => field.value),
  );
  return (
    candidates.find((value) =>
      /\b(jalan|highway|mrr2|corridor|federal)\b/i.test(value || ""),
    ) || ""
  );
};

const buildSourceRecord = (trigger) => {
  const explicit = trigger.closest("[data-source-title], [data-source-record]");
  const row = trigger.closest("tbody tr");
  const rankItem = trigger.closest(".bn-rank-item");
  const card = trigger.closest("[data-card]");
  const container = explicit || row || card || trigger;
  const pageLabel = humanizePageName(page);

  if (rankItem) {
    const titleNode = rankItem.querySelector(".bn-rank-top span:first-child");
    const pctNode = rankItem.querySelector(".bn-rank-pct");
    const title = cleanText(
      rankItem.dataset.sourceTitle ||
        (titleNode && titleNode.textContent) ||
        "Critical Segment",
    );
    const utilisation = cleanText(pctNode && pctNode.textContent);
    return {
      type: "Capacity Segment",
      title,
      subtitle: "Critical Segment Ranking",
      status: getRecordStatus(rankItem),
      page: pageLabel,
      fields: [
        createField("Corridor", title),
        createField("Utilisation", utilisation),
        createField(
          "Planning cue",
          utilisation && Number(utilisation.replace("%", "")) >= 90
            ? "Immediate operational review"
            : "Capacity watch",
        ),
      ].filter((field) => field.value),
      source: rankItem.dataset.sourceId || "Bottleneck capacity model",
      updated:
        rankItem.dataset.sourceUpdated || "Analysis run 07/12/2021 11:55 AM",
    };
  }

  if (row) {
    const headers = getTableHeaders(row);
    const cells = Array.prototype.slice.call(row.children);
    const title = cleanText(
      row.dataset.sourceTitle ||
        (cells[0] && cells[0].textContent) ||
        getCardTitle(card),
    );
    const fields = cells
      .map((cell, index) =>
        createField(headers[index] || `Field ${index + 1}`, cell.textContent),
      )
      .filter((field) => field.value);
    return {
      type: row.dataset.sourceType || "Table Row",
      title,
      subtitle: getCardTitle(card),
      status: getRecordStatus(row),
      page: pageLabel,
      fields,
      source: row.dataset.sourceId || `${pageLabel} table`,
      updated: row.dataset.sourceUpdated || "Live dashboard snapshot",
    };
  }

  const valueNode = card ? card.querySelector(".kpi-value") : null;
  const detailNode = card ? card.querySelector(".kpi-row") : null;
  const title = cleanText(container.dataset.sourceTitle || getCardTitle(card));
  const fields = [
    createField("Metric", title),
    createField(
      "Value",
      container.dataset.sourceValue || (valueNode && valueNode.textContent),
    ),
    createField(
      "Context",
      container.dataset.sourceContext || (detailNode && detailNode.textContent),
    ),
    createField("Severity", getRecordStatus(container)),
  ].filter((field) => field.value);

  return {
    type:
      container.dataset.sourceType ||
      (valueNode ? "KPI Metric" : "Source Record"),
    title,
    subtitle: container.dataset.sourceSubtitle || `${pageLabel} dashboard`,
    status: getRecordStatus(container),
    page: pageLabel,
    fields,
    source:
      container.dataset.sourceId ||
      container.dataset.keywords ||
      `${pageLabel} panel`,
    updated: container.dataset.sourceUpdated || "Live dashboard snapshot",
  };
};

const ensureDetailDrawer = () => {
  if (detailDrawer) return detailDrawer;

  detailDrawer = document.createElement("aside");
  detailDrawer.className = "detail-drawer";
  detailDrawer.setAttribute("aria-modal", "true");
  detailDrawer.setAttribute("role", "dialog");
  detailDrawer.setAttribute("aria-labelledby", "detail-drawer-title");
  detailDrawer.hidden = true;
  detailDrawer.innerHTML = `
    <div class="detail-drawer-backdrop" data-detail-close></div>
    <div class="detail-drawer-panel">
      <header class="detail-drawer-head">
        <div>
          <div class="detail-drawer-kicker" data-detail-type>Source Record</div>
          <h2 id="detail-drawer-title" data-detail-title>Source Record</h2>
          <p data-detail-subtitle></p>
        </div>
        <button class="icon-button" type="button" data-detail-close aria-label="Close detail drawer">×</button>
      </header>
      <div class="detail-drawer-meta">
        <span class="badge blue" data-detail-page>Dashboard</span>
        <span class="badge" data-detail-status>Live</span>
      </div>
      <dl class="detail-field-list" data-detail-fields></dl>
      <div class="detail-source-box">
        <b>Source</b>
        <span data-detail-source></span>
        <small data-detail-updated></small>
      </div>
      <div class="detail-drawer-actions">
        <a class="button primary" data-detail-operation href="operation.html" hidden>Open Operation View</a>
        <button class="button" type="button" data-detail-copy>Copy Record</button>
      </div>
    </div>
  `;
  document.body.appendChild(detailDrawer);

  detailDrawer.querySelectorAll("[data-detail-close]").forEach((control) => {
    control.addEventListener("click", closeDetailDrawer);
  });

  const copyButton = detailDrawer.querySelector("[data-detail-copy]");
  if (copyButton) {
    copyButton.addEventListener("click", () => {
      const text = detailDrawer.dataset.recordText || "";
      if (navigator.clipboard && text) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast("Source record copied"))
          .catch(() => showToast("Copy unavailable in this browser"));
      } else {
        showToast("Copy unavailable in this browser");
      }
    });
  }

  return detailDrawer;
};

function closeDetailDrawer() {
  if (!detailDrawer) return;
  detailDrawer.classList.remove("is-open");
  detailDrawer.hidden = true;
  body.classList.remove("detail-open");
  if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === "function")
    lastDrawerTrigger.focus({ preventScroll: true });
}

const openDetailDrawer = (trigger) => {
  const drawer = ensureDetailDrawer();
  const record = buildSourceRecord(trigger);
  const fieldsNode = drawer.querySelector("[data-detail-fields]");
  const operationLink = drawer.querySelector("[data-detail-operation]");
  const corridor = getCorridorFromRecord(record);

  lastDrawerTrigger = trigger;
  drawer.querySelector("[data-detail-type]").textContent = record.type;
  drawer.querySelector("[data-detail-title]").textContent = record.title;
  drawer.querySelector("[data-detail-subtitle]").textContent =
    record.subtitle || "";
  drawer.querySelector("[data-detail-page]").textContent = record.page;
  drawer.querySelector("[data-detail-status]").textContent = record.status;
  drawer.querySelector("[data-detail-source]").textContent = record.source;
  drawer.querySelector("[data-detail-updated]").textContent = record.updated;

  fieldsNode.innerHTML = "";
  record.fields.forEach((field) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = field.label;
    dd.textContent = field.value;
    row.appendChild(dt);
    row.appendChild(dd);
    fieldsNode.appendChild(row);
  });

  if (operationLink && corridor && page !== "operation") {
    operationLink.href = `operation.html?corridor=${encodeURIComponent(corridor)}`;
    operationLink.hidden = false;
  } else if (operationLink) {
    operationLink.hidden = true;
  }

  drawer.dataset.recordText = [record.title, record.subtitle]
    .concat(record.fields.map((field) => `${field.label}: ${field.value}`))
    .join("\n");
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add("is-open"));
  body.classList.add("detail-open");
  const closeButton = drawer.querySelector("[data-detail-close].icon-button");
  if (closeButton) closeButton.focus({ preventScroll: true });
};

const isDetailTrigger = (target) => {
  if (
    !target ||
    target.closest(
      "a, button, input, select, textarea, summary, [data-action], [data-map-action], .popover-wrap, .map-controls, .map-toggle, .layer-stack",
    )
  )
    return false;
  const row = target.closest("tbody tr");
  if (row) return true;
  if (target.closest(".bn-rank-item")) return true;
  const card = target.closest("[data-card]");
  return Boolean(
    card && (card.querySelector(".kpi-value") || card.dataset.sourceTitle),
  );
};

const setupDetailAffordances = () => {
  document.querySelectorAll("[data-card]").forEach((card) => {
    if (!card.querySelector(".kpi-value") && !card.dataset.sourceTitle) return;
    card.classList.add("is-detail-trigger");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute(
      "aria-label",
      `Open source record for ${getCardTitle(card)}`,
    );
  });

  document.querySelectorAll("tbody tr").forEach((row) => {
    row.classList.add("is-detail-trigger");
    row.tabIndex = 0;
    const firstCell = row.querySelector("td");
    row.setAttribute(
      "aria-label",
      `Open source record for ${cleanText(firstCell && firstCell.textContent) || "table row"}`,
    );
  });

  document.querySelectorAll(".bn-rank-item").forEach((item) => {
    item.classList.add("is-detail-trigger");
    item.tabIndex = 0;
    const label = cleanText(
      item.querySelector(".bn-rank-top span:first-child") &&
        item.querySelector(".bn-rank-top span:first-child").textContent,
    );
    item.setAttribute("role", "button");
    item.setAttribute(
      "aria-label",
      `Open source record for ${label || "critical segment"}`,
    );
  });
};

const applyOperationDeepLink = () => {
  if (page !== "operation") return;
  const params = new URLSearchParams(window.location.search);
  const corridor = params.get("corridor");
  if (!corridor) return;

  if (searchInput) {
    searchInput.value = corridor;
    applyCardFilters();
  }
  showToast(`Operation view filtered to ${corridor}`);

  const match = Array.prototype.slice
    .call(document.querySelectorAll("tbody tr, [data-card]"))
    .find((item) => {
      return cleanText(item.textContent)
        .toLowerCase()
        .includes(corridor.toLowerCase());
    });
  if (match) setTimeout(() => openDetailDrawer(match), 240);
};

const readStoredTheme = () => {
  try {
    return localStorage.getItem("nitmc-theme");
  } catch {
    return null;
  }
};

const storeTheme = (theme) => {
  try {
    localStorage.setItem("nitmc-theme", theme);
  } catch {
    showToast("Theme changed for this session");
  }
};

const ensureTooltip = () => {
  if (tooltip) return tooltip;
  tooltip = document.createElement("div");
  tooltip.className = "floating-tooltip";
  tooltip.hidden = true;
  document.body.appendChild(tooltip);
  return tooltip;
};

const placeTooltip = (trigger) => {
  const tip = ensureTooltip();
  const rect = trigger.getBoundingClientRect();
  const sidebarItem = trigger.closest(".sidebar");
  const top = sidebarItem ? rect.top + rect.height / 2 : rect.bottom + 10;
  const left = sidebarItem ? rect.right + 12 : rect.left + rect.width / 2;

  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
  tip.style.transform = sidebarItem ? "translateY(-50%)" : "translate(-50%, 0)";
};

const showTooltip = (trigger) => {
  const label = trigger.dataset.tooltip;
  if (!label) return;
  const tip = ensureTooltip();
  tip.textContent = label;
  tip.hidden = false;
  placeTooltip(trigger);
};

const hideTooltip = () => {
  if (tooltip) tooltip.hidden = true;
};

const setupTooltips = () => {
  document.querySelectorAll(".nav-item").forEach((item) => {
    const navText = item.querySelector(".nav-text");
    item.dataset.tooltip =
      navText && navText.textContent
        ? navText.textContent.trim()
        : "Navigation item";
  });

  document
    .querySelectorAll(".icon-button, .collapse-card, .layer-btn, .map-btn")
    .forEach((item) => {
      item.dataset.tooltip =
        item.getAttribute("aria-label") || item.textContent.trim();
    });

  document.querySelectorAll(".info").forEach((item) => {
    const titleSource = item.closest(".card-title");
    const titleNode = titleSource ? titleSource.cloneNode(true) : null;
    if (titleNode) {
      titleNode.querySelectorAll(".info").forEach((info) => info.remove());
    }
    const title =
      titleNode && titleNode.textContent
        ? titleNode.textContent.trim()
        : "Metric";
    item.dataset.tooltip = `${title} details`;
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", item.dataset.tooltip);
  });

  document.querySelectorAll("[data-tooltip]").forEach((item) => {
    item.addEventListener("mouseenter", () => showTooltip(item));
    item.addEventListener("focus", () => showTooltip(item));
    item.addEventListener("mousemove", () => placeTooltip(item));
    item.addEventListener("mouseleave", hideTooltip);
    item.addEventListener("blur", hideTooltip);
  });
};

const closePanels = (except) => {
  [filtersPanel, notificationsPanel].forEach((panel) => {
    if (panel && panel !== except) panel.hidden = true;
  });
};

const togglePanel = (panel) => {
  if (!panel) return;
  const willOpen = panel.hidden;
  closePanels(panel);
  panel.hidden = !willOpen;
};

const setActiveControl = (action, isActive) => {
  document.querySelectorAll(`[data-action="${action}"]`).forEach((control) => {
    control.classList.toggle("is-active", isActive);
    control.setAttribute("aria-pressed", String(isActive));
  });
};

const applyCardFilters = () => {
  const query =
    searchInput && searchInput.value
      ? searchInput.value.trim().toLowerCase()
      : "";
  let visibleCount = 0;

  cards.forEach((card) => {
    const text =
      `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    const matchesSearch = !query || text.includes(query);
    const isStructural =
      card.classList.contains("operation-map-card") ||
      card.querySelector(".table") ||
      card.querySelector(".map-toggle");
    const matchesSeverity =
      selectedSeverity === "all" ||
      card.dataset.severity === selectedSeverity ||
      isStructural;
    const isVisible = matchesSearch && matchesSeverity;

    card.classList.toggle("is-hidden", !isVisible);
    card.classList.toggle("is-match", Boolean(query) && isVisible);
    card.classList.toggle(
      "is-dimmed",
      selectedSeverity !== "all" && isStructural && !card.dataset.severity,
    );
    if (isVisible) visibleCount += 1;
  });

  return visibleCount;
};

const findCardByTitle = (title) => {
  for (let index = 0; index < cards.length; index += 1) {
    const titleNode = cards[index].querySelector(".card-title");
    if (
      titleNode &&
      titleNode.textContent &&
      titleNode.textContent.toLowerCase().includes(title.toLowerCase())
    ) {
      return cards[index];
    }
  }
  return null;
};

const setCardValue = (title, value, detail) => {
  const card = findCardByTitle(title);
  const valueNode = card ? card.querySelector(".kpi-value") : null;
  const detailNode = card ? card.querySelector(".kpi-row") : null;

  if (valueNode) {
    let firstText = null;
    Array.prototype.slice.call(valueNode.childNodes).some((node) => {
      if (node.nodeType === 3) {
        firstText = node;
        return true;
      }
      return false;
    });
    if (firstText) firstText.textContent = `${value} `;
    else
      valueNode.insertBefore(
        document.createTextNode(`${value} `),
        valueNode.firstChild,
      );
  }
  if (detail && detailNode) detailNode.innerHTML = detail;
};

const updateSmartSiteGraphic = (zone, profile) => {
  const site = document.querySelector("[data-smart-site]");
  const title = document.querySelector("[data-smart-site-title]");
  const phaseBadge = document.querySelector("[data-smart-site-phases]");
  const core = document.querySelector("[data-smart-site-core]");
  const siteType = document.querySelector("[data-smart-site-type]");
  const phaseNodes = Array.prototype.slice.call(
    document.querySelectorAll(".signal-site .phase-node"),
  );
  const junctionId = zone.replace("Junction ", "");
  const phases = profile.phaseLabels || ["A", "B", "C", "D"];
  const layout = profile.siteLayout || "cross";

  if (site) {
    site.className = `signal-site layout-${layout}`;
  }
  if (title) title.textContent = `${junctionId} · Site Graphic`;
  if (phaseBadge) phaseBadge.textContent = `${profile.phases} phases`;
  if (core)
    core.innerHTML = `TCS ${junctionId}<span>${profile.phases} phases</span>`;
  if (siteType)
    siteType.textContent = profile.siteType || "Signalised junction";
  phaseNodes.forEach((node, index) => {
    node.textContent = phases[index] || "";
  });
};

const buildSmartDelaySeries = (profile) => {
  const base = Number(profile.delay) || 30;
  const seed = profile.delayPattern || [base];
  const start = new Date(2026, 4, 21);

  return Array.from({ length: 21 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);

    const day = date.getDay();
    const weekend = day === 0 || day === 6;
    const seeded = seed[index % seed.length] - base;
    const trend =
      base >= 50 ? index * 0.75 : base >= 35 ? index * 0.38 : index * 0.12;
    const commutePulse =
      day >= 1 && day <= 5 ? (day === 1 || day === 5 ? 4 : 7) : -7;
    const weeklyWave = Math.sin(index / 2.2) * 4;
    const incidentPulse = base >= 50 && (index === 12 || index === 18) ? 10 : 0;
    const recoveryDip = index === 15 ? -6 : 0;
    const delay = Math.round(
      Math.max(
        14,
        Math.min(
          85,
          base -
            9 +
            trend +
            seeded * 0.42 +
            commutePulse +
            weeklyWave +
            incidentPulse +
            recoveryDip,
        ),
      ),
    );
    const label = `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;

    return { label, delay, weekend };
  });
};

const updateSmartDelayChart = (profile) => {
  const chart = document.querySelector("[data-smart-delay-chart]");
  if (!chart || !profile.delayPattern) return;

  const series = buildSmartDelaySeries(profile);
  const values = series.map((item) => item.delay);
  const average = Math.round(
    values.reduce((sum, value) => sum + value, 0) / values.length,
  );
  const peak = Math.max.apply(null, values);
  const recent = values.slice(-7);
  const previous = values.slice(-14, -7);
  const recentAverage = Math.round(
    recent.reduce((sum, value) => sum + value, 0) / recent.length,
  );
  const previousAverage = Math.round(
    previous.reduce((sum, value) => sum + value, 0) / previous.length,
  );
  const delta = recentAverage - previousAverage;
  chart.innerHTML = "";

  const insights = document.createElement("div");
  insights.className = "delay-insights";
  insights.innerHTML = `
    <span><b>${average}s</b> 21-day avg</span>
    <span><b>${peak}s</b> peak delay</span>
    <span class="${delta > 0 ? "danger" : "success"}"><b>${delta > 0 ? "+" : ""}${delta}s</b> last 7 days</span>
    <span><i></i> 50s threshold</span>
  `;

  const plot = document.createElement("div");
  plot.className = "delay-plot";

  const threshold = document.createElement("div");
  threshold.className = "delay-threshold";
  threshold.style.bottom = `${Math.min(88, Math.max(24, (50 / 85) * 100))}%`;
  threshold.dataset.label = "50s";
  plot.appendChild(threshold);

  series.forEach((point, index) => {
    const wrap = document.createElement("div");
    const bar = document.createElement("div");
    const label = document.createElement("div");
    const height = Math.max(
      12,
      Math.min(100, Math.round((point.delay / 85) * 100)),
    );

    wrap.className = "bar-wrap";
    if (point.weekend) wrap.classList.add("weekend");
    bar.className = `bar ${point.delay >= 50 ? "danger" : point.delay >= 34 ? "warning" : "success"}`;
    bar.style.height = `${height}%`;
    bar.dataset.value = `${point.delay}s`;
    label.className = "x";
    label.textContent =
      index % 2 === 0 || index === series.length - 1 ? point.label : "";

    wrap.appendChild(bar);
    wrap.appendChild(label);
    plot.appendChild(wrap);
  });

  chart.appendChild(insights);
  chart.appendChild(plot);
};

const updateSmartPhaseCards = (profile) => {
  const phaseGrid = document.querySelector("[data-smart-phase-grid]");
  const labels = profile.phaseLabels || ["A", "B", "C", "D"];
  if (!phaseGrid) return;

  phaseGrid.innerHTML = "";
  labels
    .concat(labels.length < Number(profile.phases) ? ["Ped", "Turn"] : [])
    .slice(0, 6)
    .forEach((phase, index) => {
      const card = document.createElement("div");
      const title = document.createElement("b");
      const detail = document.createElement("span");
      const green = Math.max(
        24,
        44 - index * 3 + (Number(profile.delay) > 45 ? 4 : 0),
      );
      const split = Math.max(10, Math.round(green / 2.4));

      card.className = "phase-card";
      if (Number(profile.delay) >= 50 && index >= 3)
        card.classList.add("danger");
      else if (Number(profile.delay) >= 35 && index >= 2)
        card.classList.add("warning");

      title.textContent = phase === "Ped" ? "Pedestrian" : `Phase ${phase}`;
      detail.textContent = card.classList.contains("danger")
        ? `Delay high · Green ${green}s`
        : card.classList.contains("warning")
          ? `Queue watch · Split ${split}%`
          : `Green ${green}s · Split ${split}%`;

      card.appendChild(title);
      card.appendChild(detail);
      phaseGrid.appendChild(card);
    });
};

const syncSmartJunctionSelection = (zone) => {
  if (page !== "smart") return;

  document.querySelectorAll(".junction-list .device-row").forEach((row) => {
    row.classList.toggle("is-selected", row.dataset.profile === zone);
  });
};

const applyProfile = (zone, range) => {
  const pageProfiles = dashboardProfiles[page];
  const profile = pageProfiles ? pageProfiles[zone] : null;
  if (!profile) return;

  if (page === "executive") {
    setCardValue(
      "National Traffic Health Index",
      profile.health,
      `<span class="status success">${profile.healthStatus}</span><span>${range} view</span>`,
    );
    setCardValue(
      "Congestion Summary",
      profile.congestion,
      "updated for selected zone",
    );
    setCardValue(
      "Incident Summary",
      profile.incidents,
      "updated for selected zone",
    );
    setCardValue(
      "Zone Congestion Level",
      profile.zoneCongestion,
      `filtered by ${zone}`,
    );
    setCardValue(
      "Traffic Jam Count",
      profile.trafficJams,
      `filtered by ${zone}`,
    );
  }

  if (page === "operation") {
    setCardValue(
      "Live Congestion",
      profile.congestion,
      `<span class="status warning">${range}</span> ${zone}`,
    );
    setCardValue(
      "Incident Alert",
      profile.incidents,
      `<span class="status danger">Critical view</span> ${zone}`,
    );
    setCardValue(
      "Queue Length",
      profile.queue,
      `<span class="status blue">Top corridor</span> ${zone}`,
    );
    setCardValue(
      "Average Delay",
      profile.delay,
      `${range.toLowerCase()} travel loss`,
    );
    setCardValue("Hotspots", profile.hotspots, "active congestion clusters");
    setCardValue(
      "Operator Action",
      profile.actions,
      `<span class="status success">In progress</span> response tasks`,
    );

    if (profile.labels)
      profile.labels.forEach((label, index) => {
        const labelNode = document.querySelector(`.ml${index + 1}`);
        if (labelNode) labelNode.textContent = label;
      });
    moveRealMapToProfile(profile);
  }

  if (page === "tdc") {
    setCardValue(
      "Total Volume",
      profile.volume,
      `<span class="status blue">${range}</span> vehicles counted`,
    );
    setCardValue("Average Speed", profile.speed, "sensor-level average");
    setCardValue("Density", profile.density, "traffic concentration");
    setCardValue("Level of Service", profile.los, "dominant LOS");
    setCardValue(
      "Device Health",
      profile.health,
      `<span class="status success">Normal</span> active feeds`,
    );
    moveRealMapToProfile(profile);
  }

  if (page === "smart") {
    setCardValue(
      "Junction Delay",
      profile.delay,
      `<span class="status danger">${range}</span> average vehicle delay`,
    );
    setCardValue("Queue Length", profile.queue, "critical approach arm");
    setCardValue(
      "Phase Performance",
      profile.phases,
      `<span class="status blue">Active</span> signal phases`,
    );
    setCardValue(
      "Signal Efficiency",
      profile.efficiency,
      "cycle utilisation score",
    );
    setCardValue("Cycle Failure Risk", profile.risk, "oversaturated cycles");
    setCardValue("Timing Action", profile.actions, "phases need review");
    syncSmartJunctionSelection(zone);
    updateSmartSiteGraphic(zone, profile);
    updateSmartDelayChart(profile);
    updateSmartPhaseCards(profile);
    moveRealMapToProfile(profile);
  }
};

const applyFilters = () => {
  const zone = zoneSelect ? zoneSelect.value : "All Zones";
  const range = rangeSelect ? rangeSelect.value : "Today";
  applyProfile(zone, range);
  const count = applyCardFilters();

  if (zoneFilter) {
    const pageProfiles = dashboardProfiles[page];
    const activeProfile = pageProfiles ? pageProfiles[zone] : null;
    const zoneSubtext =
      activeProfile && activeProfile.zoneSubtext
        ? activeProfile.zoneSubtext
        : zone === "All Zones"
          ? "National Overview"
          : "Filtered View";
    zoneFilter.innerHTML = `<span>⌖</span> ${zone}<small>${zoneSubtext}</small>`;
    zoneFilter.classList.toggle(
      "is-filtered",
      Boolean(zoneSelect && zoneSelect.selectedIndex > 0),
    );
  }

  if (dateFilter) {
    const timestamp =
      page === "operation"
        ? "07 Dec 2021, 11:30 AM"
        : page === "tdc" || page === "smart"
          ? "10 Jun 2026, 11:30 AM"
          : "09 Jun 2026, 10:49 AM";
    dateFilter.innerHTML = `${range}<small>${timestamp}</small>`;
    dateFilter.classList.toggle(
      "is-filtered",
      Boolean(rangeSelect && rangeSelect.selectedIndex > 0),
    );
  }

  closePanels();
  showToast(`${count} panels visible for ${zone} · ${range}`);
};

document.querySelectorAll("[data-action]").forEach((control) => {
  control.addEventListener("click", () => {
    const action = control.dataset.action;

    if (action === "toggle-sidebar") {
      body.classList.toggle("sidebar-collapsed");
      showToast(
        body.classList.contains("sidebar-collapsed")
          ? "Sidebar collapsed"
          : "Sidebar expanded",
      );
    }

    if (action === "toggle-presentation") {
      body.classList.toggle("presentation");
      body.classList.remove("screenshot");
      setActiveControl(
        "toggle-presentation",
        body.classList.contains("presentation"),
      );
      setTimeout(() => {
        if (realMap) realMap.invalidateSize();
      }, 120);
      showToast(
        body.classList.contains("presentation")
          ? "Export view on. Press Esc to exit."
          : "Export view off",
      );
    }

    if (action === "toggle-theme") {
      body.classList.toggle("dark");
      storeTheme(body.classList.contains("dark") ? "dark" : "light");
      setActiveControl("toggle-theme", body.classList.contains("dark"));
      applyMapTheme();
      showToast(
        body.classList.contains("dark")
          ? "Dark theme enabled"
          : "Light theme enabled",
      );
    }

    if (action === "toggle-notifications") togglePanel(notificationsPanel);
    if (action === "toggle-filters") togglePanel(filtersPanel);

    if (action === "mark-notifications-read") {
      document
        .querySelectorAll(".panel-item.unread")
        .forEach((item) => item.classList.remove("unread"));
      const notifyDot = document.querySelector(".notify-dot");
      if (notifyDot) notifyDot.remove();
      showToast("Notifications marked as read");
    }

    if (action === "reset-filters") {
      selectedSeverity = "all";
      if (zoneSelect) zoneSelect.selectedIndex = 0;
      if (rangeSelect) rangeSelect.selectedIndex = 0;
      document.querySelectorAll("#severity-filter button").forEach((button) => {
        button.classList.toggle("selected", button.dataset.severity === "all");
      });
      applyFilters();
    }

    if (action === "apply-filters") applyFilters();
    if (action === "show-history")
      showToast("Historical trend view queued for this module");

    if (action === "calculate-route")
      showToast(
        "Route calculated: 26 min fastest (NKVE–Sprint) · 32 min shortest/cheapest",
      );
    if (action === "reset-journey")
      showToast("Route reset: Putra Heights → KKR Malaysia, Kuala Lumpur");
    if (action === "depart-now")
      showToast("Depart now · ETA 11:56 AM · Moderate congestion on route");
    if (action === "fetch-social")
      showToast("Fetched 50 records · 09/11/2021 · LLM Trafik / Public Posts");
    if (action === "reload-api")
      showToast(
        "Google API reloaded · 48 routes updated · 09/11/2021 02:38 PM",
      );
    if (action === "ms-select-all") showToast("All 48 routes selected");
    if (action === "ms-unselect") showToast("Selection cleared");
    if (action === "run-scenario")
      showToast("Scenario running · Transit modal shift → V/C 0.61 projected");
    if (action === "cp-tool") {
      const tool = button.dataset.tool;
      document
        .querySelectorAll(".cp-tool")
        .forEach((t) => t.classList.remove("active"));
      button.classList.add("active");
      showToast(`Tool selected: ${tool.replace("-", " ")}`);
    }
    if (action === "cp-draw") {
      const tool = button.dataset.tool;
      if (tool === "undo") {
        showToast("Last drawing action undone");
        return;
      }
      if (tool === "save") {
        showToast("Drawing saved to planning assets");
        return;
      }
      document
        .querySelectorAll(".cp-draw-btn")
        .forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      showToast(`Drawing tool: ${tool}`);
    }
    if (action === "cp-add") {
      const type = button.dataset.type;
      document
        .querySelectorAll(".cp-menu-row")
        .forEach((r) => r.classList.remove("active"));
      button.classList.add("active");
      showToast(`Placed: ${type.replace("-", " ")} marker`);
    }
    if (action === "cp-export") showToast("Planning map exported to PNG");
    if (action === "run-forecast")
      showToast(
        "Forecast running · AI model processing 6 data streams · ETA 3 seconds",
      );
    if (action === "calculate-impact")
      showToast(
        "Impact calculated · 18.6 t CO₂ · 7.4 kL fuel wastage · Model updated",
      );
    if (action === "refresh-eta")
      showToast(
        "Bus ETA refreshed · BD664 next in 6 min · Route 710 on schedule",
      );
    if (action === "select-bus-route") {
      const route = button.dataset.route;
      document
        .querySelectorAll(".bus-route-item")
        .forEach((i) => i.classList.remove("active"));
      button.classList.add("active");
      showToast(`Route ${route} selected`);
    }
    if (action === "add-user")
      showToast(
        "Add User · Invite form opening · RBAC role assignment required",
      );
    if (action === "edit-thresholds")
      showToast(
        "Threshold editor · Changes require admin approval before taking effect",
      );
    if (action === "view-audit")
      showToast("Audit Trail · Exporting last 30 days · 2,847 events logged");
    if (action === "mark-notifications-read") {
      document
        .querySelectorAll(".panel-item.unread")
        .forEach((i) => i.classList.remove("unread"));
      showToast("All notifications marked as read");
    }
  });
});

document.querySelectorAll("#severity-filter button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedSeverity = button.dataset.severity;
    document
      .querySelectorAll("#severity-filter button")
      .forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
  });
});

document.querySelectorAll(".map-toggle button").forEach((button) => {
  button.addEventListener("click", () => {
    const mapCard = button.closest(".operation-map-card");
    const base =
      button.dataset.mapBase || button.textContent.trim().toLowerCase();

    const toggle = button.closest(".map-toggle");
    if (toggle)
      toggle.querySelectorAll("button").forEach((option) => {
        option.classList.remove("selected");
        option.setAttribute("aria-pressed", "false");
      });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    applyMapTheme();
    showToast(
      body.classList.contains("dark")
        ? `${button.textContent.trim()} selected. Night map active in dark mode.`
        : `${button.textContent.trim()} base layer selected`,
    );
  });
});

document.querySelectorAll(".layer-btn, .map-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const mapCard = button.closest(".operation-map-card");
    const tdcMapCard = button.closest(".tdc-map-card");
    const smartMapCard = button.closest(".smart-map-card");
    const journeyMapCard = button.closest(".journey-map-card");
    const msMapCard = button.closest(".ms-map-card");
    const cpMapCard = button.closest(".cp-map-card");
    const busMapCard = button.closest(".bus-map-card");
    const predMapCard = button.closest(".pred-map-card");
    const sustMapCard = button.closest(".sust-map-card");
    const rsMapCard = button.closest(".rs-map-card");
    const dqMapCard = button.closest(".dq-map-card");
    const bnMapCard = button.closest(".bn-map-card");
    const action = button.dataset.mapAction;
    const layer = button.dataset.mapLayer;
    const tdcLayer = button.dataset.tdcLayer;
    const smartLayer = button.dataset.smartLayer;
    const journeyLayer = button.dataset.journeyLayer;
    const msLayer = button.dataset.msLayer;
    const cpLayer = button.dataset.cpLayer;
    const busLayer = button.dataset.busLayer;
    const predLayer = button.dataset.predLayer;
    const sustLayer = button.dataset.sustLayer;
    const rsLayer = button.dataset.rsLayer;
    const dqLayer = button.dataset.dqLayer;
    const bnLayer = button.dataset.bnLayer;
    const label = button.getAttribute("aria-label") || "Layer";

    if (!mapCard && tdcMapCard) {
      if (action === "center") {
        tdcMapCard.classList.remove("is-centering");
        void tdcMapCard.offsetWidth;
        tdcMapCard.classList.add("is-centering");
        const device = zoneSelect ? zoneSelect.value : "SRT_VIDS_005";
        const profile = dashboardProfiles.tdc
          ? dashboardProfiles.tdc[device]
          : null;
        moveRealMapToProfile(profile || dashboardProfiles.tdc["SRT_VIDS_005"]);
        setTimeout(() => tdcMapCard.classList.remove("is-centering"), 760);
        showToast("TDC map centered on selected device");
        return;
      }

      if (!tdcLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      tdcMapCard.classList.toggle("hide-tdc-" + tdcLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && smartMapCard) {
      if (action === "center") {
        smartMapCard.classList.remove("is-centering");
        void smartMapCard.offsetWidth;
        smartMapCard.classList.add("is-centering");
        const junction = zoneSelect ? zoneSelect.value : "Junction 107";
        const profile = dashboardProfiles.smart
          ? dashboardProfiles.smart[junction]
          : null;
        moveRealMapToProfile(
          profile || dashboardProfiles.smart["Junction 107"],
        );
        setTimeout(() => smartMapCard.classList.remove("is-centering"), 760);
        showToast("Signal map centered on selected junction");
        return;
      }

      if (!smartLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      smartMapCard.classList.toggle("hide-smart-" + smartLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && journeyMapCard) {
      if (action === "center") {
        journeyMapCard.classList.remove("is-centering");
        void journeyMapCard.offsetWidth;
        journeyMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.09, 101.63], 11, { animate: true, duration: 0.65 });
        }
        setTimeout(() => journeyMapCard.classList.remove("is-centering"), 760);
        showToast("Journey map centered on route");
        return;
      }

      if (!journeyLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      journeyMapCard.classList.toggle("hide-journey-" + journeyLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && msMapCard) {
      if (action === "center") {
        msMapCard.classList.remove("is-centering");
        void msMapCard.offsetWidth;
        msMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.12, 101.66], 12, { animate: true, duration: 0.65 });
        }
        setTimeout(() => msMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Kuala Lumpur / Klang Valley");
        return;
      }

      if (!msLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      msMapCard.classList.toggle("hide-ms-" + msLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && cpMapCard) {
      if (action === "center") {
        cpMapCard.classList.remove("is-centering");
        void cpMapCard.offsetWidth;
        cpMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.16, 101.67], 12, { animate: true, duration: 0.65 });
        }
        setTimeout(() => cpMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Kuala Lumpur planning area");
        return;
      }

      if (!cpLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      cpMapCard.classList.toggle("hide-cp-" + cpLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && busMapCard) {
      if (action === "center") {
        busMapCard.classList.remove("is-centering");
        void busMapCard.offsetWidth;
        busMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.09, 101.56], 11, { animate: true, duration: 0.65 });
        }
        setTimeout(() => busMapCard.classList.remove("is-centering"), 760);
        showToast("Bus map centered on Klang–KL corridor");
        return;
      }

      if (!busLayer) return;

      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      busMapCard.classList.toggle("hide-bus-" + busLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && predMapCard) {
      if (action === "center") {
        predMapCard.classList.remove("is-centering");
        void predMapCard.offsetWidth;
        predMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.148, 101.693], 12, {
            animate: true,
            duration: 0.65,
          });
        }
        setTimeout(() => predMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Greater KL prediction zone");
        return;
      }
      if (!predLayer) return;
      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      predMapCard.classList.toggle("hide-pred-" + predLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && sustMapCard) {
      if (action === "center") {
        sustMapCard.classList.remove("is-centering");
        void sustMapCard.offsetWidth;
        sustMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.148, 101.693], 12, {
            animate: true,
            duration: 0.65,
          });
        }
        setTimeout(() => sustMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Greater KL emission zones");
        return;
      }
      if (!sustLayer) return;
      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      sustMapCard.classList.toggle("hide-sust-" + sustLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && rsMapCard) {
      if (action === "center") {
        rsMapCard.classList.remove("is-centering");
        void rsMapCard.offsetWidth;
        rsMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.148, 101.693], 12, {
            animate: true,
            duration: 0.65,
          });
        }
        setTimeout(() => rsMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Greater KL road safety zones");
        return;
      }
      if (!rsLayer) return;
      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      rsMapCard.classList.toggle("hide-rs-" + rsLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && dqMapCard) {
      if (action === "center") {
        dqMapCard.classList.remove("is-centering");
        void dqMapCard.offsetWidth;
        dqMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.148, 101.693], 12, {
            animate: true,
            duration: 0.65,
          });
        }
        setTimeout(() => dqMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Greater KL agency integration zones");
        return;
      }
      if (!dqLayer) return;
      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      dqMapCard.classList.toggle("hide-dq-" + dqLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard && bnMapCard) {
      if (action === "center") {
        bnMapCard.classList.remove("is-centering");
        void bnMapCard.offsetWidth;
        bnMapCard.classList.add("is-centering");
        if (realMap) {
          realMap.invalidateSize();
          realMap.flyTo([3.148, 101.693], 12, {
            animate: true,
            duration: 0.65,
          });
        }
        setTimeout(() => bnMapCard.classList.remove("is-centering"), 760);
        showToast("Map centered on Greater KL capacity hotspots");
        return;
      }
      if (!bnLayer) return;
      button.classList.toggle("is-active");
      const enabled = button.classList.contains("is-active");
      button.setAttribute("aria-pressed", String(enabled));
      bnMapCard.classList.toggle("hide-bn-" + bnLayer, !enabled);
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
      return;
    }

    if (!mapCard) return;

    if (action === "fullscreen") {
      mapCard.classList.toggle("is-expanded");
      setTimeout(() => {
        if (realMap) realMap.invalidateSize();
      }, 180);
      showToast(
        mapCard.classList.contains("is-expanded")
          ? "Map expanded"
          : "Map restored",
      );
      return;
    }

    if (action === "center") {
      mapCard.classList.remove("is-centering");
      void mapCard.offsetWidth;
      mapCard.classList.add("is-centering");
      const zone = zoneSelect ? zoneSelect.value : "Kuala Lumpur";
      const profile = dashboardProfiles.operation
        ? dashboardProfiles.operation[zone]
        : null;
      moveRealMapToProfile(
        profile || dashboardProfiles.operation["Kuala Lumpur"],
      );
      setTimeout(() => mapCard.classList.remove("is-centering"), 760);
      showToast("Map centered on active zone");
      return;
    }

    if (!layer) return;

    button.classList.toggle("is-active");
    const enabled = setMapLayer(layer, button.classList.contains("is-active"));
    syncLayerCards();
    if (layer !== "traffic" || enabled || googleMapsApiKey) {
      showToast(`${label} ${enabled ? "enabled" : "hidden"}`);
    }
  });
});

const setMapLayer = (layer, enabled) => {
  const mapCard = document.querySelector(".operation-map-card");
  const layerButton = document.querySelector(
    `.layer-btn[data-map-layer="${layer}"]`,
  );

  if (layer === "traffic") {
    showGoogleTraffic(enabled);
    if (mapCard) mapCard.classList.add("hide-traffic");
    if (enabled && !googleMapsApiKey) enabled = false;
  } else if (layer === "roads" && realMap && roadOverlayLayer) {
    if (googleMapsApiKey) {
      showGoogleRoads(enabled);
      if (realMap.hasLayer(roadOverlayLayer))
        realMap.removeLayer(roadOverlayLayer);
    } else {
      if (enabled && !realMap.hasLayer(roadOverlayLayer))
        roadOverlayLayer.addTo(realMap);
      if (!enabled && realMap.hasLayer(roadOverlayLayer))
        realMap.removeLayer(roadOverlayLayer);
    }
  } else if (layer === "roads") {
    showGoogleRoads(enabled);
    if (enabled && !googleMapsApiKey) enabled = false;
  } else if (mapCard) {
    mapCard.classList.toggle("hide-" + layer, !enabled);
  }

  if (layerButton) {
    layerButton.classList.toggle("is-active", enabled);
    layerButton.setAttribute("aria-pressed", String(enabled));
  }

  return enabled;
};

const syncLayerCards = () => {
  document.querySelectorAll(".layer-card").forEach((card) => {
    const layers = (card.dataset.layerGroup || "").split(",");
    const allEnabled = layers.every((layer) => {
      const layerButton = document.querySelector(
        `.layer-btn[data-map-layer="${layer}"]`,
      );
      return layerButton && layerButton.classList.contains("is-active");
    });
    const badge = card.querySelector(".badge");

    card.classList.toggle("is-active", allEnabled);
    if (badge) {
      badge.textContent = allEnabled ? "On" : "Off";
      badge.classList.toggle("success", allEnabled);
      badge.classList.toggle("danger", !allEnabled);
    }
  });
};

document.querySelectorAll(".layer-card").forEach((card) => {
  card.addEventListener("click", () => {
    const layers = (card.dataset.layerGroup || "").split(",");
    const shouldEnable = !card.classList.contains("is-active");
    const labelNode = card.querySelector("b");
    const label =
      labelNode && labelNode.textContent
        ? labelNode.textContent.trim()
        : "Layer group";

    layers.forEach((layer) => setMapLayer(layer, shouldEnable));
    syncLayerCards();
    showToast(`${label} ${card.classList.contains("is-active") ? "enabled" : "hidden"}`);
  });
});

document.querySelectorAll(".alert, .action").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("layer-card")) return;
    const labelNode = button.querySelector("b");
    const label =
      labelNode && labelNode.textContent
        ? labelNode.textContent.trim()
        : "Operation item";
    showToast(`${label} selected`);
  });
});

document.querySelectorAll(".social-marker").forEach((marker) => {
  marker.addEventListener("click", () => {
    document
      .querySelectorAll(".social-marker.is-selected")
      .forEach((selectedMarker) => {
        if (selectedMarker !== marker)
          selectedMarker.classList.remove("is-selected");
      });

    marker.classList.toggle("is-selected");

    const countNode = marker.querySelector("small");
    const count =
      countNode && countNode.textContent ? countNode.textContent.trim() : "0";
    const platform = marker.dataset.platform || "Social";
    const signal = marker.dataset.signal || "public report";
    const tone = marker.dataset.tone || "Monitor";
    showToast(`${platform}: ${count} posts · ${signal} · ${tone}`);
  });

  marker.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    marker.click();
  });
});

document.querySelectorAll(".asset-marker").forEach((marker) => {
  marker.addEventListener("click", () => {
    document
      .querySelectorAll(".asset-marker.is-selected")
      .forEach((selectedMarker) => {
        if (selectedMarker !== marker)
          selectedMarker.classList.remove("is-selected");
      });

    marker.classList.toggle("is-selected");

    const type = marker.dataset.assetType || "Map asset";
    const name = marker.dataset.assetName || "Selected point";
    const status = marker.dataset.assetStatus || "Monitoring";
    const detail = marker.dataset.assetDetail || "Live";
    showToast(`${type}: ${name} · ${status} · ${detail}`);
  });

  marker.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    marker.click();
  });
});

document.querySelectorAll(".device-row").forEach((row) => {
  row.addEventListener("click", () => {
    document
      .querySelectorAll(".device-row.is-selected")
      .forEach((selectedRow) => {
        selectedRow.classList.remove("is-selected");
      });
    row.classList.add("is-selected");

    const labelNode = row.querySelector("b");
    const label =
      labelNode && labelNode.textContent
        ? labelNode.textContent.trim()
        : "TDC device";
    const profile = row.dataset.profile;

    if (profile && zoneSelect) {
      zoneSelect.value = profile;
      applyFilters();
    }

    showToast(`${label} selected`);
  });
});

syncLayerCards();

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const count = applyCardFilters();
    if (searchInput.value.trim()) showToast(`${count} matching panels`);
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    const href = item.getAttribute("href");
    if (href && href !== "#") return;

    event.preventDefault();
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");

    const labelNode = item.querySelector(".nav-text");
    const label =
      labelNode && labelNode.textContent ? labelNode.textContent : "Dashboard";
    document.querySelector("h1").textContent = label;
    document.querySelector(".subtitle").textContent =
      label === "Executive Dashboard"
        ? "Real-time overview of national traffic conditions"
        : "Previewing module shell with executive-level metrics retained";
    showToast(`${label} selected`);
  });
});

document.addEventListener("keydown", (event) => {
  const isSearchShortcut =
    (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

  if (isSearchShortcut) {
    event.preventDefault();
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }

  if (event.key === "Escape") {
    if (detailDrawer && detailDrawer.classList.contains("is-open")) {
      closeDetailDrawer();
      return;
    }
    closePanels();
    if (
      body.classList.contains("presentation") ||
      body.classList.contains("screenshot")
    ) {
      body.classList.remove("presentation", "screenshot");
      setActiveControl("toggle-presentation", false);
      showToast("Returned to normal view");
    }
  }
});

document.addEventListener("click", (event) => {
  if (isDetailTrigger(event.target)) {
    openDetailDrawer(event.target);
  }
  if (!event.target.closest(".popover-wrap")) closePanels();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (!isDetailTrigger(event.target)) return;
  event.preventDefault();
  openDetailDrawer(event.target);
});

const savedTheme = readStoredTheme();
if (savedTheme === "dark") {
  body.classList.add("dark");
  setActiveControl("toggle-theme", true);
}

setupTooltips();
setupDetailAffordances();
if (window.lucide) {
  window.lucide.createIcons();
}
initRealMap();
applyMapTheme();
if (page === "smart" && zoneSelect) {
  applyProfile(zoneSelect.value, rangeSelect ? rangeSelect.value : "All Day");
}
applyOperationDeepLink();

const days = ["07/12", "06/12", "05/12", "04/12", "03/12", "02/12", "01/12"];
const times = [
  "12am",
  "2am",
  "4am",
  "6am",
  "8am",
  "12pm",
  "2pm",
  "4pm",
  "6pm",
  "8pm",
  "10pm",
  "",
];

if (heatmap) {
  const header = ["<div></div>"].concat(
    times.map((time) => `<div class="h">${time}</div>`),
  );
  const rows = [];

  days.forEach((day, dayIndex) => {
    const cells = [`<div class="d">${day}</div>`];

    for (let hourIndex = 0; hourIndex < 12; hourIndex += 1) {
      const score = (hourIndex * 9 + dayIndex * 7) % 100;
      const level =
        score > 82
          ? "severe"
          : score > 62
            ? "heavy"
            : score > 34
              ? "mod"
              : "smooth";
      cells.push(
        `<div class="cell ${level}" aria-label="${day} ${times[hourIndex]} ${level}"></div>`,
      );
    }

    cells.forEach((cell) => rows.push(cell));
  });

  heatmap.innerHTML = header.concat(rows).join("");
}
