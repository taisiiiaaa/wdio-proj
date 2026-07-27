import loginPage from "../po/pages/login.page"
import inventoryPage from "../po/pages/inventory.page"
import { users } from "../data/users.data"
import { cartData } from "../data/products.data"

describe("Inventory Logic Flow", () => {
  beforeEach(async () => {
    await loginPage.open()

    await loginPage.login(users.standard.username, users.standard.password)

    expect(await browser.getUrl()).toBe(
      "https://www.saucedemo.com/inventory.html",
    )
  })

  it("should correctly sort products by price from low to high", async () => {
    await inventoryPage.header.sortPricesBy("lohi")

    const prices = await inventoryPage.productPrices

    const expectedPrices = [...prices].sort((a, b) => a - b)

    expect(prices).toEqual(expectedPrices)
  })

  it("when adding 2 different products to the cart, the cart badge must show '2' and when removing 1 product, the badge must show '1' respectively", async () => {
    for (const product of cartData.productsToAdd) {
      await inventoryPage.addProductToCart(product)
    }

    expect(await inventoryPage.header.getCartBadgeCount()).toEqual(
      cartData.productsToAdd.length,
    )

    await inventoryPage.removeProductFromCart(cartData.productsToRemove)

    expect(await inventoryPage.header.getCartBadgeCount()).toEqual(
      cartData.productsToAdd.length - cartData.productsToRemove.length,
    )
  })
})
