import { Locator, Page, expect } from "@playwright/test";

export class ShopHomePage {

    
    readonly page: Page;
    readonly loggedAsItem: Locator;
    readonly cookieModalWindow: Locator;
    readonly cookieConsentButton: Locator;
    readonly signupLoginButton: Locator;
    

    constructor(page: Page){
        this.page = page;

        this.loggedAsItem = page.locator('a', {hasText: ' Logged in as '});
        this.cookieModalWindow = page.locator('div.fc-dialog-container');
        this.cookieConsentButton = page.getByRole('button',{name: 'Consent'});
        this.signupLoginButton = page.getByRole('link', { name: ' Signup / Login'});
    }
async goto(){
    await this.page.goto('/');

};

async assertLoggedAsItem(){
    await expect (this.loggedAsItem).toBeVisible();
};

async assertCookieModalWindow(){
    await expect (this.cookieModalWindow).toBeVisible();
};

async clickConsentButton(){
    await this.cookieConsentButton.click()
};

async clickSignupLoginButton(){
    await this.signupLoginButton.click()
};
};