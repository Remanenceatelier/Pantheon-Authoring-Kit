const ZONE_MAPS = [
  {id:1,name:"Dun Morogh",image:"maps/dunmorogh.webp",mapId:0,w:1000,h:667,b:{left:1802.0833,right:-3122.9165,top:-3877.0833,bottom:-7160.4165}},
  {id:3,name:"Badlands",image:"maps/badlands.webp",mapId:0,w:1000,h:667,b:{left:-2079.1665,right:-4566.6665,top:-5889.583,bottom:-7547.9165}},
  {id:4,name:"Blasted Lands",image:"maps/blastedlands.webp",mapId:0,w:1000,h:667,b:{left:-1241.6666,right:-4591.6665,top:-10566.666,bottom:-12800}},
  {id:8,name:"Swamp of Sorrows",image:"maps/swampofsorrows.webp",mapId:0,w:1000,h:667,b:{left:-2222.9165,right:-4516.6665,top:-9620.833,bottom:-11150}},
  {id:10,name:"Duskwood",image:"maps/duskwood.webp",mapId:0,w:1000,h:667,b:{left:833.3333,right:-1866.6666,top:-9716.666,bottom:-11516.666}},
  {id:11,name:"Wetlands",image:"maps/wetlands.webp",mapId:0,w:1000,h:667,b:{left:-389.5833,right:-4525,top:-2147.9165,bottom:-4904.1665}},
  {id:12,name:"Elwynn Forest",image:"maps/elwynn.webp",mapId:0,w:1000,h:667,b:{left:1535.4166,right:-1935.4166,top:-7939.583,bottom:-10254.166}},
  {id:14,name:"Durotar",image:"maps/durotar.webp",mapId:1,w:1000,h:667,b:{left:-1962.4999,right:-7249.9995,top:1808.3333,bottom:-1716.6666}},
  {id:15,name:"Dustwallow Marsh",image:"maps/dustwallow.webp",mapId:1,w:1000,h:667,b:{left:-974.9999,right:-6225,top:-2033.3333,bottom:-5533.333}},
  {id:16,name:"Azshara",image:"maps/azshara.webp",mapId:1,w:1000,h:667,b:{left:-3277.0833,right:-8347.916,top:5341.6665,bottom:1960.4166}},
  {id:17,name:"The Barrens",image:"maps/barrens.jpg",mapId:1,w:1000,h:667,b:{left:2622.9165,right:-7510.4165,top:1612.4999,bottom:-5143.75}},
  {id:28,name:"Western Plaguelands",image:"maps/westernplaguelands.webp",mapId:0,w:1000,h:667,b:{left:416.6667,right:-3883.3333,top:3366.6665,bottom:500}},
  {id:33,name:"Stranglethorn Vale",image:"maps/stranglethorn.webp",mapId:0,w:1000,h:667,b:{left:2220.8333,right:-4160.4165,top:-11168.75,bottom:-15422.916}},
  {id:36,name:"Alterac Mountains",image:"maps/alterac.webp",mapId:0,w:1000,h:667,b:{left:783.3333,right:-2016.6666,top:1500,bottom:-366.6667}},
  {id:38,name:"Loch Modan",image:"maps/lochmodan.webp",mapId:0,w:1000,h:667,b:{left:-1993.7499,right:-4752.083,top:-4487.5,bottom:-6327.083}},
  {id:40,name:"Westfall",image:"maps/westfall.webp",mapId:0,w:1000,h:667,b:{left:3016.6665,right:-483.3333,top:-9400,bottom:-11733.333}},
  {id:41,name:"Deadwind Pass",image:"maps/deadwindpass.webp",mapId:0,w:1000,h:667,b:{left:-833.3333,right:-3333.3333,top:-9866.666,bottom:-11533.333}},
  {id:44,name:"Redridge Mountains",image:"maps/redridge.webp",mapId:0,w:1000,h:667,b:{left:-1570.8333,right:-3741.6665,top:-8575,bottom:-10022.916}},
  {id:45,name:"Arathi Highlands",image:"maps/arathi.webp",mapId:0,w:1000,h:667,b:{left:-866.6666,right:-4466.6665,top:-133.3333,bottom:-2533.3333}},
  {id:46,name:"Burning Steppes",image:"maps/burningsteppes.webp",mapId:0,w:1000,h:667,b:{left:-266.6667,right:-3195.8333,top:-7031.2495,bottom:-8983.333}},
  {id:47,name:"The Hinterlands",image:"maps/hinterlands.webp",mapId:0,w:1000,h:667,b:{left:-1575,right:-5425,top:1466.6666,bottom:-1100}},
  {id:51,name:"Searing Gorge",image:"maps/searinggorge.webp",mapId:0,w:1000,h:667,b:{left:-322.9167,right:-2554.1665,top:-6100,bottom:-7587.4995}},
  {id:85,name:"Tirisfal Glades",image:"maps/tirisfal.webp",mapId:0,w:1000,h:667,b:{left:3033.3333,right:-1485.4166,top:3837.4998,bottom:824.9999}},
  {id:130,name:"Silverpine Forest",image:"maps/silverpine.webp",mapId:0,w:1000,h:667,b:{left:3449.9998,right:-750,top:1666.6666,bottom:-1133.3333}},
  {id:139,name:"Eastern Plaguelands",image:"maps/easternplaguelands.webp",mapId:0,w:1000,h:667,b:{left:-2287.5,right:-6318.75,top:3704.1665,bottom:1016.6666}},
  {id:141,name:"Teldrassil",image:"maps/teldrassil.webp",mapId:1,w:1000,h:667,b:{left:3814.5833,right:-1277.0833,top:11831.25,bottom:8437.5}},
  {id:148,name:"Darkshore",image:"maps/darkshore.webp",mapId:1,w:1000,h:667,b:{left:2941.6665,right:-3608.3333,top:8333.333,bottom:3966.6665}},
  {id:215,name:"Mulgore",image:"maps/mulgore.webp",mapId:1,w:1000,h:667,b:{left:2047.9166,right:-3089.5833,top:-272.9167,bottom:-3697.9165}},
  {id:267,name:"Hillsbrad Foothills",image:"maps/hillsbrad.webp",mapId:0,w:1000,h:667,b:{left:1066.6666,right:-2133.3333,top:400,bottom:-1733.3333}},
  {id:331,name:"Ashenvale",image:"maps/ashenvale.webp",mapId:1,w:1000,h:667,b:{left:1699.9999,right:-4066.6665,top:4672.9165,bottom:829.1666}},
  {id:357,name:"Feralas",image:"maps/feralas.webp",mapId:1,w:1000,h:667,b:{left:5441.6665,right:-1508.3333,top:-2366.6665,bottom:-6999.9995}},
  {id:361,name:"Felwood",image:"maps/felwood.webp",mapId:1,w:1000,h:667,b:{left:1641.6666,right:-4108.333,top:7133.333,bottom:3299.9998}},
  {id:400,name:"Thousand Needles",image:"maps/ThousandNeedles.jpg",mapId:1,w:1022,h:668,b:{left:-433.3333,right:-4833.333,top:-3966.6665,bottom:-6899.9995}},
  {id:405,name:"Desolace",image:"maps/desolace.webp",mapId:1,w:1000,h:667,b:{left:4233.333,right:-262.5,top:452.0833,bottom:-2545.8333}},
  {id:406,name:"Stonetalon Mountains",image:"maps/stonetalon.webp",mapId:1,w:1000,h:667,b:{left:3245.8333,right:-1637.4999,top:2916.6665,bottom:-339.5833}},
  {id:440,name:"Tanaris",image:"maps/tanaris.webp",mapId:1,w:1000,h:667,b:{left:-218.75,right:-7118.7495,top:-5875,bottom:-10475}},
  {id:490,name:"Un'Goro Crater",image:"maps/un'goro.webp",mapId:1,w:1000,h:667,b:{left:533.3333,right:-3166.6665,top:-5966.6665,bottom:-8433.333}},
  {id:493,name:"Moonglade",image:"maps/moonglade.webp",mapId:1,w:1000,h:667,b:{left:-1381.25,right:-3689.5833,top:8491.666,bottom:6952.083}},
  {id:618,name:"Winterspring",image:"maps/winterspring.webp",mapId:1,w:1000,h:667,b:{left:-316.6667,right:-7416.6665,top:8533.333,bottom:3799.9998}},
  {id:1377,name:"Silithus",image:"maps/silithus.webp",mapId:1,w:1000,h:667,b:{left:2537.5,right:-945.834,top:-5958.334,bottom:-8281.25}}
];

