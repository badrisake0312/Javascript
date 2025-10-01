exports.CarHirePage = 

class CarHirePage{

    constructor(page){
        this.page = page;
        this.pickuplocation ="//input[@id='hire-search']";
        this.dropofflocation="//input[@id='return-search']";
        this.searchforvehicles="//strong[text()='Search for vehicles']";
    }
async CarHire() {
  // Fill pickup
await this.page.locator(this.pickuplocation).pressSequentially('GRAZ');

// wait for pickup suggestions and select Graz Airport
const options = await this.page.locator(".mapScroller li, .mapOverlay li").all();
for (let option of options) {
  const text = await option.innerText();
  if (text.includes("Graz Airport (Thalerhof) - Austria")) {
    await option.click();
    break;
  }
}

// ✅ ensure drop-off input becomes visible & enabled
await  this.page.locator(this.dropofflocation).pressSequentially('GRAZ');
 
const options2 = await this.page.locator(".mapScroller li, .mapOverlay li").all();
for (let option of options2) {
 const text = await option.innerText();
  if (text.includes("Graz Downtown Station - Austria")) {
    await option.click();
    break;
}
}

const searchBtn = this.page.locator(this.searchforvehicles);
    

    await searchBtn.click();
    await this.page.waitForTimeout(5000);
}

}
