export type Gender = 'Male' | 'Female';

export type Occupation = 'Doctor' | 'Student' | 'Engineer' | 'Scientist';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  occupation: Occupation;
  gender: Gender;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}
