const METRO_DATA = {
  lines: {
    airport: { name: "Mule Airport Line", color: "#22c55e", status: "Работает" },
    city: { name: "Mule City Line", color: "#f97316", status: "Работает" },
    central: { name: "Central Line", color: "#ec4899", status: "Работает" }
  },

  stations: [
    { id: "vcia_term", name: "Vice City Airport Terminal", district: "VCIA", line: "airport", x: 0, y: 0 },
    { id: "vcia_cent", name: "Vice City Airport Central", district: "VCIA", line: "airport", x: 0, y: 0 },
    { id: "vc_cent", name: "Vice City Central", district: "Downtown", line: "city", x: 0, y: 0 },
    { id: "downtown", name: "Downtown", district: "Downtown", line: "central", x: 0, y: 0 }
  ],

  // Перегоны: время в секундах (пока заглушки, подставишь свои реальные замеры)
  edges: [
    { from: "vcia_term", to: "vcia_cent", time: 25 },
    { from: "vcia_cent", to: "vc_cent", time: 40 },
    { from: "vc_cent", to: "downtown", time: 35 }
  ]
};