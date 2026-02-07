import { Page, expect, Locator } from '@playwright/test';

export class CheckoutPage {
    private readonly page: Page;
    
    // Locators
    private readonly radioGuest: Locator;
    private readonly btnContinue: Locator;
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtAddress1: Locator;
    private readonly txtAddress2: Locator;
    private readonly txtCity: Locator;
    private readonly txtPin: Locator;
    private readonly drpCountry: Locator;
    private readonly drpState: Locator;
    private readonly btnContinueBillingAddress: Locator;
    private readonly btnContinueDeliveryAddress: Locator;
    private readonly txtDeliveryMethod: Locator;
    private readonly btnContinueShippingAddress: Locator;
    private readonly chkboxTerms: Locator;
    private readonly btnContinuePaymentMethod: Locator;
    private readonly lblTotalPrice: Locator;
    private readonly btnConfOrder: Locator;
    private readonly lblOrderConMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Initialize locators with CSS selectors
        this.radioGuest = page.locator('input[value="guest"]');
        this.btnContinue = page.locator('#button-account');
        this.txtFirstName = page.locator('#input-payment-firstname');
        this.txtLastName = page.locator('#input-payment-lastname');
        this.txtAddress1 = page.locator('#input-payment-address-1');
        this.txtAddress2 = page.locator('#input-payment-address-2');
        this.txtCity = page.locator('#input-payment-city');
        this.txtPin = page.locator('#input-payment-postcode');
        this.drpCountry = page.locator('#input-payment-country');
        this.drpState = page.locator('#input-payment-zone');
        this.btnContinueBillingAddress = page.locator('#button-payment-address');
        this.btnContinueDeliveryAddress = page.locator('#button-shipping-address');
        this.txtDeliveryMethod = page.locator('textarea[name="comment"]');
        this.btnContinueShippingAddress = page.locator('#button-shipping-method');
        this.chkboxTerms = page.locator('input[name="agree"]');
        this.btnContinuePaymentMethod = page.locator('#button-payment-method');
        this.lblTotalPrice = page.locator('strong:has-text("Total:") + td');
        this.btnConfOrder = page.locator('#button-confirm');
        this.lblOrderConMsg = page.locator('#content h1');
    }

    // Check if checkout page exists
    async isCheckoutPageExists() {
        try {
            await expect(this.page).toHaveTitle("Checkout");
            return true;
        } catch (error) {
            return false;
        }
    }
    
    // Choose checkout option
    async chooseCheckoutOption(checkOutOption: string){
        try{
        if (checkOutOption === "Guest Checkout") {
            await this.radioGuest.click();
        }
        }catch(error)
        {
            console.log(`Exception occurred while choosing checkout option: ${error}`);
            throw(error);
        }
    }

    // Click on continue button
    async clickOnContinue(){
        try{
        await this.btnContinue.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking continue button: ${error}`);
            throw(error);
        }
    }

    // Form field methods
    async setFirstName(firstName: string){
        try{
        await this.txtFirstName.fill(firstName);
        }catch(error)
        {
            console.log(`Exception occurred while setting first name: ${error}`);
            throw(error);
        }
    }

    async setLastName(lastName: string){
        try{
        await this.txtLastName.fill(lastName);
        }catch(error)
        {
            console.log(`Exception occurred while setting last name: ${error}`);
            throw(error);
        }
    }

    async setAddress1(address1: string) {
        try{
        await this.txtAddress1.fill(address1);
        }catch(error)
        {
            console.log(`Exception occurred while setting address 1: ${error}`);
            throw(error);
        }
    }

    async setAddress2(address2: string){
        try{
        await this.txtAddress2.fill(address2);
        }catch(error)
        {
            console.log(`Exception occurred while setting address 2: ${error}`);
            throw(error);
        }

    }

    async setCity(city: string){
        try{
        await this.txtCity.fill(city);
        }catch(error)
        {
            console.log(`Exception occurred while setting city: ${error}`);
            throw(error);
        }
    }

    async setPin(pin: string){
        try{
        await this.txtPin.fill(pin);
        }catch(error)
        {
            console.log(`Exception occurred while setting pin: ${error}`);
            throw(error);
        }
    }

    async setCountry(country: string){
        try{ 
        await this.drpCountry.selectOption({ label: country });
        }catch(error)
        {
            console.log(`Exception occurred while setting country: ${error}`);
            throw(error);
        }
    }

    async setState(state: string){
        try{
        await this.drpState.selectOption({ label: state });
        }catch(error)
        {
            console.log(`Exception occurred while setting state: ${error}`);
            throw(error);
        }
    }

    // Continue button methods
    async clickOnContinueAfterBillingAddress() {
        try{
        await this.btnContinueBillingAddress.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking continue after billing address: ${error}`);
            throw(error);
        }
    }

    async clickOnContinueAfterDeliveryAddress() {
        try{
        await this.btnContinueDeliveryAddress.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking continue after delivery address: ${error}`);
            throw(error);
        }
    }

    // Delivery method
    async setDeliveryMethodComment(deliveryMsg: string) {
        try{
        await this.txtDeliveryMethod.fill(deliveryMsg);
        }catch(error)
        {
            console.log(`Exception occurred while setting delivery method comment: ${error}`);
            throw(error);
        }
    }

    async clickOnContinueAfterDeliveryMethod() {
        try{
        await this.btnContinueShippingAddress.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking continue after delivery method: ${error}`);
            throw(error);
        }
    }

    // Terms and conditions
    async selectTermsAndConditions() {
        try{
        await this.chkboxTerms.check();
        }catch(error)
        {
            console.log(`Exception occurred while selecting Terms and Conditions: ${error}`);
            throw(error);
        }
    }

    async clickOnContinueAfterPaymentMethod() {
        try{
        await this.btnContinuePaymentMethod.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking Continue after Payment Method: ${error}`);
            throw(error);
        }
    }

    // Order confirmation
    async getTotalPriceBeforeConfOrder() {
        try{
            return await this.lblTotalPrice.textContent();
        }catch(error)
        {
            console.log(`Exception occurred while getting total price: ${error}`);
            throw(error);
        }
    }

    async clickOnConfirmOrder() {
        try{
        await this.btnConfOrder.click();
        }catch(error)
        {
            console.log(`Exception occurred while clicking on Confirm Order: ${error}`);
            throw(error);
        }
    }

    async isOrderPlaced() {
        try {
            // Handle alert if present
            if (this.page.on('dialog', dialog => dialog.accept())) {
                await this.page.waitForEvent('dialog');
            }
            
            await expect(this.lblOrderConMsg).toHaveText("Your order has been placed!");
            return true;
        } catch (error) {
            console.log(`Error verifying order placement: ${error}`);
            return false;
        }
    }
}