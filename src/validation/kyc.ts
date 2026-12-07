import { BANKS } from "@/config/banks";
import type { KycErrors, KycFormValues, KycUploadPayload } from "@/types/kyc";

export const ID_NUMBER_LENGTH = 11;
export const ACCOUNT_NUMBER_LENGTH = 10;

const NAME_REGEX = /^\p{L}[\p{L}\s'’.-]*$/u;

export function validateKycForm(values: KycFormValues): KycErrors {
  const errors: KycErrors = {};

  const firstname = values.firstname.trim();
  const lastname = values.lastname.trim();
  const accountName = values.accountName.trim();

  if (!firstname) errors.firstname = "First name is required.";
  else if (firstname.length < 2 || !NAME_REGEX.test(firstname))
    errors.firstname = "Enter your first name as it appears on your ID.";

  if (!lastname) errors.lastname = "Last name is required.";
  else if (lastname.length < 2 || !NAME_REGEX.test(lastname))
    errors.lastname = "Enter your last name as it appears on your ID.";

  if (!values.idNumber) errors.idNumber = `${values.idType} is required.`;
  else if (!new RegExp(`^\\d{${ID_NUMBER_LENGTH}}$`).test(values.idNumber))
    errors.idNumber = `${values.idType} must be exactly ${ID_NUMBER_LENGTH} digits.`;

  if (!values.bankCode) errors.bankCode = "Choose your bank.";
  else if (!BANKS.some((bank) => bank.code === values.bankCode))
    errors.bankCode = "Choose a bank from the list.";

  if (!values.accountNumber)
    errors.accountNumber = "Account number is required.";
  else if (
    !new RegExp(`^\\d{${ACCOUNT_NUMBER_LENGTH}}$`).test(values.accountNumber)
  )
    errors.accountNumber = `Account number must be exactly ${ACCOUNT_NUMBER_LENGTH} digits.`;

  if (!accountName) errors.accountName = "Account name is required.";
  else if (accountName.length < 3)
    errors.accountName = "Enter the full account name.";

  if (!values.consent)
    errors.consent = "You need to agree before we can verify you.";

  return errors;
}

export function toKycPayload(values: KycFormValues): KycUploadPayload {
  return {
    firstname: values.firstname.trim(),
    lastname: values.lastname.trim(),
    kyc: {
      id: values.idNumber,
      type: values.idType,
      verification_consent: values.consent,
    },
    bank: {
      bank_name: values.bankName.trim(),
      account_name: values.accountName.trim(),
      account_number: values.accountNumber,
      bank_code: values.bankCode,
    },
  };
}
