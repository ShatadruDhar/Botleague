export interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

const NAME_REGEX = /^[a-zA-Z\s'-]{2,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s+()-]{10,}$/;

export function validateSignupForm(data: {
  name: string;
  phone: string;
  email: string;
}): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (!NAME_REGEX.test(data.name.trim())) {
    errors.name = 'Name can only contain letters, hyphens, and apostrophes.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone is required.';
  } else if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
}
