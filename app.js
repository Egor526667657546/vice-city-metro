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
  pass: "Request #VC-9914 received. Your digital Mule pass will be ready in 3–5 eternities.",
  queue: "You are #4029 in line. Ahead of you: 4,028 citizens and one exhausted operator.",
  fine: "No violations found. Balance for unauthorized air intake: $0.00 (for now).",
  cert: "Certificate issued mentally. Department stamp applied in spirit.",
  complaint: "Draft complaint logged and automatically forwarded to the nearest tunnel breeze."
};

function init() {
  if (!window.METRO_DATA) return;

  METRO_DATA.stations.forEach((st) => {
    fromSelect.add(new Option(`${st.name} (${st.district})`, st.id));
    toSelect.add(new Option(`${st.name} (${st.district})`, st.id));
  });

  if (METRO_DATA.stations.length > 1) {
    toSelect.selectedIndex = 1;
  }
}

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-open");
    homeView.classList.add("hidden");
    routeView.classList.remove("hidden");
    if (targetId !== "route-view") {
      document.getElementById(targetId)?.classList.remove("hidden");
    }
  });
});

document.querySelectorAll("[data-fake]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-fake");
    fakeToast.textContent = FAKE_MESSAGES[key] || "Service temporarily unavailable due to bureaucratic reasons.";
    fakeToast.classList.remove("hidden");
  });
});

backHomeBtn.addEventListener("click", () => {
  routeView.classList.add("hidden");
  homeView.classList.remove("hidden");
});

function findShortestPath(startId, endId) {
  const graph = {};
  METRO_DATA.stations.forEach((s) => (graph[s.id] = []));

  METRO_DATA.edges.forEach((e) => {
    graph[e.from].push({ node: e.to, time: e.time });
    graph[e.to].push({ node: e.from, time: e.time });
  });

  const times = {};
  const prev = {};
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

    graph[current].forEach((neighbor) => {
      const alt = times[current] + neighbor.time;
      if (alt < times[neighbor.node]) {
        times[neighbor.node] = alt;
        prev[neighbor.node] = current;
      }
    });
  }

  const path = [];
  let curr = endId;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return path[0] === startId ? { path, totalTime: times[endId] } : null;
}

buildBtn.addEventListener("click", () => {
  const from = fromSelect.value;
  const to = toSelect.value;

  if (from === to) {
    resultPanel.classList.remove("hidden");
    resultPanel.innerHTML = `<p>You are already at this station.</p>`;
    return;
  }

  const res = findShortestPath(from, to);
  resultPanel.classList.remove("hidden");

  if (!res) {
    resultPanel.innerHTML = `<p>No route defined between these stations yet.</p>`;
    return;
  }

  const stepsHtml = res.path
    .map((id) => {
      const st = METRO_DATA.stations.find((s) => s.id === id);
      const color = METRO_DATA.lines?.[st.line]?.color || "#38bdf8";
      return `<div class="step"><span class="dot" style="background:${color}"></span>${st.name}</div>`;
    })
    .join("");

  resultPanel.innerHTML = `
    <div style="font-weight:700;color:#38bdf8;">Estimated travel time: ~${res.totalTime}s</div>
    ${stepsHtml}
  `;
});

swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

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

init();