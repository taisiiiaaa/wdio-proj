export default class ProductCardComponent {
  constructor(productName) {
    this.productName = productName
  }

  get rootEl() {
    return $(
      `//div[@class='inventory_item'][.//div[text()='${this.productName}']]`,
    )
  }

  get title() {
    return this.rootEl.$(".//div[@data-test='inventory-item-name']")
  }

  get addToCartButton() {
    return this.rootEl.$(".//button[text()='Add to cart']")
  }

  get removeButton() {
    return this.rootEl.$(".//button[text()='Remove']")
  }

  get price() {
    return this.rootEl.$(".//div[@data-test='inventory-item-price']")
  }
}
