import { Locator, Page, expect } from "@playwright/test";

export class ProductsPage {

    readonly page: Page;
    readonly productCard: Locator;
    readonly productCardOverlay: Locator;
    readonly addButton: Locator;
    readonly viewCartButton: Locator;
    

    constructor(page: Page){
        this.page = page;

        this.productCard = page.locator('.product-image-wrapper').first();
        this.productCardOverlay = page.locator('.product-overlay').first();
        this.addButton = page.locator('a', {hasText: "Add to cart" }).first();
        this.viewCartButton = page.getByRole("link",{name: "View Cart"});
    }
async goto(){
    await this.page.goto('/');

};

async getProductIntoView(){
    await this.productCard.scrollIntoViewIfNeeded()
};
async getProductOverlay(){
    await this.productCard.hover()
};
async assertProductOverlayVisible(){
    await expect (this.productCardOverlay).toBeVisible();
};
async assertAddButtonVisible(){
    await expect (this.addButton).toBeVisible();
};

async clickAddButton(){
    await this.addButton.click()
};
async clickViewCart(){
    await this.viewCartButton.click()
};

}
