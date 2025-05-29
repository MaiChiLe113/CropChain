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

    {/* <Route path="/about" element={<Dashboard />} />
    <Route path="/trace" element={<Create />} />
    <Route path="/market" element={<History />} /> */}

  </Routes>

</BrowserRouter>
  ); 
}

export default App;
