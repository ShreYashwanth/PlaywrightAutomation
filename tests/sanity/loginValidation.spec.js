const { test, expect } = require('../../fixtures/testfixtures');
test('verify error message for invalid login', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.login('wrong_user', 'wrong_password');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
});