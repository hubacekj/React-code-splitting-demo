import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import type { ComponentType } from "react";

// ─── Route import factories ────────────────────────────────────
// Stored so they can be called ahead of time for prefetching.
const pageImports: Record<string, () => Promise<{ default: ComponentType }>> = {
  "/": () => import("./pages/DashboardPage"),
  "/products": () => import("./pages/ProductsPage"),
  "/customers": () => import("./pages/CustomersPage"),
  "/analytics": () => import("./pages/AnalyticsPage"),
  "/settings": () => import("./pages/SettingsPage"),
};

// Tracks which routes have been prefetched so we skip the delay.
const preloaded = new Set<string>();

/** Call with a route path to eagerly fetch its chunk. */
export function prefetchRoute(path: string) {
  const factory = pageImports[path];
  if (factory && !preloaded.has(path)) {
    factory(); // triggers the bundler to fetch & cache the chunk
    preloaded.add(path);
  }
}

// ─── Artificial delay for demo ─────────────────────────────────
// Adds a minimum 1.5 s wait on the first load of each route so the
// loading spinner is clearly visible. Prefetched routes skip it.
// In production, remove the delay and use plain `lazy`.
const SIMULATED_DELAY_MS = 1500;

function lazyRoute(path: string, factory: () => Promise<{ default: ComponentType }>) {
  return async () => {
    if (preloaded.has(path)) {
      const m = await factory();
      return { Component: m.default };
    }
    const [m] = await Promise.all([
      factory(),
      new Promise((r) => setTimeout(r, SIMULATED_DELAY_MS)),
    ]);
    return { Component: m.default };
  };
}

// ─── Router ────────────────────────────────────────────────────
// Each route uses the `lazy` property — the chunk is fetched BEFORE
// the route renders.  During loading `useNavigation()` reports
// `state: "loading"` so the Layout can show a spinner.
const router = createBrowserRouter([
  {
    path: "/login",
    lazy: async () => {
      const [m] = await Promise.all([
        import("./pages/LoginPage"),
        new Promise((r) => setTimeout(r, SIMULATED_DELAY_MS)),
      ]);
      return { Component: m.default };
    },
  },
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, lazy: lazyRoute("/", pageImports["/"]) },
      { path: "products", lazy: lazyRoute("/products", pageImports["/products"]) },
      { path: "customers", lazy: lazyRoute("/customers", pageImports["/customers"]) },
      { path: "analytics", lazy: lazyRoute("/analytics", pageImports["/analytics"]) },
      { path: "settings", lazy: lazyRoute("/settings", pageImports["/settings"]) },
    ],
  },
  {
    path: "*",
    lazy: async () => {
      const m = await import("./pages/NotFoundPage");
      return { Component: m.default };
    },
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </AuthProvider>
  );
}
