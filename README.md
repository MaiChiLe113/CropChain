backend/
├─ dapp/
│  ├─ artifacts/
│  │  ├─ @openzeppelin/
│  │  │  └─ contracts/
│  │  │     └─ utils/
│  │  │        ├─ Address.sol/
│  │  │        │  ├─ Address.dbg.json
│  │  │        │  └─ Address.json
│  │  │        ├─ Errors.sol/
│  │  │        │  ├─ Errors.dbg.json
│  │  │        │  └─ Errors.json
│  │  │        └─ ReentrancyGuard.sol/
│  │  │           ├─ ReentrancyGuard.dbg.json
│  │  │           └─ ReentrancyGuard.json
│  │  ├─ build-info/
│  │  │  └─ ba47a465ea1f8fe2aad5e037b4057c50.json
│  │  └─ contracts/
│  │     └─ Trade.sol/
│  │        ├─ Trade.dbg.json
│  │        └─ Trade.json
│  ├─ cache/
│  │  ├─ .hardhat-network-instances.json
│  │  └─ solidity-files-cache.json
│  ├─ contracts/
│  │  └─ Trade.sol
│  ├─ ignition/
│  │  ├─ deployments/
│  │  │  └─ chain-31337/
│  │  │     ├─ artifacts/
│  │  │     │  ├─ TradeModule#Trade.dbg.json
│  │  │     │  └─ TradeModule#Trade.json
│  │  │     ├─ build-info/
│  │  │     │  └─ ba47a465ea1f8fe2aad5e037b4057c50.json
│  │  │     ├─ deployed_addresses.json
│  │  │     └─ journal.jsonl
│  │  └─ modules/
│  │     └─ Trade.js
│  ├─ scripts/
│  │  ├─ invokeTrade.js
│  │  └─ populate-products.js
│  ├─ test/
│  │  └─ Trade.js
│  ├─ .env
│  ├─ .gitignore
│  ├─ hardhat.config.js
│  ├─ package-lock.json
│  ├─ package.json
│  └─ README.md
├─ wapp/
│  ├─ __pycache__/
│  │  ├─ main.cpython-313.pyc
│  │  └─ Models.cpython-313.pyc
│  ├─ routers/
│  │  ├─ __pycache__/
│  │  │  ├─ __init__.cpython-313.pyc
│  │  │  ├─ brands.cpython-313.pyc
│  │  │  ├─ products.cpython-313.pyc
│  │  │  ├─ purchases.cpython-313.pyc
│  │  │  └─ search.cpython-313.pyc
│  │  ├─ __init__.py
│  │  ├─ brands.py
│  │  ├─ products.py
│  │  ├─ purchases.py
│  │  └─ search.py
│  ├─ .env.local
│  ├─ db.py
│  ├─ main.py
│  └─ Models.py
└─ ReadMe.md

frontend/
├─ public/
│  ├─ %PUBLIC_URL%/
│  │  └─ manifest.json
│  └─ index.html
├─ src/
│  ├─ components/
│  │  ├─ Elements/
│  │  │  ├─ Alerts/
│  │  │  │  └─ GlobalSnackbar.js
│  │  │  ├─ BackButton/
│  │  │  │  └─ BackButton.js
│  │  │  ├─ BalanceCard/
│  │  │  │  └─ BalanceCard.js
│  │  │  ├─ Filter/
│  │  │  │  └─ Filter.js
│  │  │  ├─ Footer/
│  │  │  │  └─ Footer.js
│  │  │  ├─ Login/
│  │  │  │  ├─ Login.css
│  │  │  │  └─ Login.js
│  │  │  ├─ Navbar/
│  │  │  │  ├─ Drawer.js
│  │  │  │  ├─ Navbar.css
│  │  │  │  ├─ Navbar.js
│  │  │  │  ├─ ProtectedNavAlert.js
│  │  │  │  └─ ProtectedRoute.js
│  │  │  ├─ SearchBar/
│  │  │  │  └─ SearchBar.js
│  │  │  ├─ SignUp/
│  │  │  │  └─ Signup.js
│  │  │  └─ UseSearch/
│  │  │     └─ UseSearch.js
│  │  ├─ Market/
│  │  │  ├─ Brand Card/
│  │  │  │  └─ BrandCard.js
│  │  │  ├─ Filter/
│  │  │  ├─ Pay/
│  │  │  │  ├─ Form.js
│  │  │  │  ├─ Pay.js
│  │  │  │  └─ PayDone.js
│  │  │  ├─ ProductDetail/
│  │  │  │  └─ ProductDetail.js
│  │  │  ├─ ProductLayout/
│  │  │  │  ├─ ProductCard.js
│  │  │  │  └─ ProductRow.js
│  │  │  ├─ Shop/
│  │  │  │  └─ Shop.js
│  │  │  ├─ Winmart/
│  │  │  ├─ Market.js
│  │  │  └─ ProductListed.js
│  │  └─ Pages/
│  │     ├─ About/
│  │     │  ├─ About.css
│  │     │  └─ About.js
│  │     ├─ Blog/
│  │     │  └─ Blog.js
│  │     ├─ Home/
│  │     │  ├─ Home.css
│  │     │  └─ Home.js
│  │     ├─ Manage/
│  │     │  ├─ ManageShop.js
│  │     │  └─ Product.js
│  │     ├─ Trace/
│  │     │  ├─ SupplyChainFlow.js
│  │     │  ├─ Trace.css
│  │     │  ├─ Trace.js
│  │     │  └─ UpdateStatus.js
│  │     └─ Wallet/
│  │        ├─ Account.js
│  │        ├─ Balance.js
│  │        ├─ TransactionHistory.js
│  │        └─ Wallet.js
│  ├─ constants/
│  │  ├─ constants.js
│  │  └─ Trade.json
│  ├─ Data/
│  │  ├─ BrandData.js
│  │  ├─ ManageData.js
│  │  ├─ PartnerData.js
│  │  ├─ ProductData.js
│  │  └─ SupplyData.js
│  ├─ images/
│  ├─ App.css
│  ├─ App.js
│  ├─ index.css
│  ├─ index.js
│  ├─ reportWebVitals.js
│  ├─ setupTests.js
│  └─ theme.js
├─ .env.local
├─ package-lock.json
├─ package.json
└─ ReadMe.md