"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import BankPicker from "@/components/ui/BankPicker";
import { useBankLogos } from "@/store/hooks/useBankLogos";
import {
  useResolveBankAccountMutation,
  useUploadKycMutation,
} from "@/store/api/kycApi";
import { useAppSelector } from "@/store/hooks/useSelector";
import { getApiErrorMessage } from "@/lib/errors";
import Link from "next/link";
import type {
  KycErrors,
  KycField,
  KycFormValues,
  KycIdType,
} from "@/types/kyc";
import {
  ACCOUNT_NUMBER_LENGTH,
  ID_NUMBER_LENGTH,
  toKycPayload,
  validateKycForm,
} from "@/validation/kyc";
import OpenCreateRequestButton from "./OpenCreateRequestButton";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { setWallet } from "@/store/slices/sessionSlice";

const INITIAL_VALUES: KycFormValues = {
  firstname: "",
  lastname: "",
  idType: "NIN",
  idNumber: "",
  bankCode: "",
  accountNumber: "",
  accountName: "",
  bankName: "",
  consent: false,
};

const ID_OPTIONS: {
  value: KycIdType;
  label: string;
  hint: string;
}[] = [
  {
    value: "NIN",
    label: "National ID number",
    hint: "Your 11-digit National Identification Number.",
  },
  {
    value: "BVN",
    label: "Bank Verification Number",
    hint: "Your 11-digit BVN. Dial *565*0# to get it.",
  },
];

const WHY_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Why we ask for your ID",
    body: "We verify your identity as part of securing your PayGrid account.",
  },
  {
    icon: Landmark,
    title: "Your payout account",
    body: "We confirm your bank details so your account information is accurate.",
  },
  {
    icon: BadgeCheck,
    title: "Only once",
    body: "You only need to complete this verification once.",
  },
];

