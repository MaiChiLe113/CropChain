/**
 * - Author: Nguyen Thanh Tai, Le Mai Chi
 * - Student ID: 104808635
 * - File: App.js
 * - Description: Global routing
 */

import "./App.css";
import React, { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// Import components
import Navbar from "./components/Elements/Navbar/Navbar";
import Footer from "./components/Elements/Footer/Footer";
import Login from "./components/Elements/Login/Login";
import Home from "./components/Pages/Home/Home";
import About from "./components/Pages/About/About";
import Trace from "./components/Pages/Trace/Trace";
import Market from "./components/Market/Market";
import Signup from "./components/Elements/SignUp/Signup";
import Wallet from "./components/Pages/Wallet/Wallet";

import Winmart from "./components/Market/Winmart/Winmart";

import SupplyChainFlow from "./components/Pages/Trace/SupplyChainFlow";
import UpdateStatus from "./components/Pages/Trace/UpdateStatus";
import ProductForm from "./components/Pages/Manage/Product";
import ProductDetail from "./components/Market/ProductDetail/ProductDetail";
import ManageShop from "./components/Pages/Manage/ManageShop";
import Pay from "./components/Market/Pay/Pay";
import PayDone from "./components/Market/Pay/PayDone";
import ProtectedRoute from "./components/Elements/Navbar/ProtectedRoute";
import Blog from "./components/Pages/Blog/Blog";

function App() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  const handleLogin = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Hide navbar/footer on these pages
  const hideNavAndFooter = ["/login", "/signup", "/paydone"].includes(
    location.pathname
  );

  return (
    <>
      {/* Navbar */}
      {!hideNavAndFooter && <Navbar user={user} onLogout={handleLogout} />}

      {/* Routing */}
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/trace" element={<Trace />} />
        <Route path="/supply" element={<SupplyChainFlow />} />
        <Route
          path="/update"
          element={
            <UpdateStatus
              onUpdate={(stepIndex, data) => console.log(stepIndex, data)}
            />
          }
        />
        <Route path="/market" element={<Market />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/buy/:id" element={<ProductDetail />} />
        <Route path="/winmart/:name" element={<Winmart />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/manage-shop" element={<ManageShop />} />
          <Route path="/product-form" element={<ProductForm />} />
          <Route path="/product-form/:id" element={<ProductForm />} />
          <Route path="/pay" element={<Pay />} />
          <Route
            path="/paydone"
            element={
              <PayDone
                // not real, example data
                state={{
                  txHash: "0x123456abcdef",
                  product: "Test Beetroot Juice",
                  price: 1.25,
                }}
              />
            }
          />
        </Route>
      </Routes>

      {/* Footer */}
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
