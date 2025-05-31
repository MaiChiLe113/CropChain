import "./App.css";
import {Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/footer/footer";
import Login from "./components/Login/login";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Trace from "./components/Trace/Trace";
import Market from "./components/Market/Market";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Trace" element={<Trace />} />
        <Route path="/market" element={<Market />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
