import React from 'react';
import Header from './components/Header';
import Footer from "./components/footer";
import { ThemeProvider } from '@mui/material/styles';
import theme from './components/theme'; 

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />
      <Footer/>
      {/* Add more pages/components here */}
    </ThemeProvider>
  );
}

export default App;
