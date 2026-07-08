import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

/**
 * Runs `npm ls --json --all` inside a target project directory and returns
 * the raw dependency tree npm reports.
 *
 * Requires node_modules to already exist in projectPath (i.e. `npm install`
 * has been run there). This is the "resolved, accurate" source of truth --
 * slower to set up than hitting the registry API, but zero ambiguity about
 * what actually gets installed.
 */
export async function getDependencyTreeFromNpmLs(projectPath) {
  try {
    const { stdout } = await execAsync("npm ls --json --all", {
      cwd: projectPath,
      maxBuffer: 1024 * 1024 * 50, // 50MB, real trees can be big
    });
    return JSON.parse(stdout);
  } catch (err) {
    // npm ls exits non-zero on peer dep issues etc. but still prints valid JSON to stdout
    if (err.stdout) {
      try {
        return JSON.parse(err.stdout);
      } catch {
        throw new Error("npm ls produced unparseable output: " + err.message);
      }
    }
    throw err;
  }
}

/**
 * Flattens npm ls's nested { name, dependencies: { name: {...} } } shape
 * into a flat list of { name, version, isDirect } and a list of edges
 * { from, to }. This is the shape graph.js expects.
 */
export function flattenTree(npmLsOutput) {
  const nodes = new Map(); // name -> { id, group }
  const edges = []; // { from, to }
  const rootName = npmLsOutput.name || "app";

  nodes.set(rootName, { id: rootName, group: "root" });

  function walk(depMap, parentName, isDirect) {
    if (!depMap) return;
    for (const [name, info] of Object.entries(depMap)) {
      if (!nodes.has(name)) {
        nodes.set(name, { id: name, group: isDirect ? "direct" : "transitive" });
      }
      edges.push({ from: parentName, to: name });

      // recurse into this package's own dependencies (now transitive)
      if (info.dependencies) {
        walk(info.dependencies, name, false);
      }
    }
  }

  walk(npmLsOutput.dependencies, rootName, true);

  return {
    nodes: Array.from(nodes.values()),
    edges,
  };
}
