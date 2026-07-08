# Backend — Dependency Visualizer

## Setup
```bash
cd backend
npm install
npm run dev   # nodemon, restarts on changes
```

## Verify the algorithms first (before touching real data)
```bash
node test-data/test-algorithms.js
```
This runs cycle detection / topo sort / longest chain / health score against
small hand-built graphs (a 3-cycle, a clean chain, a diamond dependency) so
you know the logic is right before real npm data adds noise.

## Try it against a real project
1. Spin up a throwaway React app to get a meaty, real dependency tree:
   ```bash
   npx create-react-app test-project
   ```
2. Start the server (`npm run dev`), then:
   ```bash
   curl -X POST http://localhost:4000/analyze \
     -H "Content-Type: application/json" \
     -d '{"projectPath": "/absolute/path/to/test-project"}'
   ```

## File map
- `server.js` — Express app entry
- `src/parser.js` — shells out to `npm ls --json`, flattens the tree
- `src/graph.js` — builds the adjacency list; also has `makeTestGraph` for quick hand-built test graphs
- `src/algorithms/` — cycleDetection, topoSort, longestChain, healthScore (each independently testable)
- `src/routes/analyze.js` — wires it all together into `POST /analyze`
- `test-data/test-algorithms.js` — sanity tests against small hand-built graphs

## Known simplification for v1
`npm ls --all` on a real project will show every occurrence of a shared
dependency across different parents, so the same package may appear as a
neighbor from multiple parents — that's expected and is exactly what
produces "diamond" shapes and shared high-impact packages. If a package's
own sub-tree gets deduped by npm (already expanded once elsewhere), its
`dependencies` key may already be resolved elsewhere in output — that's a
known corner case, not a priority for v1. Note it and move on if you hit it.
