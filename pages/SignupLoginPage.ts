import { Locator, Page } from "@playwright/test";

export class SignupLoginPage {

    readonly page: Page
    readonly usernameInput: Locator;
    readonly emailSignupInput:Locator;
    readonly signupButton: Locator;
    readonly emailLoginInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page){
        this.page = page;

        this.usernameInput = page.getByPlaceholder('Name');
        this.emailSignupInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.getByRole('button', {name: 'Signup'});
        
    }
async goto(){
    await this.page.goto('/login')
};

async assertNavigatedOnLoginPage() {
    await this.page.waitForURL(/login/);
};

async signup(username: string, email:string){
    await this.usernameInput.fill(username);
    await this.emailSignupInput.fill(email);
    await this.signupButton.click();
};

}
