import ProductCardComponent from "./product-card.component"

class ProductsContainerComponent {
  get rootEl() {
    return $("//div[@data-test='inventory-container']")
  }

  get prices() {
    return this.rootEl.$$(".//div[@data-test='inventory-item-price']")
  }

  getProduct(productName) {
    return new ProductCardComponent(productName)
  }

  async getProductPrices() {
    const priceElements = await this.prices
    const prices = []

    for (const elem of priceElements) {
      const text = await elem.getText()
      prices.push(parseFloat(text.replace("$", "")))
    }

    return prices
  }
}

export default new ProductsContainerComponent()
