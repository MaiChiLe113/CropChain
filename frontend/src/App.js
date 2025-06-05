import "./App.css";
import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Trace from "./components/Trace/Trace";
import Market from "./components/Market/Market";
import Signup from "./components/SignUp/Signup";
import Wallet from "./components/Wallet/Wallet";
import Winmart from "./components/Market/Winmart/Winmart";
import SupplyChainFlow from './components/Trace/SupplyChainFlow';
import UpdateStatus from "./components/Trace/UpdateStatus";
import ProductForm from "./components/Manage/Product";
import ProductDetail from "./components/Market/ProductDetail/ProductDetail";
import ManageShop from "./components/Manage/ManageShop"
import Pay from "./components/Market/Pay/Pay";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (email) => {
    setUser(email);
  };
  const handleLogout = () => {
    setUser(null); // or remove token, clear session, etc.
  };

  const location = useLocation();
  const hideNavAndFooter = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
    {!hideNavAndFooter && <Navbar user={user} onLogout={handleLogout}/>}
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />

        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        
        <Route path="/Trace" element={<Trace />} />
        <Route path="/supply" element={<SupplyChainFlow />} />
        <Route path="/update" element={<UpdateStatus onUpdate={(stepIndex, data) => console.log(stepIndex, data)} />} />

        <Route path="/Market" element={<Market />} />
        <Route path="/buy/:id" element={<ProductDetail />} />
        <Route path="/pay" element={<Pay />} />

        <Route path="/wallet" element={<Wallet />} />
        <Route path="/winmart/:id" element={<Winmart />} />

        <Route path="/manage-shop" element={<ManageShop/>} />
        <Route path="/product-form" element={<ProductForm />} />
        <Route path="/product-form/:id" element={<ProductForm/>} />




      </Routes>
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

export default App;