const $ = (id) => document.getElementById(id);
const storeKey = "pantheon-authoring-kit-v1";
const state = loadState();
let activeTab = "route";
let points = [];

const fields = {
  author: $("authorName"),
  zone: $("zoneSelect"),
  drawMode: $("drawMode"),
  map: $("zoneMap"),
  overlay: $("mapOverlay"),
  stage: $("mapStage"),
  saveStatus: $("saveStatus")
};

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(storeKey)) || { author: "", drafts: [] };
  } catch {
    return { author: "", drafts: [] };
  }
}

function persist() {
  state.author = fields.author.value.trim();
  localStorage.setItem(storeKey, JSON.stringify(state));
  fields.saveStatus.textContent = "Saved locally";
}

function activeZone() {
  return ZONE_MAPS.find((zone) => zone.id === Number(fields.zone.value)) || ZONE_MAPS[0];
}

function mapToWorld(zone, x, y) {
  const nx = x / zone.w;
  const ny = y / zone.h;
  return {
    mapId: zone.mapId,
    x: round(zone.b.left + (zone.b.right - zone.b.left) * nx),
    y: round(zone.b.top + (zone.b.bottom - zone.b.top) * ny),
    z: 0,
    o: 0
  };
}

function round(value) {
  return Math.round(value * 100) / 100;
}

