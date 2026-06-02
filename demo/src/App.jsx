import { Routes, Route, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import LogisticsPage from './pages/LogisticsPage'
import ContactPage from './pages/ContactPage'
import 'bootstrap/dist/css/bootstrap.min.css'
import FlashScreen from './components/FlashScreen'
import ViewProduct from './pages/ViewProduct'
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from './dashboard/DashboardPage'
import AddProduct from './pages/AddProduct'
import EditProduct from './dashboard/pages/EditProduct'
import EditUser from './dashboard/pages/EditUser'
import AddUser from './dashboard/pages/AddUser'
import ReviewsPage from './pages/ReviewsPage'
import Transport from './dashboard/pages/Transport'
import Notifications from './dashboard/pages/Notifications'
import Coupons from './pages/Coupons'
import Cartview from './dashboard/pages/Cartview'
import { useEffect } from 'react';
import CheckoutPage from './pages/CheckoutPage';
import AdminSampleProducts from './pages/AdminSampleProducts'
import AddSampleProducts from './pages/AddSampleProduct'
import EditSampleProduct from './pages/EditSampleProducts'
export default function App() {

  const location = useLocation(); // ✅ FIXED
  const state = location.state;

  const background = location.state?.background;

  useEffect(() => {
    if (!localStorage.getItem("guestId")) {
      localStorage.setItem("guestId", crypto.randomUUID());
    }
  }, []);

  return (
    <>
      <FlashScreen />

      {/* MAIN ROUTES */}
      <Routes location={background || location}>

        <Route path="/transport" element={<Transport />} />
        <Route path='/admin-sample-products' element={<AdminSampleProducts />} />
        <Route path='/add-sample-product' element={<AddSampleProducts />} />
        <Route path='/edit-sample-product/:id' element={<EditSampleProduct />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/reviews/:id" element={<ReviewsPage />} />
        <Route path="/add-user" element={<AddUser />} />
        <Route path="/edit-user/:id" element={<EditUser />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/logistics" element={<LogisticsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/ViewProduct/:id" element={<ViewProduct />} />
        <Route path="/checkout" element={<CheckoutPage />} />

      </Routes>

      {/* MODAL ROUTE (OVERLAY CART) */}
      {background && (
        <Routes>
          ...
          <Route path="/cart" element={<Cartview />} />
        </Routes>
      )}

    </>
  )
}