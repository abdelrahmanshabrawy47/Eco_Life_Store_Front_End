import { Route, Routes } from 'react-router'
import Layout from './Components/Layout'
import HomePage from './Pages/HomePage'
import ProductsPage from './Pages/ProductsPage'
import ProductPage from './Pages/ProductPage'
import CartPage from './Pages/CartPage'
import CheckoutPage from './Pages/CheckoutPage'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import OrdersPage from './Pages/OrdersPage'
import OrderPage from './Pages/OrderPage'
import AddressesPage from './Pages/AddressesPage'
import NotFoundPage from './Pages/NotFoundPage'
import RequireAuth from './Components/RequireAuth'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/orders" element={<RequireAuth><OrdersPage /></RequireAuth>} />
        <Route path="/orders/:id" element={<RequireAuth><OrderPage /></RequireAuth>} />
        <Route path="/addresses" element={<RequireAuth><AddressesPage /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
