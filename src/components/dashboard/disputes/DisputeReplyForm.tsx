"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { getApiErrorMessage } from "@/lib/errors";
import { validateReply } from "@/validation/dispute";
import { validatePictureFiles } from "@/validation/paymentRequest";
import { useReplyToDisputeMutation } from "@/store/api/disputesApi";
import EvidencePicker from "./EvidencePicker";

type Errors = { message?: string; evidence?: string; form?: string };

export default function DisputeReplyForm({ disputeId }: { disputeId: string }) {
  const [reply, { isLoading }] = useReplyToDisputeMutation();
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});

  const handleFiles = (next: File[]) => {
    setFiles(next);
    setErrors((prev) => ({
      ...prev,
      evidence: validatePictureFiles(next),
      form: undefined,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Errors = {
      ...validateReply(message),
      evidence: validatePictureFiles(files),
    };
    if (nextErrors.message || nextErrors.evidence) {
      setErrors(nextErrors);
      return;
    }

    try {
      await reply({
        id: disputeId,
        message: message.trim(),
        evidence: files,
      }).unwrap();
      // The dispute is refetched automatically, and this form is replaced by your reply.
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't send your reply. Please try again.",
        ),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.form && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
        >
          {errors.form}
        </div>
      )}

      <div>
        <label
          htmlFor="dispute-reply"
          className="mb-1 block text-sm font-medium text-charcoal"
        >
          Your reply
        </label>
        <textarea
          id="dispute-reply"
          rows={5}
          value={message}
          disabled={isLoading}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((prev) => ({
              ...prev,
              message: undefined,
              form: undefined,
            }));
          }}
          placeholder="Explain what happened. Include the size, the courier, or anything that helps."
          className="w-full rounded-xl border border-soft-mint/60 bg-warm-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-ocean-teal focus:outline-none"
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs font-medium text-error">
            {errors.message}
          </p>
        )}
      </div>

      <EvidencePicker
        id="dispute-evidence"
        files={files}
        onChange={handleFiles}
        disabled={isLoading}
        error={errors.evidence}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isLoading}
        loadingText="Sending…"
      >
        Send reply
      </Button>
    </form>
  );
}
