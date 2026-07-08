/**
 * Detects cycles in a directed graph using DFS with a recursion stack.
 *
 * Standard 3-color approach:
 *   WHITE (unvisited) -> GRAY (on current DFS path) -> BLACK (fully done)
 * A back-edge to a GRAY node means we've found a cycle.
 *
 * Returns: array of cycles, each cycle is an array of node ids in order,
 * e.g. [["express", "body-parser", "qs"]]
 */
export function detectCycles(adjacency) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  const cycles = [];

  for (const node of Object.keys(adjacency)) {
    color[node] = WHITE;
  }

  function dfs(node, path) {
    color[node] = GRAY;
    path.push(node);

    for (const neighbor of adjacency[node] || []) {
      if (color[neighbor] === GRAY) {
        // found a back-edge -- extract the cycle portion of the path
        const cycleStart = path.indexOf(neighbor);
        cycles.push(path.slice(cycleStart));
      } else if (color[neighbor] === WHITE) {
        dfs(neighbor, path);
      }
      // BLACK neighbor: already fully explored, safe, skip
    }

    path.pop();
    color[node] = BLACK;
  }

  for (const node of Object.keys(adjacency)) {
    if (color[node] === WHITE) {
      dfs(node, []);
    }
  }

  return cycles;
}
