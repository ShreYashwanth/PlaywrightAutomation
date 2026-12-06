const { test, expect } = require ('../../fixtures/testfixtures');
test('verify products are displayed after login', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.getByText('Products')).toBeVisible();
});