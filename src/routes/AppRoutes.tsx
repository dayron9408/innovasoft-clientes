// AppRoutes.tsx - con Code Splitting usando React.lazy
import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LoadingSpinner } from '../shared/components/LoadingSpinner'
import ProtectedRoute from './ProtectedRoute'

/**
 * Code Splitting with React.lazy
 * Pages are loaded on-demand, reducing initial bundle size
 * Each page is split into its own chunk
 */

// Public pages - lazy loaded
const Login = React.lazy(() => import('../features/auth/pages/Login'))
const Registro = React.lazy(() => import('../features/auth/pages/Registro'))
const Error404 = React.lazy(() => import('../shared/components/Error404'))

// Protected pages - lazy loaded
const Home = React.lazy(() => import('../features/auth/pages/Home'))
const ConsultaClientes = React.lazy(
  () => import('../features/clientes/pages/ConsultaClientes')
)
const MantenimientoCliente = React.lazy(
  () => import('../features/clientes/pages/MantenimientoCliente')
)

/**
 * Loading fallback component for lazy routes
 */
const PageLoadingFallback = () => (
  <LoadingSpinner fullHeight label="Cargando página..." />
)

function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route
        path="/login"
        element={
          <Suspense fallback={<PageLoadingFallback />}>
            <Login />
          </Suspense>
        }
      />
      <Route
        path="/registro"
        element={
          <Suspense fallback={<PageLoadingFallback />}>
            <Registro />
          </Suspense>
        }
      />

      {/* Rutas protegidas - usar ProtectedRoute */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/clientes"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <ConsultaClientes />
            </Suspense>
          }
        />
        <Route
          path="/clientes/nuevo"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <MantenimientoCliente />
            </Suspense>
          }
        />
        <Route
          path="/clientes/editar/:id"
          element={
            <Suspense fallback={<PageLoadingFallback />}>
              <MantenimientoCliente />
            </Suspense>
          }
        />
      </Route>

      {/* Rutas de error */}
      <Route
        path="*"
        element={
          <Suspense fallback={<PageLoadingFallback />}>
            <Error404 />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default AppRoutes
