const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("AllContractsModule", (m) => {
    // Deploy Trade contract
    const trade = m.contract("Trade");
    // Deploy Trace contract
    const trace = m.contract("Trace");

    return { 
        trade,
        trace 
    };
});