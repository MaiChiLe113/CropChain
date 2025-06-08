/**
 * - Author: Nguyen Thanh Tai, Le Mai Chi
 * - Student ID: 104808635
 * - File: App.js
 * - description: Global routing 
 */

// import functions from react
import "./App.css";
import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";

// import components in the app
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
import ProtectedRoute from "./components/Elements/Navbar/ProtectedRoute";
import PayDone from "./components/Market/Pay/PayDone";

function App() {
  // State to track the current user (null if not logged in)
  const [user, setUser] = useState(null);

  // Called when a user logs in; sets the user state to the email
  const handleLogin = (email) => {
    setUser(email);
  };
  // Called when a user logs out; resets the user state to null
  const handleLogout = () => {
    setUser(null);
  };
  // Get the current route location
  const location = useLocation();

  // Determine if Navbar and Footer should be hidden on these routes
  const hideNavAndFooter =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/paydone";

  return (
    <>
      {/* Show Navbar unless on login, signup, or paydone pages */}
      {!hideNavAndFooter && <Navbar user={user} onLogout={handleLogout} />}

       {/* Define application routes */}
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />

        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />

        <Route path="/Trace" element={<Trace />} />
        <Route path="/supply" element={<SupplyChainFlow />} />
        <Route
          path="/update"
          element={
            <UpdateStatus
              onUpdate={(stepIndex, data) => console.log(stepIndex, data)}
            />
          }
        />

        <Route path="/Market" element={<Market />} />
        <Route path="/buy/:id" element={<ProductDetail />} />
        <Route path="/winmart/:id" element={<Winmart />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/manage-shop" element={<ManageShop />} />
          <Route path="/product-form" element={<ProductForm />} />
          <Route path="/product-form/:id" element={<ProductForm />} />
          <Route path="/pay" element={<Pay />} />
          <Route path="/paydone" element={<PayDone />} /> 
        </Route>
      </Routes>
       {/* Show Footer unless on login, signup, or paydone pages */}
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
