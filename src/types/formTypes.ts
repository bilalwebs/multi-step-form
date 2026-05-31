export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
}

export interface AddressInfo {
  country: string;
  city: string;
  streetAddress: string;
  postalCode: string;
}

export interface AccountSetup {
  username: string;
  password: string;
  confirmPassword: string;
}

export interface FormData {
  personalInfo: PersonalInfo;
  addressInfo: AddressInfo;
  accountSetup: AccountSetup;
}

export interface StepConfig {
  id: number;
  title: string;
  subtitle: string;
}

export const STEPS: StepConfig[] = [
  { id: 1, title: 'Personal', subtitle: 'Your details' },
  { id: 2, title: 'Address', subtitle: 'Where you live' },
  { id: 3, title: 'Account', subtitle: 'Create login' },
  { id: 4, title: 'Review', subtitle: 'Confirm & submit' },
];

export type ValidationErrors = Record<string, string | undefined>;

export const DEFAULT_FORM_DATA: FormData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
  },
  addressInfo: {
    country: '',
    city: '',
    streetAddress: '',
    postalCode: '',
  },
  accountSetup: {
    username: '',
    password: '',
    confirmPassword: '',
  },
};
