import { Page } from '@playwright/test' 

export class CheckoutPage {
    private page: Page;

    constructor (page:Page) {
        this.page = page;
    }

    async personalInfo(firstName: string, lastName: string, zip: string){
        await this.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
        await this.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
        await this.page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill(zip);
        await this.page.locator('[data-test="continue"]').click();

    }


} 