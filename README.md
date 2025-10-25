# hardhat ennvironment

cd backend/dapp

npx hardhat compile
npx hardhat node

# deploy smart contract
npx hardhat ignition deploy ignition/modules/Contract.js --network localhost

# invoke
npx hardhat run .\scripts\deployAll.js
npx hardhat run .\scripts\invokeTrade.js

# connect to webapp
cd backend/wapp

uvicorn main:app

# run frontend

cd frontend

npm run build
npm run start