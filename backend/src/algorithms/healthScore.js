/**
 * v1 health score: don't overthink this, per the plan.
 * Start at 100, subtract penalties, floor at 0.
 * Tune the weights once you see real numbers from a few test projects.
 */
export function calculateHealthScore({ packageCount, cycleCount, maxDepth }) {
  let score = 100;

  score -= cycleCount * 15;        // cycles are the biggest red flag
  score -= Math.max(0, maxDepth - 5) * 3; // penalize depth beyond 5 levels
  score -= Math.max(0, packageCount - 200) * 0.02; // sheer bloat, small penalty

  return Math.max(0, Math.round(score));
}
