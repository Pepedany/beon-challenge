import { Page } from '@playwright/test' 

export class InventoryPage {
    private page: Page;

    constructor (page:Page) {
        this.page = page;
    }

    async addingItems(){
        await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await this.page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    }

    async goToCart(){
        await this.page.locator('[data-test="shopping-cart-link"]').click();

        
    }
}