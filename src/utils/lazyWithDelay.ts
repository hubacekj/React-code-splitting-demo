import { lazy, type ComponentType } from "react";

/**
 * Wraps React.lazy with an artificial delay so the Suspense fallback
 * is always visible for at least `ms` milliseconds.
 *
 * In production you'd remove this — it exists purely to demonstrate
 * the loading state during code-split chunk fetches.
 */
export function lazyWithDelay<T extends ComponentType<unknown>>(
  factory: () => Promise<{ default: T }>,
  ms = 1000,
) {
  return lazy(() =>
    Promise.all([factory(), new Promise((r) => setTimeout(r, ms))]).then(
      ([module]) => module,
    ),
  );
}
