require("@nomicfoundation/hardhat-toolbox");

// module.exports = {
//   solidity: "0.8.20",
//   networks: {
//     ganache: {
//       url: "http://127.0.0.1:7545",
//       accounts: [
//         "0xa434f1c78a4dc320fc0a573e1b38b7d116a294f9fbd17a216f618a83fe561cd0"
//       ]
//     }
//   }
// };

module.exports = {
  solidity: "0.8.20",
  networks: {
    localhost: {
      url: "http://127.0.0.1:7545",
    },
  },
};

