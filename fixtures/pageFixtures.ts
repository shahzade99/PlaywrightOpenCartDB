import {test as base, expect} from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { HomePageAdmin } from '../pages/homePageAdmin';

type pageFixture = 
{
    homePage:HomePage,
    homePageAdmin: HomePageAdmin
};


export const test = base.extend<pageFixture> ({
    homePage: async ({page}, use) => {
        await use(new HomePage(page));
    },
    homePageAdmin: async ({page}, use) => {
        await use(new HomePageAdmin(page));
    }
})

export {expect} from '@playwright/test';