function text(id) {
  return $(id).value.trim();
}

function tags(value) {
  return value.split(",").map((tag) => tag.trim()).filter(Boolean);
}

function currentLocation(modeOverride) {
  const zone = activeZone();
  return {
    zoneId: zone.id,
    zoneName: zone.name,
    mapId: zone.mapId,
    mode: modeOverride || fields.drawMode.value,
    points: points.map((point) => ({
      image: { x: point.x, y: point.y },
      world: point.world
    }))
  };
}

function addDraft(type, title, payload) {
  if (!title) {
    fields.saveStatus.textContent = "Name required";
    return;
  }
  state.drafts.push({
    id: `${type}-${Date.now()}`,
    type,
    title,
    author: fields.author.value.trim(),
    createdAt: new Date().toISOString(),
    ...payload
  });
  points = [];
  persist();
  renderOverlay();
  renderDrafts();
}

function renderZoneSelect() {
  fields.zone.innerHTML = ZONE_MAPS
    .map((zone) => `<option value="${zone.id}">${escapeHtml(zone.name)}</option>`)
    .join("");
  fields.zone.value = String(ZONE_MAPS[0].id);
}

function renderMap() {
  const zone = activeZone();
  fields.map.src = zone.image;
  fields.map.alt = zone.name;
  fields.overlay.setAttribute("viewBox", `0 0 ${zone.w} ${zone.h}`);
  renderOverlay();
}