const Section = ({
  step,
  title,
  description,
  children,
}: {
  step: number;
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-2xl border border-deep-teal/10 bg-white p-5 shadow-xs sm:p-6">
    <div className="mb-5 flex items-start gap-3">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-deep-teal font-mono text-xs font-bold text-warm-ivory"
      >
        {step}
      </span>

      <div>
        <h2 className="font-heading text-base font-semibold tracking-tight text-deep-teal">
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-charcoal/70">{description}</p>
      </div>
    </div>

    <div className="space-y-4">{children}</div>
  </section>
);

export default function VerificationView() {
  const user = useAppSelector((state) => state.session.user);
  const wallet = useAppSelector((state) => state.session.wallet);

  const dispatch = useAppDispatch();

  const [uploadKyc, { isLoading: isSubmitting }] = useUploadKycMutation();

  const [resolveBankAccount, { isLoading: isResolving }] =
    useResolveBankAccountMutation();

  const logos = useBankLogos();

  const [formData, setFormData] = useState<KycFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<KycErrors>({});
  const [touched, setTouched] = useState<Partial<Record<KycField, boolean>>>(
    {},
  );
  const [isAccountResolved, setIsAccountResolved] = useState(false);
  const [accountResolutionError, setAccountResolutionError] = useState("");
  const [verifiedDetails, setVerifiedDetails] = useState<KycFormValues | null>(
    null,
  );

  // Prevent an older lookup from updating newer account details.
  const resolutionRequestId = useRef(0);

  const selectedIdOption =
    ID_OPTIONS.find((option) => option.value === formData.idType) ??
    ID_OPTIONS[0];

  const revalidate = (values: KycFormValues, field: KycField) => {
    const next = validateKycForm(values);

    setErrors((prev) => ({
      ...prev,
      [field]: next[field as keyof KycErrors],
      form: undefined,
    }));
  };

  const handleChange = <K extends KycField>(
    field: K,
    value: KycFormValues[K],
  ) => {
    const updated = { ...formData, [field]: value };

    setFormData(updated);

    if (touched[field] || errors[field as keyof KycErrors]) {
      revalidate(updated, field);
    }

    if (field === "idType" && (touched.idNumber || errors.idNumber)) {
      revalidate(updated, "idNumber");
    }
  };

  const handleBlur = (field: KycField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    revalidate(formData, field);
  };

  const handleDigits = (
    field: "idNumber" | "accountNumber",
    value: string,
    max: number,
  ) => {
    handleChange(field, value.replace(/\D/g, "").slice(0, max));
  };

  const clearAccountResolution = () => {
    resolutionRequestId.current += 1;

    setIsAccountResolved(false);
    setAccountResolutionError("");

    setFormData((prev) => ({
      ...prev,
      accountName: "",
      bankName: "",
    }));
  };

  const handleBankChange = (bank: { code: string; name: string }) => {
    clearAccountResolution();

    const updated = {
      ...formData,
      bankCode: bank.code,
      bankName: bank.name,
      accountName: "",
    };

    setFormData(updated);

    if (touched.bankCode || errors.bankCode) {
      revalidate(updated, "bankCode");
    }
  };

  const handleResolveAccount = useCallback(
    async (bankCode: string, accountNumber: string) => {
      const requestId = ++resolutionRequestId.current;

      setIsAccountResolved(false);
      setAccountResolutionError("");

      try {
        const response = await resolveBankAccount({
          bank: {
            bank_code: bankCode,
            account_number: accountNumber,
          },
        }).unwrap();

        const bank = response.data?.bank;

        if (
          !response.status ||
          !bank?.account_name ||
          requestId !== resolutionRequestId.current
        ) {
          return;
        }

        setFormData((prev) => {
          if (
            prev.bankCode !== bankCode ||
            prev.accountNumber !== accountNumber
          ) {
            return prev;
          }

          return {
            ...prev,
            accountName: bank.account_name,
            bankName: bank.bank_name,
            bankCode: bank.bank_code,
            accountNumber: bank.account_number,
          };
        });

        setIsAccountResolved(true);
      } catch (err) {
        if (requestId !== resolutionRequestId.current) {
          return;
        }

        setIsAccountResolved(false);

        setAccountResolutionError(
          getApiErrorMessage(
            err,
            "We couldn't resolve this bank account. Check the details and try again.",
          ),
        );
      }
    },
    [resolveBankAccount],
  );

  // Automatically resolve after the user stops typing.
  useEffect(() => {
    if (
      !formData.bankCode ||
      formData.accountNumber.length !== ACCOUNT_NUMBER_LENGTH
    ) {
      return;
    }

    if (isAccountResolved) {
      return;
    }

    const bankCode = formData.bankCode;
    const accountNumber = formData.accountNumber;

    const timeout = setTimeout(() => {
      void handleResolveAccount(bankCode, accountNumber);
    }, 500);

    return () => clearTimeout(timeout);
  }, [
    formData.bankCode,
    formData.accountNumber,
    isAccountResolved,
    handleResolveAccount,
  ]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({
      firstname: true,
      lastname: true,
      idNumber: true,
      bankCode: true,
      accountNumber: true,
      accountName: true,
      bankName: true,
      consent: true,
    });

    if (!isAccountResolved || !formData.accountName) {
      setAccountResolutionError(
        "Please resolve your bank account before submitting verification.",
      );
      return;
    }

    const nextErrors = validateKycForm(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    try {
      const response = await uploadKyc(toKycPayload(formData)).unwrap();

      dispatch(setWallet(response.wallet));

      setFormData(INITIAL_VALUES);
      setIsAccountResolved(false);
      setVerifiedDetails({
        ...formData,
        accountName: response.bank?.account_name ?? formData.accountName,
        bankName: response.bank?.bank_name ?? formData.bankName,
        bankCode: response.bank?.bank_code ?? formData.bankCode,
        accountNumber: response.bank?.account_number ?? formData.accountNumber,
      });
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't verify your details right now. Please try again.",
        ),
      });
    }
  };

  if (wallet?.kycStatus === true) {
    return (
      <div className="w-full space-y-6">
        <header className="flex flex-col gap-3 border-b border-deep-teal/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-ocean-teal uppercase">
              Account &amp; Payouts
            </span>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
              Verification
            </h1>
            <p className="mt-1 text-sm text-charcoal/70">
              Your identity and payout account.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-soft-mint/85 bg-pale-sage px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-deep-teal uppercase">
            <BadgeCheck
              aria-hidden="true"
              className="h-3.5 w-3.5 text-ocean-teal"
            />
            Verified · NGN
          </span>
        </header>

        <div className="space-y-3">
          <h2 className="font-heading text-lg font-bold tracking-tight text-deep-teal">
            Merchant Credential
          </h2>

          <section
            aria-labelledby="verified-heading"
            className="w-full overflow-hidden rounded-2xl border border-soft-mint/75 bg-warm-ivory shadow-2xs"
          >
            {/* Top Brand Accent Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-deep-teal via-ocean-teal to-soft-mint"
            />

            {/* Main Credential Row */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-soft-mint/40 bg-deep-teal text-soft-mint">
                  <BadgeCheck aria-hidden="true" className="h-6 w-6" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full border-2 border-warm-ivory bg-ocean-teal"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-ocean-teal uppercase">
                      Active Merchant Status
                    </p>
                    <span className="rounded-md border border-soft-mint/60 bg-pale-sage/60 px-2 py-0.5 font-mono text-[10px] font-medium text-deep-teal">
                      NGN Settlement
                    </span>
                  </div>

                  <h3
                    id="verified-heading"
                    className="mt-1.5 font-heading text-xl font-bold tracking-tight text-deep-teal sm:text-2xl"
                  >
                    {user?.name
                      ? `${user.name} is verified`
                      : "Your business is verified"}
                  </h3>

                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-charcoal/75">
                    Your identity and payout account are confirmed. Payouts for
                    completed orders settle automatically to the bank account
                    you added.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                <OpenCreateRequestButton
                  label="Create payment request"
                  className="w-full sm:w-auto"
                />
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-xl border border-soft-mint/80 bg-pale-sage/55 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-deep-teal transition-colors hover:bg-pale-sage"
                >
                  Back to overview
                </Link>
              </div>
            </div>

            {/* Attached 3-Item Ledger Strip */}
            <dl className="grid divide-y divide-soft-mint/50 border-t border-soft-mint/60 bg-pale-sage/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center justify-between gap-3 px-6 py-4 text-xs sm:flex-col sm:items-start sm:justify-center sm:gap-1">
                <dt className="font-medium text-charcoal/65">Identity</dt>
                <dd className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-deep-teal">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-deep-teal"
                  />
                  Confirmed
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 px-6 py-4 text-xs sm:flex-col sm:items-start sm:justify-center sm:gap-1">
                <dt className="font-medium text-charcoal/65">Payout account</dt>
                <dd className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-deep-teal">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-deep-teal"
                  />
                  Connected · NGN
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 px-6 py-4 text-xs sm:flex-col sm:items-start sm:justify-center sm:gap-1">
                <dt className="font-medium text-charcoal/65">Escrow links</dt>
                <dd className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ocean-teal">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-ocean-teal"
                  />
                  Enabled
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Toast
        open={Boolean(errors.form)}
        variant="error"
        title="Verification failed"
        message={errors.form}
        onClose={() =>
          setErrors((prev) => ({
            ...prev,
            form: undefined,
          }))
        }
      />

      <header className="border-b border-deep-teal/10 pb-6">
        <h1 className="font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
          Verification
        </h1>

        <p className="mt-1 text-sm text-charcoal/70">
          Confirm who you are and where your payouts should go.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <fieldset
            disabled={isSubmitting || isResolving}
            className="min-w-0 space-y-6"
          >
            <Section
              step={1}
              title="Your identity"
              description="Use the details exactly as they appear on your ID."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="kyc-firstname"
                  name="firstname"
                  type="text"
                  label="First name"
                  autoComplete="given-name"
                  value={formData.firstname}
                  error={errors.firstname}
                  onBlur={() => handleBlur("firstname")}
                  onChange={(e) => handleChange("firstname", e.target.value)}
                  placeholder="Chinedu"
                />

                <Input
                  id="kyc-lastname"
                  name="lastname"
                  type="text"
                  label="Last name"
                  autoComplete="family-name"
                  value={formData.lastname}
                  error={errors.lastname}
                  onBlur={() => handleBlur("lastname")}
                  onChange={(e) => handleChange("lastname", e.target.value)}
                  placeholder="Okafor"
                />
              </div>

              <div>
                <p
                  id="kyc-id-type-label"
                  className="block text-sm font-medium text-charcoal"
                >
                  ID type
                </p>

                <div
                  role="radiogroup"
                  aria-labelledby="kyc-id-type-label"
                  className="mt-1.5 grid grid-cols-2 gap-2"
                >
                  {ID_OPTIONS.map((option) => {
                    const active = formData.idType === option.value;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handleChange("idType", option.value)}
                        className={`rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal ${
                          active
                            ? "border-deep-teal bg-pale-sage"
                            : "border-soft-mint/60 bg-warm-ivory hover:border-ocean-teal"
                        }`}
                      >
                        <span className="block text-sm font-bold text-deep-teal">
                          {option.value}
                        </span>

                        <span className="block text-xs text-charcoal/65">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Input
                id="kyc-id-number"
                name="idNumber"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                label={`${formData.idType} number`}
                hint={selectedIdOption.hint}
                value={formData.idNumber}
                maxLength={ID_NUMBER_LENGTH}
                error={errors.idNumber}
                onBlur={() => handleBlur("idNumber")}
                onChange={(e) =>
                  handleDigits("idNumber", e.target.value, ID_NUMBER_LENGTH)
                }
                placeholder="12345678901"
              />
            </Section>

            <Section
              step={2}
              title="Payout account"
              description="Confirm the bank account details you want associated with your PayGrid account."
            >
              <BankPicker
                id="kyc-bank"
                label="Bank"
                value={formData.bankCode}
                error={errors.bankCode}
                logos={logos}
                onBlur={() => handleBlur("bankCode")}
                onChange={handleBankChange}
              />

              <Input
                id="kyc-account-number"
                name="accountNumber"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                label="Account number"
                hint="Your 10-digit account number."
                value={formData.accountNumber}
                maxLength={ACCOUNT_NUMBER_LENGTH}
                error={errors.accountNumber}
                onBlur={() => handleBlur("accountNumber")}
                onChange={(e) => {
                  const value = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, ACCOUNT_NUMBER_LENGTH);

                  clearAccountResolution();

                  handleDigits("accountNumber", value, ACCOUNT_NUMBER_LENGTH);
                }}
                placeholder="0123456789"
              />

              <div className="space-y-3">
                <div className="rounded-xl border border-deep-teal/10 bg-pale-sage/40 p-4">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-deep-teal">
                      Resolved bank details
                    </p>

                    {isAccountResolved && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-soft-mint/50 px-2.5 py-1 text-xs font-semibold text-deep-teal">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        Verified
                      </span>
                    )}

                    {isResolving && (
                      <span className="text-xs font-medium text-ocean-teal">
                        Resolving...
                      </span>
                    )}
                  </div>

                  {isAccountResolved ? (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-charcoal/55">Account name</p>
                        <p className="mt-0.5 font-semibold text-deep-teal">
                          {formData.accountName}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-charcoal/55">Bank name</p>
                          <p className="mt-0.5 text-sm font-medium text-charcoal">
                            {formData.bankName}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-charcoal/55">Bank code</p>
                          <p className="mt-0.5 font-mono text-sm font-medium text-charcoal">
                            {formData.bankCode}
                          </p>
                        </div>

                        <div className="col-span-2">
                          <p className="text-xs text-charcoal/55">
                            Account number
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-medium text-charcoal">
                            {formData.accountNumber}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-charcoal/60">
                      {isResolving
                        ? "We're retrieving your registered bank details."
                        : "Select your bank and enter your account number. Your bank details will appear here automatically."}
                    </p>
                  )}
                </div>

                {accountResolutionError && (
                  <p role="alert" className="text-xs font-medium text-error">
                    {accountResolutionError}
                  </p>
                )}
              </div>
            </Section>

            <div>
              <label className="inline-flex cursor-pointer select-none items-start gap-2.5 text-sm text-charcoal/80">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => handleChange("consent", e.target.checked)}
                  onBlur={() => handleBlur("consent")}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-soft-mint accent-deep-teal focus:ring-2 focus:ring-soft-mint/40"
                />

                <span>
                  I agree that PayGrid can verify my identity and bank details
                  with licensed verification providers.
                </span>
              </label>

              {errors.consent && (
                <p className="mt-1.5 text-xs font-medium text-error">
                  {errors.consent}
                </p>
              )}
            </div>
          </fieldset>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={isSubmitting}
              loadingText="Verifying..."
              disabled={
                isResolving || !isAccountResolved || !formData.accountName
              }
              className="w-full sm:w-auto"
            >
              Verify my account
            </Button>

            <p className="text-xs text-charcoal/60">
              Your details are used for account verification.
            </p>
          </div>
        </form>

        <aside
          aria-label="About verification"
          className="space-y-3 lg:sticky lg:top-6"
        >
          {WHY_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-deep-teal/10 bg-pale-sage/60 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-deep-teal text-warm-ivory">
                  <Icon className="h-4 w-4" />
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-deep-teal">
                    {item.title}
                  </h3>

                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
