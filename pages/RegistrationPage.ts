import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../constants/routes';
import { Gender, Occupation, RegistrationData } from '../testData/registration.types';

// Page Object for https://rahulshettyacademy.com/client/#/auth/register
//
// Locator notes (verified via live accessibility snapshot):
// - firstName, lastName, email, phone, password have no <label for="">; their accessible
//   name is derived from the placeholder text, including the site's own "Passsword" typo.
// - confirmPassword IS backed by a real label, so its accessible name ("Confirm Password")
//   differs from its placeholder attribute ("Confirm Passsword").
// - occupation (combobox) and the terms checkbox have no accessible name and are unique
//   on the page, so they're targeted by role alone.
export class RegistrationPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly occupationDropdown: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly registerButton: Locator;
  readonly loginHereLink: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
    this.phoneNumberInput = page.getByRole('textbox', { name: 'enter your number' });
    this.occupationDropdown = page.getByRole('combobox');
    this.passwordInput = page.getByRole('textbox', { name: 'Passsword', exact: true });
    this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password', exact: true });
    this.termsCheckbox = page.getByRole('checkbox');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.loginHereLink = page.getByRole('link', { name: 'Login here' });
  }

  private genderRadio(gender: Gender): Locator {
    return this.page.locator(
        `input[formcontrolname="gender"][value="${gender}"]`
    );
}

  async open(): Promise<void> {
    await this.navigate(ROUTES.REGISTER);
  }

  async enterFirstName(firstName: string): Promise<void> {
    await this.fillField(this.firstNameInput, firstName);
  }

  async enterLastName(lastName: string): Promise<void> {
    await this.fillField(this.lastNameInput, lastName);
  }

  async enterEmail(email: string): Promise<void> {
    await this.fillField(this.emailInput, email);
  }

  async enterPhoneNumber(phoneNumber: string): Promise<void> {
    await this.fillField(this.phoneNumberInput, phoneNumber);
  }

  async fillPersonalDetails(firstName: string, lastName: string, email: string, phoneNumber: string): Promise<void> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterEmail(email);
    await this.enterPhoneNumber(phoneNumber);
  }

  async selectOccupation(occupation: Occupation): Promise<void> {
    await this.selectDropdownOption(this.occupationDropdown, occupation);
  }

  async selectGender(gender: Gender): Promise<void> {
    await this.genderRadio(gender).check();
}

  async setPassword(password: string, confirmPassword: string): Promise<void> {
    await this.fillField(this.passwordInput, password);
    await this.fillField(this.confirmPasswordInput, confirmPassword);
  }

  async setAcceptTerms(shouldAccept: boolean): Promise<void> {
    await this.setCheckbox(this.termsCheckbox, shouldAccept);
  }

  async submit(): Promise<void> {
    await this.clickElement(this.registerButton);
  }

  async isRegisterButtonEnabled(): Promise<boolean> {
    return this.registerButton.isEnabled();
  }

  async navigateToLogin(): Promise<void> {
    await this.clickElement(this.loginHereLink);
  }

  // High-level workflow composing the field-level actions above.
  async registerNewUser(data: RegistrationData): Promise<void> {
    await this.fillPersonalDetails(data.firstName, data.lastName, data.email, data.phoneNumber);
    await this.selectOccupation(data.occupation);
    await this.selectGender(data.gender);
    await this.setPassword(data.password, data.confirmPassword);
    await this.setAcceptTerms(data.acceptTerms);
    await this.submit();
  }
}
