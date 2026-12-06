//Smoke test for successful login
const { test, expect } = require('../../fixtures/testfixtures');
const loginData = require ('../../test-data/loginData');
test('verify successful login - Smoke Test', async ({loginPage, page}) => {
    await loginPage.navigate();
    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
});


