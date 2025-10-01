exports.CarsPage = 

class CarsPage{

    constructor(page){
        this.page = page;
        this.carsLink="//a[normalize-space(text())='Cars']";
        this.personalCarHireLink = "//a[normalize-space(text())='Personal car hire']";
    }
async Cars() {
   
    
    await this.page.locator(this.carsLink).click();
    
    await this.page.locator(this.personalCarHireLink).click();
    
  }


}