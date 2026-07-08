export const mockDependencyData = {
  "nodes": [
    { "id": "app", "group": "root" },
    { "id": "react", "group": "direct" },
    { "id": "scheduler", "group": "transitive" }
  ],
  "edges": [
    { "from": "app", "to": "react" },
    { "from": "react", "to": "scheduler" }
  ],
  "cycles": [
    ["express", "body-parser", "qs", "express"]
  ],
  "installOrder": [
    "scheduler",
    "react",
    "app"
  ],
  "longestChain": {
    "length": 9,
    "path": [
      "app",
      "react",
      "scheduler"
    ]
  },
  "stats": {
    "packageCount": 248,
    "cycleCount": 1,
    "healthScore": 78
  }
};
