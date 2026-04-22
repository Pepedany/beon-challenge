import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.beforeEach(async ({page}) => {
    const loginPage = new LoginPage (page);

    await loginPage.goto();
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory/);
})

test('Full checkout flow', async ({page}) => {

    //adding items to cart

    const inventoryPage = new InventoryPage(page);
    
    await inventoryPage.addingItems();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart/);
    
    
    //validating number of items
    const items = page.locator('[data-test="inventory-item"]');
    const count = await items.count();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(String(count));
    await page.getByText('Checkout').click(); //Changed this locator to a better/stable one
    
    //validating checkout stage 1
    
    await expect(page).toHaveURL(/checkout-step-one/);


    //entering data on checkout stage 1
    const personalData = new CheckoutPage(page)

    await personalData.personalInfo('Daniel', 'AC', '123');

    
    //validating checkout stage 2
    await expect(page).toHaveURL(/checkout-step-two/);
    await page.getByRole('button', { name: 'Finish' }).click()
    
    //validating success message
    await expect(page.getByText(/Thank you/)).toBeVisible();


})  
