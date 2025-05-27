import React from 'react';
import Header from './components/Header';
import Footer from "./components/footer";
import Box from "@mui/material/Box";
import './App.css';

class App extends React.Component {
  render() {
    return (
      <div>
      <Box>
        <Header/>
        <Box>
          {/*Content*/}
        </Box>
        <Footer/>
      </Box>
      </div>
    );
  }
}

export default App;
