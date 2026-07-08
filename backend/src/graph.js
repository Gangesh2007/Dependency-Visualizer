/**
 * Builds an adjacency list from a flat { nodes, edges } shape.
 * adjacency[name] = [list of names it directly depends on]
 */
export function buildAdjacencyList(nodes, edges) {
  const adjacency = {};

  for (const node of nodes) {
    adjacency[node.id] = [];
  }

  for (const edge of edges) {
    if (!adjacency[edge.from]) adjacency[edge.from] = [];
    adjacency[edge.from].push(edge.to);
  }

  return adjacency;
}

/**
 * Quick way to build a graph by hand for testing algorithms
 * before wiring up the real parser. Example:
 *   makeTestGraph([["a","b"], ["b","c"], ["c","a"]])
 * builds a 3-node cycle a -> b -> c -> a.
 */
export function makeTestGraph(edgePairs) {
  const nodeSet = new Set();
  const edges = edgePairs.map(([from, to]) => {
    nodeSet.add(from);
    nodeSet.add(to);
    return { from, to };
  });
  const nodes = Array.from(nodeSet).map((id) => ({ id, group: "test" }));
  return { nodes, edges, adjacency: buildAdjacencyList(nodes, edges) };
}
