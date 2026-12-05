"use client";

import React, { useState } from "react";
import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import ButtonLink from "@/components/ui/ButtonLink";
import Toast from "@/components/ui/Toast";
import BankPicker from "@/components/ui/BankPicker";
// import { useBankLogos } from "@/hooks/useBankLogos";
import {useBankLogos} from "@/store/hooks/useBankLogos";
import { useUploadKycMutation } from "@/store/api/kycApi";
import { useAppSelector } from "@/store/hooks/useSelector";
import { getApiErrorMessage } from "@/lib/errors";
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

const INITIAL_VALUES: KycFormValues = {
  firstname: "",
  lastname: "",
  idType: "NIN",
  idNumber: "",
  bankCode: "",
  accountNumber: "",
  accountName: "",
  consent: false,
};

const ID_OPTIONS: { value: KycIdType; label: string; hint: string }[] = [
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
    body: "We confirm who is receiving money before we send any payout.",
  },
  {
    icon: Landmark,
    title: "Where your money goes",
    body: "Payouts for completed orders are sent to the bank account you add here.",
  },
  {
    icon: BadgeCheck,
    title: "Only once",
    body: "You only need to do this one time. It takes about two minutes.",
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
  const [uploadKyc, { isLoading: isSubmitting }] = useUploadKycMutation();
  const logos = useBankLogos();

  const [formData, setFormData] = useState<KycFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<KycErrors>({});
  const [touched, setTouched] = useState<Partial<Record<KycField, boolean>>>(
    {}
  );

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
    value: KycFormValues[K]
  ) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (touched[field] || errors[field as keyof KycErrors])
      revalidate(updated, field);

    // The ID number message depends on whether NIN or BVN is chosen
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
    max: number
  ) => {
    handleChange(field, value.replace(/\D/g, "").slice(0, max));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({
      firstname: true,
      lastname: true,
      idNumber: true,
      bankCode: true,
      accountNumber: true,
      accountName: true,
      consent: true,
    });

    const nextErrors = validateKycForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});

        try {
      const payload = toKycPayload(formData);
      console.log("KYC payload:", JSON.stringify(payload, null, 2));
      await uploadKyc(payload).unwrap();
      // Clear sensitive values from memory once submitted
      setFormData(INITIAL_VALUES);
    } catch (err) {
      console.log("KYC error:", err);
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't verify your details right now. Please try again."
        ),
      });
    }
  };

  // ---------- Already verified ----------
  if (user?.isKycComplete) {
    return (
      <div className="space-y-8">
        <header className="border-b border-deep-teal/10 pb-6">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
            Verification
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Your identity and payout account.
          </p>
        </header>

        <section className="max-w-xl rounded-2xl border border-deep-teal/10 bg-white p-6 shadow-xs sm:p-8">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-deep-teal text-warm-ivory"
          >
            <BadgeCheck className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-heading text-xl font-semibold tracking-tight text-deep-teal">
            Your business is verified
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
            Your identity and payout account are confirmed. Payouts for
            completed orders will be sent to the bank account you added.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/dashboard" className="justify-center">
              Back to overview
            </ButtonLink>
            <ButtonLink
              href="/dashboard/payment-requests/new"
              variant="secondary"
              className="justify-center"
            >
              Create payment request
            </ButtonLink>
          </div>
        </section>
      </div>
    );
  }

  // ---------- Verification form ----------
  return (
    <div className="space-y-8">
      <Toast
        open={Boolean(errors.form)}
        variant="error"
        title="Verification failed"
        message={errors.form}
        onClose={() => setErrors((prev) => ({ ...prev, form: undefined }))}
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
          <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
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
              description="This is where we send your money after each completed order."
            >
              <BankPicker
                id="kyc-bank"
                label="Bank"
                value={formData.bankCode}
                error={errors.bankCode}
                logos={logos}
                onBlur={() => handleBlur("bankCode")}
                onChange={(code) => handleChange("bankCode", code)}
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
                onChange={(e) =>
                  handleDigits(
                    "accountNumber",
                    e.target.value,
                    ACCOUNT_NUMBER_LENGTH
                  )
                }
                placeholder="0123456789"
              />

              <Input
                id="kyc-account-name"
                name="accountName"
                type="text"
                autoComplete="off"
                label="Account name"
                hint="Exactly as it appears on your bank account."
                value={formData.accountName}
                error={errors.accountName}
                onBlur={() => handleBlur("accountName")}
                onChange={(e) => handleChange("accountName", e.target.value)}
                placeholder="Chinedu Okafor"
              />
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
                  I agree that Paygrid can verify my identity and bank details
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
              className="w-full sm:w-auto"
            >
              Verify my account
            </Button>
            <p className="text-xs text-charcoal/60">
              Your details are used only for verification and payouts.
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
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-deep-teal text-warm-ivory"
                >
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