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
    // sepolia: {
    //   url: "https://sepolia.infura.io/v3/YOUR_PROJECT_ID",
    //   accounts: [process.env.MERCHANT_KEY]
    // }
  },
  solidity: "0.8.20"
};

