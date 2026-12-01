import { expect, Page, Locator } from "@playwright/test";

export class HomePageAdmin{
    private readonly page:Page;

    // Locators props
    private readonly aUsername:Locator;
    private readonly aPassword:Locator;
    private readonly aSubmit:Locator;
    private readonly acustomerPane:Locator;
    private readonly aCustomerTable:Locator;
    //private readonly aCustomerList:Locator;


    constructor(page:Page)
    {
        this.page = page;
        this.aUsername = page.getByRole('textbox', { name: 'Username' })
        this.aPassword = page.getByRole('textbox', { name: 'Password' })
        this.aSubmit = page.getByRole('button', { name: 'Login' })
        this.acustomerPane = page.getByRole('link', { name: 'Customers ' })
        this.aCustomerTable = page.locator('//*[@id="collapse-6"]/li[1]/a');
        //this.aCustomerList = page.locator("(//tr/td)[starts-with(text(),'pavanol')]");
    }


    // Navigate to Admin URL
    async navigateToAdminPage()
    {
        await this.page.goto('http://localhost/opencart/admin/')
    }


    // Enter admin credential
    async adminCredential(adminUser:string,adminPass:string)
    {
        await this.aUsername.fill(adminUser);
        await this. aPassword.fill(adminPass);
        await this.aSubmit.click();
        await this.page.locator('#modal-security').getByRole('button').filter({ hasText: /^$/ }).click(); // pop up handle
    
    }

    // Navigatet to CustomerTable
    async navigateToCustomerTable()
    {
        await this.acustomerPane.click()
        await this.aCustomerTable.click()
    }

    async validateCreatedEmail(email:string)
    {
        this.page.locator("(//tr/td)[starts-with(text(),`${email}`)]")
    }
}
/**
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost/opencart/admin/');
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Customers ' }).click();
  await page.getByRole('link', { name: 'Customers' }).click();
  await page.getByRole('row', { name: 'Shah zad shahzad426@example.' }).getByRole('checkbox').check();
});

*/