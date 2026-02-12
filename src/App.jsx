import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Homepage from './pages/home/Homepage';
import Products from './pages/products/products';
import Cart from './pages/cart/cart';
import ProductDetails from './pages/productdetails/ProductDetails';
import { Route, Routes } from 'react-router-dom';
import Nav from './componets/navigation/nav';
import Login from './pages/user/userLogin/login';
import Profile from './pages/user/userprofile/profile';

function App() {
  return (
    <>
      <Nav />
      
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  )
}

export default App
