const homeView = document.getElementById("home-view");
const routeView = document.getElementById("route-view");
const backHomeBtn = document.getElementById("back-home-btn");
const fakeToast = document.getElementById("fake-toast");

const fromSelect = document.getElementById("from-select");
const toSelect = document.getElementById("to-select");
const swapBtn = document.getElementById("swap-btn");
const buildBtn = document.getElementById("build-btn");
const resultPanel = document.getElementById("result-panel");

const FAKE_MESSAGES = {
  vcia: "TARIFF 401-A: Vice City Airport Village operates on a single-track spur (240s turnaround loop). Electronic waivers are currently suspended.",
  amloco: "AMLOCO NOTICE: Westbound departures from Vice City Central bypass Ambrosia via Waning Sands. Eastbound return runs Grayson → Ambrosia → V. C. Central.",
  loop: "OPERATIONAL RULE 12: Central Line runs strictly clockwise (Airport Central → Civic Center → Manatees Stadium). Courthouse–Civic Center segment is one-way.",
  hubs: "HUB DIRECTORY: Physical concourse transfers are authorized only at V. C. Metro Station (Salton) and Vice Civic Center (Downtown).",
  unmapped: "SURVEY STATUS: 9 Amloco Railway stations (Ambrosia through SND Data Center) are verified operational but excluded from the municipal map."
};

function init() {
  if (!window.METRO_DATA || !fromSelect || !toSelect) return;

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  METRO_DATA.stations.forEach((st) => {
    const loc = st.region === "Vice City" ? st.district : st.region;
    const tag = st.onMap ? "" : " [Regional]";
    fromSelect.add(new Option(`${st.name} (${loc})${tag}`, st.id));
    toSelect.add(new Option(`${st.name} (${loc})${tag}`, st.id));
  });

  if (METRO_DATA.stations.length > 1) {
    toSelect.selectedIndex = 1;
  }
}

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (homeView && routeView) {
      homeView.classList.add("hidden");
      routeView.classList.remove("hidden");
    }
  });
});

document.querySelectorAll("[data-fake]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!fakeToast) return;
    const key = btn.getAttribute("data-fake");
    fakeToast.textContent = FAKE_MESSAGES[key] || "Bulletin unavailable.";
    fakeToast.classList.remove("hidden");
  });
});

if (backHomeBtn && homeView && routeView) {
  backHomeBtn.addEventListener("click", () => {
    routeView.classList.add("hidden");
    homeView.classList.remove("hidden");
  });
}

function findShortestPath(startId, endId) {
  const graph = {};
  METRO_DATA.stations.forEach((s) => (graph[s.id] = []));

  METRO_DATA.edges.forEach((e) => {
    graph[e.from].push(e);
  });

  const times = {};
  const prevEdge = {};
  const unvisited = new Set(METRO_DATA.stations.map((s) => s.id));

  METRO_DATA.stations.forEach((s) => (times[s.id] = Infinity));
  times[startId] = 0;

  while (unvisited.size > 0) {
    let current = null;
    unvisited.forEach((id) => {
      if (current === null || times[id] < times[current]) current = id;
    });

    if (current === endId || times[current] === Infinity) break;
    unvisited.delete(current);

    graph[current].forEach((edge) => {
      const alt = times[current] + edge.time;
      if (alt < times[edge.to]) {
        times[edge.to] = alt;
        prevEdge[edge.to] = edge;
      }
    });
  }

  if (times[endId] === Infinity) return null;

  const steps = [];
  let curr = endId;
  while (curr !== startId && prevEdge[curr]) {
    steps.unshift(prevEdge[curr]);
    curr = prevEdge[curr].from;
  }

  const totalGameMin = steps.reduce((sum, e) => sum + (e.gameMin || 0), 0);
  return { steps, totalTime: times[endId], totalGameMin };
}

if (buildBtn && fromSelect && toSelect && resultPanel) {
  buildBtn.addEventListener("click", () => {
    const from = fromSelect.value;
    const to = toSelect.value;

    resultPanel.classList.remove("hidden");

    if (from === to) {
      resultPanel.innerHTML = `<p>Origin and destination are identical.</p>`;
      return;
    }

    const res = findShortestPath(from, to);

    if (!res) {
      resultPanel.innerHTML = `<p>No valid directed path between selected stations.</p>`;
      return;
    }

    const startStation = METRO_DATA.stations.find((s) => s.id === from);
    const firstColor = METRO_DATA.lines?.[res.steps[0].line]?.color || "#38bdf8";

    let html = `
      <div style="font-weight:700;color:#38bdf8;">
        Total: ${res.totalTime}s real (~${res.totalGameMin} in-game min)
      </div>
      <div class="step">
        <span class="dot" style="background:${firstColor}"></span>
        <strong>${startStation.name}</strong>
      </div>
    `;

    res.steps.forEach((edge) => {
      const toStation = METRO_DATA.stations.find((s) => s.id === edge.to);
      const color = METRO_DATA.lines?.[edge.line]?.color || "#38bdf8";
      const noteHtml = edge.note ? ` • ${edge.note}` : "";

      html += `
        <div style="padding-left:18px;font-size:12px;color:#9ca3af;">
          ↓ ${edge.line} (${edge.time}s / ${edge.gameMin}m)${noteHtml}
        </div>
        <div class="step">
          <span class="dot" style="background:${color}"></span>
          <span>${toStation.name}</span>
        </div>
      `;
    });

    resultPanel.innerHTML = html;
  });
}

if (swapBtn && fromSelect && toSelect) {
  swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
  });
}

function hideSplash() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;

  setTimeout(() => {
    splash.classList.add("is-hidden");
  }, 1500);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hideSplash);
} else {
  hideSplash();
}
function switchTab(tabName) {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== `tab-${tabName}`);
  });

  document.querySelectorAll(".kp-nav-link").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === tabName);
  });
}

document.querySelectorAll("[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll("[data-goto]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.goto));
});

init();