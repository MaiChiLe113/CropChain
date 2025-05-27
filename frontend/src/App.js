import "./App.css";
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Header from "./components/Header/Header";
import Footer from "./components/footer/footer";

import Home from "./components/Home/Home";

function App() {
  return (
  <BrowserRouter>
  <Header />
    <Routes>
    {/*<Route exact path="/" element={<Home />} /> 

    {/* <Route path="/aboutus" element={<Dashboard />} />
    <Route path="/create" element={<Create />} />
    <Route path="/history" element={<History />} />
    <Route path="/details/:id" element={<Details />} /> */}

  </Routes>
  <Footer />
</BrowserRouter>
  ); 
}

export default App;