function renderOverlay() {
  const polyline = points.length > 1
    ? `<polyline points="${points.map((p) => `${p.x},${p.y}`).join(" ")}" fill="none" stroke="#d9aa35" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></polyline>`
    : "";
  const polygon = fields.drawMode.value === "polygon" && points.length > 2
    ? `<polygon points="${points.map((p) => `${p.x},${p.y}`).join(" ")}" fill="rgba(217,170,53,0.22)" stroke="#d9aa35" stroke-width="3"></polygon>`
    : "";
  const dots = points.map((p, index) => `
    <g>
      <circle cx="${p.x}" cy="${p.y}" r="7" fill="#d9aa35" stroke="#111611" stroke-width="3"></circle>
      <text x="${p.x + 10}" y="${p.y - 10}" fill="#f3eedf" stroke="#111611" stroke-width="4" paint-order="stroke" font-size="18">${index + 1}</text>
    </g>
  `).join("");
  fields.overlay.innerHTML = `${polygon}${polyline}${dots}`;
}

function onMapClick(event) {
  const zone = activeZone();
  const rect = fields.map.getBoundingClientRect();
  const x = round((event.clientX - rect.left) / rect.width * zone.w);
  const y = round((event.clientY - rect.top) / rect.height * zone.h);
  points.push({ x, y, world: mapToWorld(zone, x, y) });
  renderOverlay();
  fields.saveStatus.textContent = `${points.length} point${points.length === 1 ? "" : "s"} marked`;
}

function saveRoute() {
  addDraft("route", text("routeName"), {
    tags: tags(text("routeTags")),
    creatures: text("routeCreatures"),
    notes: text("routeNotes"),
    location: currentLocation("route")
  });
}

function saveClue() {
  addDraft("clue", text("clueTitle"), {
    tier: $("clueTier").value,
    clueType: $("clueType").value,
    clueText: text("clueText"),
    solution: text("clueSolution"),
    location: currentLocation()
  });
}

function saveEvent() {
  addDraft("event", text("eventName"), {
    trigger: text("eventTrigger"),
    mobs: text("eventMobs"),
    rewards: text("eventRewards"),
    notes: text("eventNotes"),
    location: currentLocation()
  });
}

function renderDrafts() {
  const list = $("draftList");
  if (!state.drafts.length) {
    list.innerHTML = `<p class="muted">No drafts yet.</p>`;
    return;
  }
  list.innerHTML = state.drafts.slice().reverse().map((draft) => `
    <article class="draft-card">
      <strong>${escapeHtml(draft.title)}</strong>
      <small>${escapeHtml(draft.type)} - ${escapeHtml(draft.location?.zoneName || "No zone")} - ${escapeHtml(draft.author || "Unknown")}</small>
      <button type="button" data-delete="${escapeHtml(draft.id)}">Delete</button>
    </article>
  `).join("");
  list.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      state.drafts = state.drafts.filter((draft) => draft.id !== button.dataset.delete);
      persist();
      renderDrafts();
    });
  });
}

function downloadAll() {
  const payload = {
    format: "pantheon-authoring-kit",
    version: 1,
    exportedAt: new Date().toISOString(),
    author: fields.author.value.trim(),
    drafts: state.drafts
  };
  const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], { type: "application/json" });
  const link = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = URL.createObjectURL(blob);
  link.download = `pantheon-authoring-${stamp}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll("[data-tab]").forEach((button) => button.classList.toggle("active", button.dataset.tab === tab));
  document.querySelectorAll("[data-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === tab));
  renderDrafts();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

renderZoneSelect();
fields.author.value = state.author || "";
renderMap();
renderDrafts();

fields.author.addEventListener("input", persist);
fields.zone.addEventListener("change", () => {
  points = [];
  renderMap();
});
fields.drawMode.addEventListener("change", renderOverlay);
fields.stage.addEventListener("click", onMapClick);
$("undoPoint").addEventListener("click", () => {
  points.pop();
  renderOverlay();
});
$("clearPoints").addEventListener("click", () => {
  points = [];
  renderOverlay();
});
$("saveRoute").addEventListener("click", saveRoute);
$("saveClue").addEventListener("click", saveClue);
$("saveEvent").addEventListener("click", saveEvent);
$("downloadAll").addEventListener("click", downloadAll);
$("clearAll").addEventListener("click", () => {
  if (!confirm("Clear every local draft?")) return;
  state.drafts = [];
  persist();
  renderDrafts();
});
document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

