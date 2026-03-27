const LoginPage = require('../../pages/loginpage');

describe ('Login tests', () => {

    beforeEach (async () => {
        // GIVEN user is on login page
        await LoginPage.openUrl();
    });

    
    it ('Input correct values', async () => {
        // WHEN user enters valid username and password
        await LoginPage.login('standard_user', 'secret_sauce');

        // THEN user should be redirected to inventory page
        const url = await browser.getUrl();
        expect(url).toContain('inventory');  
    }); 

    it ('Input incorrect values', async () => {
        // WHEN user enters incorrect password
        await LoginPage.login('standard_user', 'wrong_password');

        // THEN error message should be displayed
        await LoginPage.errorMessage.waitForDisplayed();
        
        const errorTextInccorect = await LoginPage.errorMessage.getText();
        expect(errorTextInccorect).toContain('Username and password do not match');
        
    }) 

    it ('Input empty fields', async () => {
        // WHEN user submits empty login form
        await LoginPage.login('', '');

        // THEN validation error should be displayed
        await LoginPage.errorMessage.waitForDisplayed();
        
        const errorTextEmpty = await LoginPage.errorMessage.getText();
        expect(errorTextEmpty).toContain('Username is required');
    })       
        
})