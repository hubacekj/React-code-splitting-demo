import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import LoadingFallback from "./components/LoadingFallback";
import { lazyWithDelay } from "./utils/lazyWithDelay";

// ─── Route import factories ────────────────────────────────────
// Stored as named functions so they can be called again for prefetching.
const pageImports = {
  "/": () => import("./pages/DashboardPage"),
  "/products": () => import("./pages/ProductsPage"),
  "/customers": () => import("./pages/CustomersPage"),
  "/analytics": () => import("./pages/AnalyticsPage"),
  "/settings": () => import("./pages/SettingsPage"),
} as const;

/** Call this with a route path to eagerly load its chunk. */
export function prefetchRoute(path: string) {
  const factory = pageImports[path as keyof typeof pageImports];
  factory?.();
}

// ─── Lazy components (with artificial delay for demo) ──────────
// Each page is code-split into its own chunk. The 1.5 s simulated delay
// makes the Suspense spinner visible on the first load of each route.
const LoginPage = lazyWithDelay(() => import("./pages/LoginPage"));
const DashboardPage = lazyWithDelay(pageImports["/"]);
const ProductsPage = lazyWithDelay(pageImports["/products"]);
const CustomersPage = lazyWithDelay(pageImports["/customers"]);
const AnalyticsPage = lazyWithDelay(pageImports["/analytics"]);
const SettingsPage = lazyWithDelay(pageImports["/settings"]);
const NotFoundPage = lazyWithDelay(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              {/* Public route */}
              <Route path="/login" element={<LoginPage />} />

              {/* Protected routes with shared layout */}
              <Route
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="customers" element={<CustomersPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
}
