import headerComponent from "../components/common/header.component"
import productsContainerComponent from "../components/inventory/products-container.component"

class InventoryPage {
  constructor() {
    this.header = headerComponent
    this.products = productsContainerComponent
  }

  get productPrices() {
    return this.products.getProductPrices()
  }

  async addProductToCart(prodName) {
    const product = this.products.getProduct(prodName)

    await product.addToCartButton.click()
  }

  async removeProductFromCart(prodName) {
    const product = this.products.getProduct(prodName)

    await product.removeButton.click()
  }
}

export default new InventoryPage()
