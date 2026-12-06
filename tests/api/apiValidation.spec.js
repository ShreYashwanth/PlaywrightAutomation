const { test, expect } = require ('@playwright/test');
test('Verify GET API response', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
});
test('Verify POST api response', async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', 
        {
            data: {
                title: 'Playwright Automation',
                body: 'Testing POST API',
                userId: 1
            }
        }
    );
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody.title).toBe('Playwright Automation');
    expect(responseBody.body).toBe('Testing POST API');
    expect(responseBody.userId).toBe(1);
});