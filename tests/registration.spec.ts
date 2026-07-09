import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { RegistrationData } from '../testData/registration.types';

test.describe('Registration page', () => {
  test('user can fill and submit the registration form', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const data: RegistrationData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      phoneNumber: '9876543210',
      occupation: 'Engineer',
      gender: 'Male',
      password: 'Passw0rd!',
      confirmPassword: 'Passw0rd!',
      acceptTerms: true,
    };

    await registrationPage.open();
    await registrationPage.registerNewUser(data);

    await expect(registrationPage.registerButton).toBeVisible();
  });
});
