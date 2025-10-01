exports.CookieNoticePage =

class CookieNoticePage {

  constructor(page) {
    this.page = page;
    this.acceptandclose = "//a[text()='Accept and close']"
  }

  
  async gotoCookieNoticePage() {
    await this.page.goto("/");
  }


  
  async Cookie() {
    await this.page.waitForTimeout(5000); // waits 3 seconds
    await this.page.locator(this.acceptandclose).click();
    await this.page.waitForTimeout(5000); // waits 3 seconds

      
  }
}

