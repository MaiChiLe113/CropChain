// module.exports = {
//   solidity: "0.8.30",
//   networks: {
    // localhost: {
    //   url: "http://127.0.0.1:7545",
//     // },
//     }
//   },
// };
require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  networks: {
    hardhat: {
    },
    localhost: {
      url: "http://127.0.0.1:8545"
    },
  },
  solidity: "0.8.20"
};

