import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { pageFixture } from "../../hooks/browserContextFixture";
import { HomePage } from "../HomePage";
import { LoginPage } from "../LoginPage";
import { ForgotPwdPage } from "../ForgotPwdPage";
import { RegistrationPage } from "../RegistrationPage";
import { SearchResultsPage } from "../SearchResultsPage";
import { ShoppingCartPage } from "../ShoppingCartPage";
import { ProductDisplayPage } from "../ProductDisplayPage";
import { ProductComparePage } from "../ProductCompare";
import { ProductPage } from "../ProductPage";
import { WishListPage } from "../WishListPage";

export class PageManager {

     private page: Page;

      constructor(page: Page) {
        this.page = page;
    }

    /*get page(): Page {
        return pageFixture.page;
    }*/

    createBasePage(): BasePage {
        return new BasePage(this.page);
    }

    createHomePage() {
        return new HomePage(this.page);
    }

    createLoginPage() {
        return new LoginPage(this.page);
    }

    createForgotPwdPage() {
        return new ForgotPwdPage(this.page);
    }

    createRegistrationPage() {
        return new RegistrationPage(this.page);
    }

    createSearchResultsPage() {
        return new SearchResultsPage(this.page);
    }

    createShoppingCartPage() {
        return new ShoppingCartPage(this.page);
    }

    createProductDisplayPage() {
        return new ProductDisplayPage(this.page);
    }

    createProductComparePage() {
        return new ProductComparePage(this.page);
    }

    createProductPage() {
        return new ProductPage(this.page);
    }

    createWishListPage() {
        return new WishListPage(this.page);
    }

}