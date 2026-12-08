"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  MapPin,
  Phone,
  Save,
  Store,
  Trash2,
  UserCog,
} from "lucide-react";

export type MerchantProfilePayload = {
  name: string;
  phone_number: string;
  address: string;
  profile_picture?: File | null;
};

export type ChangePasswordPayload = {
  current_password: string;
  new_password: string;
  confirm_password: string;
};

type SettingsTab = "profile" | "password";

type SettingsProps = {
  initialValues?: {
    name?: string;
    phone_number?: string;
    address?: string;
    profile_picture_url?: string | null;
  };
  onSaveProfile?: (payload: MerchantProfilePayload) => Promise<void> | void;
  onChangePassword?: (payload: ChangePasswordPayload) => Promise<void> | void;
};

const inputClass =
  "w-full rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-ocean-teal focus:bg-warm-ivory focus:outline-none";

const labelClass =
  "mb-1.5 block font-mono text-[11px] font-semibold tracking-wider text-charcoal/75 uppercase";

export default function Settings({
  initialValues,
  onSaveProfile,
  onChangePassword,
}: SettingsProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  // Profile state
  const [name, setName] = useState(initialValues?.name ?? "");
  const [phoneNumber, setPhoneNumber] = useState(
    initialValues?.phone_number ?? "",
  );
  const [address, setAddress] = useState(initialValues?.address ?? "");
  const [pictureFile, setPictureFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialValues?.profile_picture_url ?? null,
  );
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }

    const nextObjectUrl = URL.createObjectURL(file);
    setObjectUrl(nextObjectUrl);
    setPictureFile(file);
    setPreviewUrl(nextObjectUrl);
    setProfileSaved(false);
  };

  const handleRemovePicture = () => {
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      setObjectUrl(null);
    }
    setPictureFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setProfileSaved(false);
  };

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSaved(false);

    try {
      await onSaveProfile?.({
        name: name.trim(),
        phone_number: phoneNumber.trim(),
        address: address.trim(),
        profile_picture: pictureFile,
      });
      setProfileSaved(true);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSaved(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      await onChangePassword?.({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSaved(true);
    } catch (err) {
      setPasswordError(
        err instanceof Error ? err.message : "Could not update password.",
      );
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header + Tab Switcher */}
      <div className=" bg-warm-ivory p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-xl font-bold text-deep-teal sm:text-2xl">
              Settings
            </h1>
            <p className="mt-1 text-sm text-charcoal/70">
              Update your merchant profile details and account password.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Settings sections"
            className="inline-flex w-full rounded-xl border border-soft-mint/60 bg-pale-sage/65 p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              id="tab-profile"
              aria-selected={activeTab === "profile"}
              aria-controls="panel-profile"
              onClick={() => setActiveTab("profile")}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
                activeTab === "profile"
                  ? "bg-deep-teal text-warm-ivory shadow-2xs"
                  : "text-charcoal/75 hover:text-deep-teal"
              }`}
            >
              <UserCog className="h-4 w-4" aria-hidden="true" />
              <span>Profile details</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-password"
              aria-selected={activeTab === "password"}
              aria-controls="panel-password"
              onClick={() => setActiveTab("password")}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
                activeTab === "password"
                  ? "bg-deep-teal text-warm-ivory shadow-2xs"
                  : "text-charcoal/75 hover:text-deep-teal"
              }`}
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Change password</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Merchant Profile Form */}
      {activeTab === "profile" && (
        <form
          id="panel-profile"
          role="tabpanel"
          aria-labelledby="tab-profile"
          onSubmit={handleProfileSubmit}
          className="space-y-6 rounded-2xl border border-soft-mint/55 bg-warm-ivory p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-soft-mint/40 pb-3.5">
            <div>
              <h2 className="font-heading text-base font-bold text-deep-teal">
                Profile details
              </h2>
              <p className="text-xs text-charcoal/65">
                Update your profile picture, business name, phone number, and
                address.
              </p>
            </div>

            {profileSaved && (
              <div
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success-soft px-3 py-1 font-mono text-xs font-medium text-success"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Profile saved</span>
              </div>
            )}
          </div>

          {/* Profile Picture */}
          <div className="flex flex-wrap items-center gap-4 border-b border-soft-mint/40 pb-6">
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt={name || "Profile picture"}
                className="h-20 w-20 shrink-0 rounded-2xl border border-soft-mint/60 bg-pale-sage object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-soft-mint/60 bg-pale-sage text-ocean-teal"
              >
                <Store className="h-8 w-8" />
              </div>
            )}

            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-charcoal/75 uppercase">
                Profile picture
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePictureChange}
                  className="sr-only"
                  id="profilePictureInput"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/65 bg-pale-sage px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/30"
                >
                  <Camera
                    className="h-3.5 w-3.5 text-ocean-teal"
                    aria-hidden="true"
                  />
                  <span>{previewUrl ? "Change photo" : "Upload photo"}</span>
                </button>

                {previewUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePicture}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-error/25 bg-error-soft px-3 py-2 text-xs font-semibold text-error transition-colors hover:opacity-90"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Name, Phone Number, Address */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setProfileSaved(false);
                  setName(e.target.value);
                }}
                placeholder="Acme Holdings Ltd"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone_number" className={labelClass}>
                Phone number
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3.5 py-2.5 focus-within:border-ocean-teal focus-within:bg-warm-ivory">
                <Phone
                  className="h-4 w-4 shrink-0 text-ocean-teal"
                  aria-hidden="true"
                />
                <input
                  id="phone_number"
                  name="phone_number"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setProfileSaved(false);
                    setPhoneNumber(e.target.value);
                  }}
                  placeholder="08098765432"
                  className="w-full bg-transparent font-mono text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address" className={labelClass}>
                Address
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3.5 py-2.5 focus-within:border-ocean-teal focus-within:bg-warm-ivory">
                <MapPin
                  className="h-4 w-4 shrink-0 text-ocean-teal"
                  aria-hidden="true"
                />
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setProfileSaved(false);
                    setAddress(e.target.value);
                  }}
                  placeholder="24 Adeola Odeku Street, Victoria Island, Lagos"
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-deep-teal px-5 py-2.5 text-sm font-semibold text-warm-ivory transition-colors hover:bg-ocean-teal disabled:opacity-60 sm:w-auto"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{savingProfile ? "Saving…" : "Save profile"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Change Password Form */}
      {activeTab === "password" && (
        <form
          id="panel-password"
          role="tabpanel"
          aria-labelledby="tab-password"
          onSubmit={handlePasswordSubmit}
          className="space-y-5 rounded-2xl border border-soft-mint/55 bg-warm-ivory p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-soft-mint/40 pb-3.5">
            <div>
              <h2 className="font-heading text-base font-bold text-deep-teal">
                Change password
              </h2>
              <p className="text-xs text-charcoal/65">
                Use a strong password with at least 8 characters.
              </p>
            </div>

            {passwordSaved && (
              <div
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success-soft px-3 py-1 font-mono text-xs font-medium text-success"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Password updated</span>
              </div>
            )}
          </div>

          {passwordError && (
            <div
              role="alert"
              className="rounded-xl border border-error/25 bg-error-soft px-3.5 py-2.5 text-xs font-medium text-error"
            >
              {passwordError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Current Password */}
            <div>
              <label htmlFor="current_password" className={labelClass}>
                Current password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3 py-2.5 focus-within:border-ocean-teal focus-within:bg-warm-ivory">
                <Lock
                  className="h-4 w-4 shrink-0 text-ocean-teal"
                  aria-hidden="true"
                />
                <input
                  id="current_password"
                  name="current_password"
                  type={showCurrent ? "text" : "password"}
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => {
                    setPasswordError(null);
                    setPasswordSaved(false);
                    setCurrentPassword(e.target.value);
                  }}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((prev) => !prev)}
                  aria-label={
                    showCurrent
                      ? "Hide current password"
                      : "Show current password"
                  }
                  className="text-charcoal/55 hover:text-charcoal"
                >
                  {showCurrent ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="new_password" className={labelClass}>
                New password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3 py-2.5 focus-within:border-ocean-teal focus-within:bg-warm-ivory">
                <Lock
                  className="h-4 w-4 shrink-0 text-ocean-teal"
                  aria-hidden="true"
                />
                <input
                  id="new_password"
                  name="new_password"
                  type={showNew ? "text" : "password"}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => {
                    setPasswordError(null);
                    setPasswordSaved(false);
                    setNewPassword(e.target.value);
                  }}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label={
                    showNew ? "Hide new password" : "Show new password"
                  }
                  className="text-charcoal/55 hover:text-charcoal"
                >
                  {showNew ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirm_password" className={labelClass}>
                Confirm password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage/45 px-3 py-2.5 focus-within:border-ocean-teal focus-within:bg-warm-ivory">
                <Lock
                  className="h-4 w-4 shrink-0 text-ocean-teal"
                  aria-hidden="true"
                />
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setPasswordError(null);
                    setPasswordSaved(false);
                    setConfirmPassword(e.target.value);
                  }}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="text-charcoal/55 hover:text-charcoal"
                >
                  {showConfirm ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-deep-teal px-5 py-2.5 text-sm font-semibold text-warm-ivory transition-colors hover:bg-ocean-teal disabled:opacity-60 sm:w-auto"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>{savingPassword ? "Updating…" : "Update password"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
