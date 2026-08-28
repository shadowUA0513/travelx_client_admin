import { Navigate, Route, Routes } from 'react-router-dom'
import AdminShell from './components/AdminShell'
import CategoriesPage from './pages/categories/CategoriesPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import LoginPage from './pages/login/LoginPage'
import MomentsPage from './pages/moments/MomentsPage'
import ProductCreatePage from './pages/products/ProductCreatePage'
import ProductEditPage from './pages/products/ProductEditPage'
import ProductsPage from './pages/products/ProductsPage'
import TitlesPage from './pages/titles/TitlesPage'
import TravelPage from './pages/travel/TravelPage'
import UserListPage from './pages/users/UserListPage'
import WorkspacePage from './pages/workspace/WorkspacePage'
import useAuthStore from './store/useAuthStore'

type GuardProps = {
  children: React.ReactNode
}

function RequireAuth({ children }: GuardProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

function PublicOnly({ children }: GuardProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnly>
            <LoginPage />
          </PublicOnly>
        }
      />

      <Route
        element={
          <RequireAuth>
            <AdminShell />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/new" element={<ProductCreatePage />} />
        <Route path="/products/:productId/edit" element={<ProductEditPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/travel" element={<TravelPage />} />
        <Route path="/moments" element={<MomentsPage />} />
        <Route path="/users" element={<UserListPage />} />
        <Route path="/titles" element={<TitlesPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
