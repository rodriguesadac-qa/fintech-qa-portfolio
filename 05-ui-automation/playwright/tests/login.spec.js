import { test, expect } from '@playwright/test';

const URL = 'https://www.qapractice.com/practice-login-form';

test('valid credentials sign the user in, then out', async ({ page }) => {
  await page.goto(URL);

  await page.getByTestId('login-email').fill('user@premiumbank.com');
  await page.getByTestId('login-password').fill('Bank@123');
  await page.getByTestId('login-submit').click();

  // While the request is "in flight" the button is busy and disabled
  await expect(page.getByTestId('login-submit')).toHaveText('Signing in…');
  await expect(page.getByTestId('login-submit')).toBeDisabled();

  // Auto-retrying assertions wait for the signed-in view
  await expect(page.getByTestId('login-success')).toContainText('Login Successful');
  await expect(page.getByTestId('login-account-email')).toHaveText('user@premiumbank.com');

  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByTestId('login-signed-out')).toHaveText('You have been signed out.');
  await expect(page.getByTestId('login-email')).toBeEmpty();
});

test('invalid credentials show an error and the attempts left', async ({ page }) => {
  await page.goto(URL);

  await page.getByTestId('login-email').fill('wrong@example.com');
  await page.getByTestId('login-password').fill('nope');
  await page.getByTestId('login-submit').click();

  await expect(page.getByTestId('login-error')).toContainText('Invalid email id and password');
  await expect(page.getByTestId('login-attempts')).toHaveText('2 attempts left before your account is locked.');
  await expect(page.getByTestId('login-password')).toBeEmpty();
});

test('submitting empty fields is rejected', async ({ page }) => {
  await page.goto(URL);
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('login-error')).toContainText('required');
  await expect(page.getByTestId('login-email')).toHaveClass(/is-invalid/);
});

test('three wrong passwords lock the form for 30 seconds', async ({ page }) => {
  // Control the clock so the test doesn't really wait 30 seconds
  await page.clock.install();
  await page.goto(URL);

  const email = page.getByTestId('login-email');
  const password = page.getByTestId('login-password');
  const submit = page.getByTestId('login-submit');

  for (const left of ['2 attempts left', '1 attempt left']) {
    await email.fill('user@premiumbank.com');
    await password.fill('wrong-password');
    await submit.click();
    await expect(page.getByTestId('login-attempts')).toContainText(left);
  }
  await password.fill('wrong-password');
  await submit.click();

  await expect(page.getByTestId('login-error')).toContainText('Too many failed attempts');
  await expect(page.getByTestId('login-lockout')).toHaveText('Try again in 0:30');
  await expect(submit).toBeDisabled();

  await page.clock.fastForward(30000);
  await expect(page.getByTestId('login-lockout')).toBeHidden();
  await expect(submit).toBeEnabled();
});

test('the password can be shown and hidden', async ({ page }) => {
  await page.goto(URL);
  const password = page.getByTestId('login-password');
  await password.fill('Bank@123');
  await expect(password).toHaveAttribute('type', 'password');

  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Hide password' }).click();
  await expect(password).toHaveAttribute('type', 'password');
});