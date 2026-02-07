import { IWorldOptions, World, setWorldConstructor } from "@cucumber/cucumber";
import { PageManager } from "../pages/base/PageManager";
import { BasePage } from "../pages/base/BasePage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { pageFixture } from "../hooks/browserContextFixture";
import { ForgotPwdPage } from "../pages/ForgotPwdPage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { ProductDisplayPage } from "../pages/ProductDisplayPage";
import { ProductComparePage } from "../pages/ProductCompare";
import { ProductPage } from "../pages/ProductPage";
import { WishListPage } from "../pages/WishListPage";


export class CucumberWorld extends World {
  
   public pageManager: PageManager;
    public basePage: BasePage;
    public homePage: HomePage;
    public loginPage: LoginPage;
    public forgotPwdPage: ForgotPwdPage;
    public registrationPage: RegistrationPage;
    public searchResultsPage: SearchResultsPage;
    public shoppingCartPage:ShoppingCartPage;
    public productDisplayPage: ProductDisplayPage;
    public productComparePage: ProductComparePage;
    public productPage: ProductPage;
    public wishListPage: WishListPage;

    //Base URL
    private url?: string;

    //{ attach, log, parameters }: IWorldOptions are required in the constructor of your CucumberWorld class to 
    //inherit functionalities from the base World class and to initialize your PageManager and BasePage.
    constructor({ attach, log, parameters, link }: IWorldOptions) {
        super({ attach, log, parameters, link }); //Pass the options to the world constructor
        this.pageManager = new PageManager(pageFixture.page); // Initialize PageManager
        this.basePage = this.pageManager.createBasePage();
        this.homePage = this.pageManager.createHomePage();
        this.loginPage = this.pageManager.createLoginPage();
        this.forgotPwdPage = this.pageManager.createForgotPwdPage();
        this.registrationPage = this.pageManager.createRegistrationPage();
        this.searchResultsPage = this.pageManager.createSearchResultsPage();
        this.shoppingCartPage=this.pageManager.createShoppingCartPage();
        this.productDisplayPage= this.pageManager.createProductDisplayPage();
        this.productComparePage= this.pageManager.createProductComparePage();
        this.productPage= this.pageManager.createProductPage();
        this.wishListPage= this.pageManager.createWishListPage();
    }

    //Setter methods for URL, first name etc:
    setUrl(url: string) {
        this.url = url;
    }

    //Getter methods for URL, first name etc:
    getURL() {
        return this.url;
    }
}

//Tells Cucumber World to use our Custom World
setWorldConstructor(CucumberWorld);
  
  
  
  
  

  
  
    /*  browser: any;
    context: any;
    page: any;

    // Page objects
    basePage: any;
    loginPage: any;
    homePage: any;
    // add others as needed

    currenturl: string = "";

    setUrl(url: string) {
        this.currenturl = url;
    }

    getURL() {
        return this.currenturl;
    }
}

setWorldConstructor(CucumberWorld);





/*export class CucumberWorld extends World {
  
    public pageManager?: PageManager;
    public basePage?: BasePage;

      //Base URL
    private currenturl?: string;

    constructor(options: any) {
    super(options);
    this.pageManager = new PageManager();
    this.basePage = this.pageManager.createBasePage();
    this.currenturl = "";    
    }

  //Setter methods for URL, first name etc:
    setUrl(url: string) {
        this.currenturl = url;
    }


    //Getter methods for URL, first name etc:
    getURL() {
        return this.currenturl;
    }

}

setWorldConstructor(CucumberWorld);*/