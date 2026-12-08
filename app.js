const fromSelect = document.getElementById("from-select");
const toSelect = document.getElementById("to-select");
const swapBtn = document.getElementById("swap-btn");
const buildBtn = document.getElementById("build-btn");
const resultPanel = document.getElementById("result-panel");
const linesList = document.getElementById("lines-list");

// 1. Заполняем выпадающие списки станций и статус линий
function init() {
  METRO_DATA.stations.forEach((st) => {
    fromSelect.add(new Option(`${st.name} (${st.district})`, st.id));
    toSelect.add(new Option(`${st.name} (${st.district})`, st.id));
  });
  if (METRO_DATA.stations.length > 1) {
    toSelect.selectedIndex = 1;
  }

  Object.values(METRO_DATA.lines).forEach((line) => {
    const div = document.createElement("div");
    div.className = "line-item";
    div.innerHTML = `
      <span style="display:flex;align-items:center;gap:8px;">
        <span class="dot" style="background:${line.color}"></span>
        ${line.name}
      </span>
      <span style="color:#4ade80;font-size:12px;">${line.status}</span>
    `;
    linesList.appendChild(div);
  });
}

// 2. Поиск кратчайшего маршрута (Дейкстра по двунаправленному графу)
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

// 3. Отрисовка маршрута
buildBtn.addEventListener("click", () => {
  const from = fromSelect.value;
  const to = toSelect.value;

  if (from === to) {
    resultPanel.classList.remove("hidden");
    resultPanel.innerHTML = `<p>Вы уже на этой станции!</p>`;
    return;
  }

  const res = findShortestPath(from, to);
  resultPanel.classList.remove("hidden");

  if (!res) {
    resultPanel.innerHTML = `<p>Маршрут между станциями пока не задан.</p>`;
    return;
  }

  const stepsHtml = res.path
    .map((id) => {
      const st = METRO_DATA.stations.find((s) => s.id === id);
      const color = METRO_DATA.lines[st.line]?.color || "#fff";
      return `<div class="step"><span class="dot" style="background:${color}"></span>${st.name}</div>`;
    })
    .join("");

  resultPanel.innerHTML = `
    <div style="font-weight:700;color:#38bdf8;">Время в пути: ~${res.totalTime} сек.</div>
    ${stepsHtml}
  `;
});

swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  
});

// 4. Сплеш-экран на 0.75 секунды
function hideSplash() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;

  setTimeout(() => {
    splash.classList.add("is-hidden");
  }, 15000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hideSplash);
} else {
  hideSplash();
}
init();