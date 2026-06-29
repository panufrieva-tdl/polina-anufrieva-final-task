import { test, expect } from '@playwright/test';
import { AccountCreationPage } from '../pages/AccountCreationPage'
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ShopHomePage } from '../pages/ShopHomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { generatePaymentDetails, generateUser } from '../fixtures/authenticatedShopPage';
import { PaymentPage } from '../pages/PaymentPage';
import { PaymentConfirmationPage } from '../pages/PaymentConfirmationPage';


test.describe('Happy Path', { tag: ['@epic', '@feature', '@story', '@severity']}, () => {
    test.describe.configure({mode: 'serial'});
    test.beforeEach('register a new user', async ({ page }) => {
    
        const user = generateUser();

        const shopHomePage = new ShopHomePage (page);
        const signupLoginPage = new SignupLoginPage (page);
        const accountCreationPage = new AccountCreationPage (page);
        await shopHomePage.goto();

        await shopHomePage.assertCookieModalWindow();
        await shopHomePage.clickConsentButton();
        await shopHomePage.clickSignupLoginButton();

        await signupLoginPage.goto();
        await signupLoginPage.assertNavigatedOnLoginPage();
        await signupLoginPage.signup(user.username, user.email);

        await accountCreationPage.assertNavigatedOnCreationPage();
        await accountCreationPage.fillAccountCreationForm(user.password, user.firstName, user.lastName, user.address, user.state, user.city, user.zipCode, user.mobileNumber);
        await accountCreationPage.clickCreateAccountButton();
        await accountCreationPage.assertAccountCreated();
        await accountCreationPage.clickContinueButton(); 
        
        await shopHomePage.assertLoggedAsItem();

        

        });

        test ('assert user can add product to cart and  checkout', async ({page}) =>{

        const productsPage = new ProductsPage (page);
        const cartPage = new CartPage (page);
        const checkoutPage = new CheckoutPage (page);
        const paymentPage = new PaymentPage (page);
        const paymentConfirmationPage = new PaymentConfirmationPage (page);
        const user = generateUser();
        const paymentDetails = generatePaymentDetails();

        await productsPage.goto();
        await productsPage.getProductIntoView();
        await productsPage.getProductOverlay();
        await productsPage.assertProductOverlayVisible();
        await productsPage.assertAddButtonVisible();
        await productsPage.clickAddButton();
        await productsPage.clickViewCart();

        await cartPage.assertNavigationOnCartPage();
        await cartPage.clickProceedToCheckoutButton();
        await cartPage.assertNavigatedOnCheckoutPage();

        await checkoutPage.assertNavigatedOnCheckoutPage();
        await checkoutPage.assertDeliveryAddress(user.address, user.city, user.state, user.country, user.mobileNumber);
        await checkoutPage.clickPlaceOrderButton();

            
        await paymentPage.assertNavigatedOnPaymentPage();
        await paymentPage.fillPaymentForm(paymentDetails.nameOnCard, paymentDetails.cardNumber, paymentDetails.cvc, paymentDetails.expirationMonth, paymentDetails.expirationYear);
        await paymentPage.clickPayAndConfirmOrderButton();

        await paymentConfirmationPage.assertNavigatedOnPaymentConfirmationPage();

        

        });


       
    });
