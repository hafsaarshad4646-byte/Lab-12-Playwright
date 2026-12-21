const { test, expect } = require('@playwright/test');

test('Credit hour registration with valid hours', async ({ page }) => {
  await page.setContent(`
    <h2>Student Registration</h2>
    <label for="hours">Credit Hours</label>
    <input id="hours" type="number" value="15">
    <button id="register" onclick="
      const hours = Number(document.getElementById('hours').value);
      document.getElementById('result').textContent =
        hours >= 12 && hours <= 18
        ? 'Registration Accepted'
        : 'Registration Rejected';
    ">Register</button>
    <p id="result"></p>
  `);

  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.locator('#result'))
    .toHaveText('Registration Accepted');
});