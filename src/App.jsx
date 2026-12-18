import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import AnnouncementBar from './components/AnnouncementBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Admin from './pages/Admin'
import AdminEdit from './pages/AdminEdit'
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin';
import Cart from './pages/Cart'

export default function App() {
  return (
    <AuthProvider><CartProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <AnnouncementBar />
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/edit/:id" element={<AdminEdit />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider></AuthProvider>
  )
}
