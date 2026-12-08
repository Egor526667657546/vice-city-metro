window.METRO_DATA = {
  lines: {
    "Mule Airport Line": { color: "#38bdf8", type: "Metro" },
    "Central Line": { color: "#f59e0b", type: "Metro Loop" },
    "Mule City Line": { color: "#10b981", type: "Metro" },
    "Amloco Railway": { color: "#ef4444", type: "Regional Rail" },
    "Transfer": { color: "#94a3b8", type: "Station Walkway" }
  },
  stations: [
    { id: "vcia_term", name: "Vice City Airport Terminal", hub: null, region: "VCIA", district: "Airport", lines: ["Mule Airport Line"], onMap: true },
    { id: "vcia_cent", name: "Vice City Airport Central", hub: "V. C. Metro Station", region: "Vice City", district: "Salton", lines: ["Mule Airport Line", "Central Line"], onMap: true },
    { id: "vcia_vill", name: "Vice City Airport Village", hub: null, region: "Vice City", district: "Salton", lines: ["Mule Airport Line"], onMap: true },
    { id: "manatees", name: "Manatees Stadium", hub: null, region: "Vice City", district: "Rockridge", lines: ["Central Line"], onMap: true },
    { id: "crosstown", name: "Crosstown", hub: null, region: "Vice City", district: "Crosstown", lines: ["Mule City Line"], onMap: true },
    { id: "arts_center", name: "Vice City Arts Center", hub: null, region: "Vice City", district: "Crosstown", lines: ["Mule City Line"], onMap: true },
    { id: "courthouse", name: "Courthouse", hub: null, region: "Vice City", district: "Downtown", lines: ["Mule City Line"], onMap: true },
    { id: "downtown_n", name: "Downtown North", hub: null, region: "Vice City", district: "Downtown", lines: ["Mule City Line"], onMap: true },
    { id: "shoreline", name: "Shoreline Park", hub: null, region: "Vice City", district: "Downtown", lines: ["Mule City Line"], onMap: true },
    { id: "civic_center", name: "Vice Civic Center", hub: "Vice Civic Center", region: "Vice City", district: "Downtown", lines: ["Mule City Line", "Central Line"], onMap: true },
    { id: "downtown", name: "Downtown", hub: null, region: "Vice City", district: "Downtown", lines: ["Mule City Line"], onMap: true },
    { id: "tequesta_n", name: "Tequesta North", hub: null, region: "Vice City", district: "Tequesta", lines: ["Mule City Line"], onMap: true },
    { id: "tequesta", name: "Tequesta", hub: null, region: "Vice City", district: "Tequesta", lines: ["Mule City Line"], onMap: true },
    { id: "peacock_bay", name: "Peacock Bay", hub: null, region: "Vice City", district: "Peacock Bay", lines: ["Mule City Line"], onMap: true },
    { id: "vc_central", name: "Vice City Central", hub: "V. C. Metro Station", region: "Vice City", district: "Salton", lines: ["Amloco Railway"], onMap: false },
    { id: "ambrosia", name: "Ambrosia", hub: null, region: "Ambrosia", district: "Ambrosia", lines: ["Amloco Railway"], onMap: false },
    { id: "port_gelhorn", name: "Port Gelhorn", hub: null, region: "Port Gelhorn", district: "Port Gelhorn", lines: ["Amloco Railway"], onMap: false },
    { id: "grayson", name: "Grayson", hub: null, region: "Grayson", district: "Grayson", lines: ["Amloco Railway"], onMap: false },
    { id: "waning_sands", name: "Waning Sands", hub: null, region: "Waning Sands", district: "Waning Sands", lines: ["Amloco Railway"], onMap: false },
    { id: "millport", name: "Millport", hub: null, region: "Millport", district: "Millport", lines: ["Amloco Railway"], onMap: false },
    { id: "draper_island", name: "Draper Island", hub: null, region: "Draper Island", district: "Draper Island", lines: ["Amloco Railway"], onMap: false },
    { id: "capri", name: "Capri", hub: null, region: "Capri", district: "Capri", lines: ["Amloco Railway"], onMap: false },
    { id: "snd_data", name: "SND Data Center", hub: null, region: "N. Mariana Country", district: "Breakwater Quarry", lines: ["Amloco Railway"], onMap: false }
  ],
  edges: [
    // Mule Airport Line
    { from: "vcia_term", to: "vcia_cent", line: "Mule Airport Line", time: 165, gameMin: 28, note: "3-platform hub arrival" },
    { from: "vcia_cent", to: "vcia_vill", line: "Mule Airport Line", time: 160, gameMin: 27, note: "Single-track terminus" },
    { from: "vcia_vill", to: "vcia_cent", line: "Mule Airport Line", time: 240, gameMin: 40, note: "Includes turnaround loop" },
    { from: "vcia_cent", to: "vcia_term", line: "Mule Airport Line", time: 162, gameMin: 27, note: "" },

    // Central Line (one-way loop)
    { from: "vcia_cent", to: "civic_center", line: "Central Line", time: 168, gameMin: 28, note: "" },
    { from: "civic_center", to: "manatees", line: "Central Line", time: 180, gameMin: 30, note: "" },
    { from: "manatees", to: "vcia_cent", line: "Central Line", time: 160, gameMin: 27, note: "Completes full loop" },

    // Mule City Line (directed segments & loops)
    { from: "peacock_bay", to: "tequesta", line: "Mule City Line", time: 90, gameMin: 15, note: "" },
    { from: "tequesta", to: "tequesta_n", line: "Mule City Line", time: 70, gameMin: 12, note: "" },
    { from: "tequesta_n", to: "downtown", line: "Mule City Line", time: 75, gameMin: 13, note: "" },
    { from: "downtown", to: "civic_center", line: "Mule City Line", time: 85, gameMin: 14, note: "" },
    { from: "civic_center", to: "downtown_n", line: "Mule City Line", time: 83, gameMin: 14, note: "" },
    { from: "downtown_n", to: "shoreline", line: "Mule City Line", time: 92, gameMin: 15, note: "" },
    { from: "shoreline", to: "downtown_n", line: "Mule City Line", time: 57, gameMin: 10, note: "Shoreline loop" },
    { from: "downtown_n", to: "arts_center", line: "Mule City Line", time: 118, gameMin: 20, note: "Bypasses Courthouse" },
    { from: "arts_center", to: "crosstown", line: "Mule City Line", time: 95, gameMin: 16, note: "Non-stop turnaround loop" },
    { from: "crosstown", to: "arts_center", line: "Mule City Line", time: 51, gameMin: 9, note: "" },
    { from: "arts_center", to: "courthouse", line: "Mule City Line", time: 73, gameMin: 12, note: "One-way segment" },
    { from: "courthouse", to: "civic_center", line: "Mule City Line", time: 120, gameMin: 20, note: "" },
    { from: "civic_center", to: "downtown", line: "Mule City Line", time: 85, gameMin: 14, note: "" },
    { from: "downtown", to: "tequesta_n", line: "Mule City Line", time: 75, gameMin: 13, note: "" },
    { from: "tequesta_n", to: "tequesta", line: "Mule City Line", time: 70, gameMin: 12, note: "" },
    { from: "tequesta", to: "peacock_bay", line: "Mule City Line", time: 90, gameMin: 15, note: "" },

    // Amloco Railway
    { from: "vc_central", to: "waning_sands", line: "Amloco Railway", time: 480, gameMin: 80, note: "Westbound bypasses Ambrosia" },
    { from: "waning_sands", to: "millport", line: "Amloco Railway", time: 210, gameMin: 35, note: "" },
    { from: "millport", to: "grayson", line: "Amloco Railway", time: 800, gameMin: 133, note: "" },
    { from: "grayson", to: "draper_island", line: "Amloco Railway", time: 340, gameMin: 57, note: "" },
    { from: "draper_island", to: "port_gelhorn", line: "Amloco Railway", time: 130, gameMin: 22, note: "" },
    { from: "port_gelhorn", to: "capri", line: "Amloco Railway", time: 310, gameMin: 52, note: "" },
    { from: "capri", to: "snd_data", line: "Amloco Railway", time: 240, gameMin: 40, note: "" },
    { from: "snd_data", to: "vc_central", line: "Amloco Railway", time: 310, gameMin: 52, note: "" },
    { from: "grayson", to: "ambrosia", line: "Amloco Railway", time: 865, gameMin: 144, note: "Eastbound return service" },
    { from: "ambrosia", to: "vc_central", line: "Amloco Railway", time: 390, gameMin: 65, note: "" },

    // Hub Pedestrian Transfer (V. C. Metro Station)
    { from: "vcia_cent", to: "vc_central", line: "Transfer", time: 45, gameMin: 8, note: "V. C. Metro Station concourse transfer" },
    { from: "vc_central", to: "vcia_cent", line: "Transfer", time: 45, gameMin: 8, note: "V. C. Metro Station concourse transfer" }
  ]
};