export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?[0-9]{7,15}$/.test(cleaned);
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return 'Password must be at least 8 characters';
  return null;
}

export function validateConfirmPassword(password: string, confirm: string): string | null {
  if (password !== confirm) return 'Passwords do not match';
  return null;
}

export function validateRequired(value: string, fieldName: string): string | null {
  if (!value.trim()) return `${fieldName} is required`;
  return null;
}

export interface ValidationErrors {
  [key: string]: string | undefined;
}

export function validatePersonalInfo(data: { fullName: string; email: string; phone: string }): ValidationErrors {
  const errors: ValidationErrors = {};

  const nameErr = validateRequired(data.fullName, 'Full name');
  if (nameErr) errors.fullName = nameErr;

  const emailReqErr = validateRequired(data.email, 'Email');
  if (emailReqErr) {
    errors.email = emailReqErr;
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  const phoneReqErr = validateRequired(data.phone, 'Phone number');
  if (phoneReqErr) {
    errors.phone = phoneReqErr;
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  return errors;
}

export function validateAddressInfo(data: { country: string; city: string; streetAddress: string; postalCode: string }): ValidationErrors {
  const errors: ValidationErrors = {};

  const countryErr = validateRequired(data.country, 'Country');
  if (countryErr) errors.country = countryErr;

  const cityErr = validateRequired(data.city, 'City');
  if (cityErr) errors.city = cityErr;

  const streetErr = validateRequired(data.streetAddress, 'Street address');
  if (streetErr) errors.streetAddress = streetErr;

  const postalErr = validateRequired(data.postalCode, 'Postal code');
  if (postalErr) errors.postalCode = postalErr;

  return errors;
}

export function validateAccountSetup(data: { username: string; password: string; confirmPassword: string }): ValidationErrors {
  const errors: ValidationErrors = {};

  const userErr = validateRequired(data.username, 'Username');
  if (userErr) {
    errors.username = userErr;
  } else if (data.username.length < 3) {
    errors.username = 'Username must be at least 3 characters';
  }

  const passReqErr = validateRequired(data.password, 'Password');
  if (passReqErr) {
    errors.password = passReqErr;
  } else {
    const passErr = validatePassword(data.password);
    if (passErr) errors.password = passErr;
  }

  const confirmReqErr = validateRequired(data.confirmPassword, 'Confirm password');
  if (confirmReqErr) {
    errors.confirmPassword = confirmReqErr;
  } else {
    const confirmErr = validateConfirmPassword(data.password, data.confirmPassword);
    if (confirmErr) errors.confirmPassword = confirmErr;
  }

  return errors;
}

export function hasErrors(errors: ValidationErrors): boolean {
  return Object.values(errors).some((v) => v !== undefined && v !== '');
}
