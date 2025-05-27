import React from 'react';
import Header from './components/Header';
import Footer from "./components/footer";
import Box from "@mui/material/Box";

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
