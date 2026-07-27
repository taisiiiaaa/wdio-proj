class LoginPage {
  async open() {
    await browser.url("/")
  }

  async login(username, password) {
    await this.usernameInput.setValue(username)
    await this.passwordInput.setValue(password)
    await this.loginBtn.click()
  }

  get rootEl() {
    return $("//div[@data-test='login-container']")
  }

  get usernameInput() {
    return this.rootEl.$("//input[@placeholder='Username']")
  }

  get passwordInput() {
    return this.rootEl.$("//input[@placeholder='Password']")
  }

  get loginBtn() {
    return this.rootEl.$("//input[@value='Login']")
  }
}

export default new LoginPage()
