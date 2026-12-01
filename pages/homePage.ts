import { expect, Page, Locator } from "@playwright/test";

export class HomePage{
    private readonly page:Page;

    // Locators props
    private readonly myAccount:Locator;
    private readonly register:Locator;
    private readonly firstname:Locator;
    private readonly lastname:Locator;
    private readonly email:Locator;
    private readonly password:Locator;
    private readonly agree: Locator;
    private readonly submit:Locator;
    private readonly regConfirmation:Locator;
    private readonly goToHomePage:Locator;


    constructor(page:Page){
        this.page = page;
        this.myAccount = page.getByRole('button', { name: 'My Account' }) 
        this.register = page.getByRole('link', { name: 'Register' })
        this. firstname = page.getByRole('textbox', { name: '* First Name' })
        this.lastname = page.getByRole('textbox', { name: '* Last Name' })
        this.email = page.getByRole('textbox', { name: '* E-Mail' })
        this. password = page.getByRole('textbox', { name: '* Password' }) 
        this.agree = page.locator('input[name="agree"]')
        this.submit = page.getByRole('button', { name: 'Continue' })
        this.regConfirmation = page.getByRole('heading', { name: 'Your Account Has Been Created!' })
        this.goToHomePage = page.getByRole('link', { name: 'Continue' })
    }

    // Navigate to the URL
    async navigateToURL()
    {
        await this.page.goto('http://localhost/opencart/');
    }

    // Navigate to Register Page
    async navigateRegisterPage()
    {
        await this.myAccount.click();
        await this.register.click();
    }


    async enterDetailsPage(firstname:string, lastname:string,email:string,password:string)
    {
        await this.firstname.fill(firstname);
        await this.lastname.fill(lastname);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.agree.check();
        await this.submit.click();
    }


    async confirmAccountPage()
    {
        await expect(this.regConfirmation).toBeVisible();
        await this.goToHomePage.click(); 
    }
}

