import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import Producers from "./pages/Producers";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProducerDashboard from "./pages/ProducerDashboard";
import PrivateRoute from "./components/PrivateRoute";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";
import EditProduct from "./pages/EditProduct";
import ProducerProfile from "./pages/ProducerProfile";

export default function App() {
  return (
    <Router>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/producers" element={<Producers />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/producer" element={<PrivateRoute requiredRole="producer"><ProducerDashboard /></PrivateRoute>}/>
          <Route path="/add-product"element={<PrivateRoute requiredRole="producer"><AddProduct /></PrivateRoute>}/>
          <Route path="/my-products"element={<PrivateRoute requiredRole="producer"><MyProducts /></PrivateRoute>}/>
          <Route path="/modifier-product/:id"element={<PrivateRoute requiredRole="producer"><EditProduct /></PrivateRoute>}/>
          <Route path="/producer/profile"element={<PrivateRoute requiredRole="producer"><ProducerProfile /></PrivateRoute>}/>

    
      

        </Routes>
      </main>

      <Footer />
    </Router>
  );
}
