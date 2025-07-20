# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a Hardhat Ignition module that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.js
```
npx hardhat compile
# 
npx hardhat node
# deploy
npx hardhat ignition deploy ignition/modules/Trade.js --network localhost
# invoke
npx hardhat run .\scripts\invokeTrade.js
npx hardhat run .\scripts\deployTrace.js
npx hardhat run .\scripts\invokeTrace.js

# if change contract
rmdir /s /q artifacts
rmdir /s /q cache