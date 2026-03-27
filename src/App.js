import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Shop from "./pages/Shop";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import HomePage from "./pages/HomePage";
function App() {
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage cart={cart} setCart={setCart} />} />
        <Route path="/shop" element={<Shop setCart={setCart} cart={cart} />} />

        <Route path="/cart" element={<CartPage cart={cart} />} />
        <Route path="/payment" element={<PaymentPage cart={cart} />} />
      </Routes>
    </Router>
  );
}

export default App;