import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/footer/footer";
import Login from "./components/Login/login";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Trace from "./components/Trace/Trace";
import Market from "./components/Market/Market";

function App() {
  return (
  <BrowserRouter>
  <Header />
    <Routes>
    <Route exact path="/" element={<Home />} /> 
    <Route path="/about" element={<About />} />
    <Route path="/trace" element={<Trace />} />
    <Route path="/market" element={<Market />} /> 

  </Routes>

</BrowserRouter>
  ); 
}

export default App;
