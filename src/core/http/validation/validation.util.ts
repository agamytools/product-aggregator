import { RegexConst } from '@app/shared/const/regex.const';

export class ValidationUtil {
  static isValidEmail(email: string): boolean {
    // Handle null, undefined, or non-string values
    if (!email) return false;

    // Handle empty string or string with only spaces
    const trimmedEmail = email.trim();
    if (trimmedEmail === '') return false;

    // Check a basic format with trimmed email
    if (!RegexConst.EMAIL_REGEX.test(trimmedEmail)) return false;

    // Additional checks
    if (trimmedEmail.length > 254) return false; // Maximum total length
    const parts = trimmedEmail.split('@');
    if (parts[0].length > 64) return false; // Maximum local part length

    return true;
  }

  static isNotEmpty(input: string): boolean {
    return input.trim().length > 0;
  }

  static isValidInternationalPhoneNumber(phone: string): boolean {
    // Matches + followed by 1-4 digits (country code) and 7-15 digits (phone number)
    const regex = /^(00)\d{1,4}\d{6,14}$/;
    return regex.test(phone);
  }
}
