class HeaderComponent {
  get rootEl() {
    return $("//div[@data-test='header-container']")
  }

  get sortDropdown() {
    return this.rootEl.$("//select[@data-test='product-sort-container']")
  }

  get cartBadge() {
    return this.rootEl.$("//span[@data-test='shopping-cart-badge']")
  }

  async getCartBadgeCount() {
    return Number(await this.cartBadge.getText())
  }

  async sortPricesBy(value) {
    await this.sortDropdown.selectByAttribute("value", value)
  }
}

export default new HeaderComponent()
