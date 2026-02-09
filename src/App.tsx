import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import LoadingFallback from "./components/LoadingFallback";
import { lazyWithDelay } from "./utils/lazyWithDelay";

// Code-split every route — each page becomes its own chunk.
// lazyWithDelay adds an artificial 1 s pause so the Suspense
// fallback spinner is clearly visible during navigation.
const LoginPage = lazyWithDelay(() => import("./pages/LoginPage"));
const DashboardPage = lazyWithDelay(() => import("./pages/DashboardPage"));
const ProductsPage = lazyWithDelay(() => import("./pages/ProductsPage"));
const CustomersPage = lazyWithDelay(() => import("./pages/CustomersPage"));
const AnalyticsPage = lazyWithDelay(() => import("./pages/AnalyticsPage"));
const SettingsPage = lazyWithDelay(() => import("./pages/SettingsPage"));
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
