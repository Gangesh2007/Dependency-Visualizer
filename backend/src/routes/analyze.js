import express from "express";
import { getDependencyTreeFromNpmLs, flattenTree } from "../parser.js";
import { buildAdjacencyList } from "../graph.js";
import { detectCycles } from "../algorithms/cycleDetection.js";
import { topologicalSort } from "../algorithms/topoSort.js";
import { longestChain } from "../algorithms/longestChain.js";
import { calculateHealthScore } from "../algorithms/healthScore.js";

const router = express.Router();

/**
 * Expects: { projectPath: "/absolute/path/to/project" }
 * (that project must already have node_modules installed, since we
 * shell out to `npm ls`).
 *
 * Returns the shape from API_CONTRACT.md:
 * { nodes, edges, cycles, installOrder, longestChain, stats }
 */
router.post("/", async (req, res) => {
  const { projectPath } = req.body;

  if (!projectPath) {
    return res.status(400).json({ error: "projectPath is required" });
  }

  try {
    const rawTree = await getDependencyTreeFromNpmLs(projectPath);
    const { nodes, edges } = flattenTree(rawTree);
    const adjacency = buildAdjacencyList(nodes, edges);

    const cycles = detectCycles(adjacency);
    const installOrder = topologicalSort(adjacency);
    const chain = longestChain(adjacency);

    const healthScore = calculateHealthScore({
      packageCount: nodes.length,
      cycleCount: cycles.length,
      maxDepth: chain.length,
    });

    res.json({
      nodes,
      edges,
      cycles,
      installOrder,
      longestChain: { length: chain.length, path: chain.path },
      stats: {
        packageCount: nodes.length,
        cycleCount: cycles.length,
        healthScore,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to analyze project", details: err.message });
  }
});

export default router;
