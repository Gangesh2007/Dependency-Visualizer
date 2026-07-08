/**
 * DP on a DAG: find the longest dependency chain (the deepest path
 * through the graph), which is a proxy for "how fragile is this tree."
 *
 * memo[node] = { length, path } = the longest chain STARTING at node,
 * going down through its dependencies. Classic "longest path in a DAG"
 * via memoized DFS -- each node computed once, O(V + E) total.
 *
 * Only valid on an acyclic graph -- a cycle would recurse forever, so
 * this should only run after detectCycles confirms none exist.
 */
export function longestChain(adjacency) {
  const memo = new Map();

  function dfs(node) {
    if (memo.has(node)) return memo.get(node);

    const neighbors = adjacency[node] || [];
    if (neighbors.length === 0) {
      const result = { length: 1, path: [node] };
      memo.set(node, result);
      return result;
    }

    let best = { length: 0, path: [] };
    for (const neighbor of neighbors) {
      const candidate = dfs(neighbor);
      if (candidate.length > best.length) {
        best = candidate;
      }
    }

    const result = { length: best.length + 1, path: [node, ...best.path] };
    memo.set(node, result);
    return result;
  }

  let overallBest = { length: 0, path: [] };
  for (const node of Object.keys(adjacency)) {
    const result = dfs(node);
    if (result.length > overallBest.length) {
      overallBest = result;
    }
  }

  return overallBest; // { length, path }
}
