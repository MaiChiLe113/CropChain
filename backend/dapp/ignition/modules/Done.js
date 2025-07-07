import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("DoneModule", (m) => {
  const done = m.contract("Done"); 

  return { done };
});
