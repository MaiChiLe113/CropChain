/**
 * - Author: Nguyen Thanh Tai, Le Mai Chi
 * - Student ID: 104808635
 * - File: App.js
 * - Description: Global routing
 */

import "./App.css";
import React, { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Elements/Navbar/Navbar";
import Footer from "./components/Elements/Footer/Footer";
import Login from "./components/Elements/Login/Login";
import Home from "./components/Pages/Home/Home";
import About from "./components/Pages/About/About";
import Trace from "./components/Pages/Trace/Trace";
import Market from "./components/Market/Market";
import Signup from "./components/Elements/SignUp/Signup";
import Shop from "./components/Market/Shop/Shop";
import SupplyChainFlow from "./components/Pages/Trace/SupplyChainFlow";
import UpdateStatus from "./components/Pages/Trace/UpdateStatus";
import ProductForm from "./components/Pages/Manage/Product";
import AddProduct from "./components/Pages/Manage/AddProduct";
import ProductDetail from "./components/Market/ProductDetail/ProductDetail";
import ManageShop from "./components/Pages/Manage/ManageShop";
import Pay from "./components/Market/Pay/Pay";
import PayDone from "./components/Market/Pay/PayDone";
import ProtectedRoute from "./components/Elements/Navbar/ProtectedRoute";
import Blog from "./components/Pages/Blog/Blog";
import GlobalSnackbar from "./components/Elements/Alerts/GlobalSnackbar";
import TransactionHistory from "./components/Pages/History/TransactionHistory";

function App() {
  const [user, setUser] = useState(null);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [logoutSuccess, setLogoutSuccess] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setUser(savedEmail);
    }
  }, []);

  const handleLogin = (email) => {
    setUser(email);
    localStorage.setItem("userEmail", email);
    setLoginSuccess(true);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    setLogoutSuccess(true);
  };

  const handleCloseLoginSuccess = () => setLoginSuccess(false);
  const handleCloseLogoutSuccess = () => setLogoutSuccess(false);

  const hideNavAndFooter = ["/login", "/signup", "/paydone"].includes(
    location.pathname
  );

  return (
    <>
      {/* Alerts */}
      <GlobalSnackbar
        open={loginSuccess}
        onClose={handleCloseLoginSuccess}
        message="Login successful"
        severity="success"
      />
      <GlobalSnackbar
        open={logoutSuccess}
        onClose={handleCloseLogoutSuccess}
        message="Logout successful"
        severity="info"
      />

      {/* Navbar */}
      {!hideNavAndFooter && (
        <Navbar
          user={user}
          onLogout={handleLogout}
          loginSuccess={loginSuccess}
          onCloseLoginSuccess={handleCloseLoginSuccess}
        />
      )}

      {/* Routing */}
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/trace" element={<Trace />} />
        <Route path="/supply/:id" element={<SupplyChainFlow />} />
        <Route
          path="/update/:id"
          element={
            <UpdateStatus
              onUpdate={(stepIndex, data) => console.log(stepIndex, data)}
            />
          }
        />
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
        <Route path="/shop/:name" element={<Shop />} />
        <Route path="/history" element={<TransactionHistory />} />


        {/* Protected Routes */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/pay" element={<Pay />} />
          <Route path="/paydone" element={<PayDone />} />
          <Route path="/manage-shop" element={<ManageShop />} />
          <Route path="/product-form" element={<ProductForm />} />
          <Route path="/product-form/:id" element={<ProductForm />} />
          <Route path="/add-product" element={<AddProduct />} />
        </Route>
      </Routes>

      {/* Footer */}
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
