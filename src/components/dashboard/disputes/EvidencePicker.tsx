"use client";

import { useRef } from "react";

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// A simple file list with no image previews, so there are no object URLs to clean up.
export default function EvidencePicker({
  id,
  files,
  onChange,
  disabled,
  error,
}: {
  id: string;
  files: File[];
  onChange: (next: File[]) => void;
  disabled?: boolean;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(e.target.files ?? []);
    e.target.value = ""; // lets the same file be picked again
    if (chosen.length > 0) onChange([...files, ...chosen]);
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-charcoal"
      >
        Photos (optional)
      </label>
      <input
        ref={inputRef}
        id={id}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePick}
        disabled={disabled}
        className="text-sm"
      />
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-error">
          {error}
        </p>
      )}
      {files.length > 0 && (
        <ul className="mt-2 space-y-1">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg bg-pale-sage/50 px-3 py-1.5 text-xs text-charcoal"
            >
              <span className="min-w-0 truncate">
                {file.name} · {formatSize(file.size)}
              </span>
              <button
                type="button"
                onClick={() => onChange(files.filter((_, i) => i !== index))}
                disabled={disabled}
                aria-label={`Remove ${file.name}`}
                className="shrink-0 font-semibold text-ocean-teal hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
