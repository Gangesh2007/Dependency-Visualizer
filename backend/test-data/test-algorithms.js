// Run with: node test-data/test-algorithms.js
// Sanity-checks the algorithms against hand-built graphs BEFORE plugging
// in real npm data. This is the "don't wait for real data" step from the plan.

import { makeTestGraph } from "../src/graph.js";
import { detectCycles } from "../src/algorithms/cycleDetection.js";
import { topologicalSort } from "../src/algorithms/topoSort.js";
import { longestChain } from "../src/algorithms/longestChain.js";
import { calculateHealthScore } from "../src/algorithms/healthScore.js";

console.log("=== Test 1: simple 3-node cycle (a -> b -> c -> a) ===");
const cyclic = makeTestGraph([
  ["a", "b"],
  ["b", "c"],
  ["c", "a"],
]);
console.log("Cycles found:", detectCycles(cyclic.adjacency));
console.log("Expected: one cycle containing a, b, c");

console.log("\n=== Test 2: acyclic chain (app -> react -> scheduler) ===");
const acyclic = makeTestGraph([
  ["app", "react"],
  ["react", "scheduler"],
]);
console.log("Cycles found:", detectCycles(acyclic.adjacency));
console.log("Expected: [] (no cycles)");
console.log("Install order:", topologicalSort(acyclic.adjacency));
console.log("Expected: scheduler installed before react, before app");
console.log("Longest chain:", longestChain(acyclic.adjacency));
console.log("Expected: length 3, path [app, react, scheduler]");

console.log("\n=== Test 3: diamond dependency (app -> a, app -> b, a -> shared, b -> shared) ===");
const diamond = makeTestGraph([
  ["app", "a"],
  ["app", "b"],
  ["a", "shared"],
  ["b", "shared"],
]);
console.log("Cycles found:", detectCycles(diamond.adjacency));
console.log("Install order:", topologicalSort(diamond.adjacency));
console.log("Expected: shared first, then a and b (either order), then app");

console.log("\n=== Test 4: health score sanity check ===");
console.log(calculateHealthScore({ packageCount: 248, cycleCount: 1, maxDepth: 9 }));
console.log("Expected: 100 - 15 (1 cycle) - 12 (depth 9-5=4*3) = 73ish");
