import { lazy, type ComponentType } from "react";

/**
 * Wraps React.lazy with an artificial delay so the Suspense fallback
 * is visible for at least `ms` milliseconds on the initial chunk load.
 *
 * Once loaded, React.lazy caches the module — subsequent renders
 * of the same component resolve instantly (no repeated delay).
 *
 * In production you'd use plain `React.lazy` instead.
 */
export function lazyWithDelay<T extends ComponentType<unknown>>(
  factory: () => Promise<{ default: T }>,
  ms = 1500,
) {
  return lazy(() =>
    Promise.all([factory(), new Promise((r) => setTimeout(r, ms))]).then(
      ([module]) => module,
    ),
  );
}
