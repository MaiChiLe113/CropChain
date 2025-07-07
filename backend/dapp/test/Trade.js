const { expect } = require("chai");

describe("Trade Contract", function () {
  let trade;
  let seller, buyer, other;
  
  beforeEach(async function () {
    [seller, buyer, other] = await ethers.getSigners();
    const Trade = await ethers.getContractFactory("Trade");
    trade = await Trade.deploy();
    await trade.deployed();
  });

  it("should start with zero products", async function () {
    expect(await trade.productCount()).to.equal(0);
  });

  it("should allow listing a product", async function () {
    await expect(trade.connect(seller).listProduct("Test Product", ethers.utils.parseEther("1")))
      .to.emit(trade, "ProductListed")
      .withArgs(1, "Test Product", ethers.utils.parseEther("1"), seller.address);

    const product = await trade.products(1);
    expect(product.name).to.equal("Test Product");
    expect(product.price).to.equal(ethers.utils.parseEther("1"));
    expect(product.seller).to.equal(seller.address);
    expect(product.isSold).to.equal(false);
  });

  it("should revert if price is zero", async function () {
    await expect(
      trade.connect(seller).listProduct("Free Product", 0)
    ).to.be.revertedWith("Price must be greater than 0");
  });

  it("should allow a buyer to purchase a product", async function () {
    const price = ethers.utils.parseEther("2");
    await trade.connect(seller).listProduct("Premium Item", price);

    await expect(
      trade.connect(buyer).buyProduct(1, { value: price })
    )
      .to.emit(trade, "ProductPurchased")
      .withArgs(1, buyer.address, price);

    const product = await trade.products(1);
    expect(product.isSold).to.be.true;
  });

  it("should not allow buying a sold product", async function () {
    const price = ethers.utils.parseEther("1.5");
    await trade.connect(seller).listProduct("Limited Edition", price);

    await trade.connect(buyer).buyProduct(1, { value: price });

    await expect(
      trade.connect(other).buyProduct(1, { value: price })
    ).to.be.revertedWith("Already sold");
  });

  it("should not allow buying with insufficient ETH", async function () {
    const price = ethers.utils.parseEther("3");
    await trade.connect(seller).listProduct("Expensive Product", price);

    await expect(
      trade.connect(buyer).buyProduct(1, { value: ethers.utils.parseEther("1") })
    ).to.be.revertedWith("Not enough ETH sent");
  });

  it("should return correct product details", async function () {
    const price = ethers.utils.parseEther("0.5");
    await trade.connect(seller).listProduct("Sample", price);

    const [name, fetchedPrice, fetchedSeller, isSold] = await trade.getProduct(1);
    expect(name).to.equal("Sample");
    expect(fetchedPrice).to.equal(price);
    expect(fetchedSeller).to.equal(seller.address);
    expect(isSold).to.be.false;
  });
});
