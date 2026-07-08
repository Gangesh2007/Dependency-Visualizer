/**
 * Kahn's algorithm: produces a valid install order.
 *
 * Convention: adjacency[X] = [Y, Z] means "X depends on Y and Z"
 * (this matches parser.js / graph.js edges: { from: X, to: Y }).
 *
 * For a valid INSTALL order, a package can only be installed once all of
 * its own dependencies are already installed. So we track each node's
 * "remaining dependency count" (its out-degree in this adjacency list) --
 * a node is installable once that hits 0 -- then, once installed, we
 * decrement the remaining-dependency count of every package that depends
 * on it (its "parents", found via a reverse-edge lookup).
 *
 * IMPORTANT: only call this on a graph that's already confirmed acyclic
 * (run detectCycles first). A cyclic graph has no valid topo order --
 * this function will return a partial result shorter than the node count,
 * which is itself a useful signal of a problem.
 *
 * Returns: array of node ids in valid install order (dependencies first).
 */
export function topologicalSort(adjacency) {
  const remainingDeps = {};
  const parents = {}; // node -> [packages that depend on it]

  for (const node of Object.keys(adjacency)) {
    remainingDeps[node] = adjacency[node].length;
    if (!parents[node]) parents[node] = [];
  }

  for (const node of Object.keys(adjacency)) {
    for (const dep of adjacency[node]) {
      if (!parents[dep]) parents[dep] = [];
      parents[dep].push(node);
    }
  }

  // start with leaves: packages with zero unresolved dependencies
  const queue = Object.keys(remainingDeps).filter((n) => remainingDeps[n] === 0);
  const order = [];

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const parent of parents[node] || []) {
      remainingDeps[parent] -= 1;
      if (remainingDeps[parent] === 0) {
        queue.push(parent);
      }
    }
  }

  return order; // if order.length < total node count, there's a cycle somewhere
}
