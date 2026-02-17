import { Suspense, lazy, useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import Loader from "@/component/loader/Loader"
import ProtectedRoute from "@/routes/ProtectedRoute"

const Login = lazy(() => import("@/pages").then(m => ({ default: m.Login })))
const Dashboard = lazy(() => import("@/pages").then(m => ({ default: m.Dashboard })))
const Products = lazy(() => import("@/pages").then(m => ({ default: m.Products })))
const Categories = lazy(() => import("@/pages").then(m => ({ default: m.Categories })))
const Orders = lazy(() => import("@/pages").then(m => ({ default: m.Orders })))
const Register = lazy(() => import("@/pages").then(m => ({ default: m.Register })))
const ForgotPassword = lazy(() => import("@/pages").then(m => ({ default: m.ForgotPassword })))
const ResetPassword = lazy(() => import("@/pages").then(m => ({ default: m.ResetPassword })))

const AppRoutes = () => {
  const location = useLocation()
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    // Ensure loader is visible briefly on first load + route changes
    setShowLoader(true)
    const t = window.setTimeout(() => setShowLoader(false), 800)
    return () => window.clearTimeout(t)
  }, [location.pathname])

  return (
    <>
      {showLoader && <Loader />}
      <Suspense fallback={<Loader />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/reset-password/:id" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/orders" element={<Orders />} />
        </Route>
      </Routes>

      </Suspense>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
