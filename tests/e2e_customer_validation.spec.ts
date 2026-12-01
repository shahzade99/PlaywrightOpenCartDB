
import {test, expect} from '../fixtures/pageFixtures';
import { HomePageAdmin } from '../pages/homePageAdmin';
import { executeQuery } from '../utils/dBClient';
import {Helper} from '../utils/helper';

//loading admin password from .env
import dotenv from 'dotenv';
dotenv.config();


  test('OpenCart Registration - UI+ Admin + DB Validation', async({homePage,homePageAdmin}) => {

    // fetching random registration details
    const {firstname,lastname,email,password} = Helper.getRegistrationDetails();
    //const {adminUser,adminPass} = Helper.getAdminDetails();
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || '';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';


    await test.step('1) Register new customer through frontend', async() =>{
      await homePage.navigateToURL();
      await homePage.navigateRegisterPage();
      await homePage.enterDetailsPage(firstname,lastname,email,password);
      await homePage.confirmAccountPage();
    })



    await test.step('2) Verify the customer in admin portal', async() =>{
      await homePageAdmin.navigateToAdminPage();
      await homePageAdmin.adminCredential(ADMIN_USERNAME,ADMIN_PASSWORD);
      await homePageAdmin.navigateToCustomerTable();
      await homePageAdmin.validateCreatedEmail(email)
      console.log("new created email is:", email)
    })


    await test.step('3) Verify the customer in MySQL oc_customer table', async () => {

      const response: any[] = (await executeQuery('SELECT firstname,lastname,email,status,date_added FROM oc_customer WHERE email = ?', [email])) as any[]
    
      expect(response.length).toBe(1);

      const customer = response[0];
      console.log("customer data",customer);
      expect(customer.firstname).toBe(firstname);
      expect(customer.lastname).toBe(lastname);
      expect(customer.email).toBe(email);
      expect(customer.status).toBe(1);
      expect(customer.date_added).toBeTruthy();
      
    
    })

  })


