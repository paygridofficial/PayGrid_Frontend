"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { BANKS, type Bank } from "@/config/banks";

const BankLogo = ({ bank, src }: { bank: Bank; src?: string }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center text-sm font-bold text-deep-teal/60"
      >
        {bank.name.charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      height={24}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-6 w-auto max-w-8 shrink-0 object-contain"
    />
  );
};

interface BankPickerProps {
  id: string;
  label: string;
  value: string; // selected bank code
  error?: string;
  hint?: string;
  disabled?: boolean;
  logos?: Record<string, string>;
  onChange: (bank: { code: string; name: string }) => void;
  onBlur?: () => void;
}

const BankPicker = ({
  id,
  label,
  value,
  error,
  hint,
  disabled,
  logos = {},
  onChange,
  onBlur,
}: BankPickerProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const hasError = Boolean(error);
  const selected = BANKS.find((bank) => bank.code === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BANKS;
    return BANKS.filter(
      (bank) => bank.name.toLowerCase().includes(q) || bank.code.includes(q),
    );
  }, [query]);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
        onBlur?.();
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [open, onBlur]);

  // Keep the highlighted option in view while using the arrow keys
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const closePanel = () => {
    setOpen(false);
    setQuery("");
    onBlur?.();
    triggerRef.current?.focus();
  };

  const handleToggle = () => {
    if (open) {
      closePanel();
      return;
    }
    const index = BANKS.findIndex((bank) => bank.code === value);
    setActiveIndex(index >= 0 ? index : 0);
    setOpen(true);
  };

  const handleSelect = (bank: Bank) => {
    onChange({ code: bank.code, name: bank.name });
    setOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  };

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const bank = filtered[activeIndex];
      if (bank) handleSelect(bank);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
    }
  };

  const stateClasses = hasError
    ? "border-error bg-error-soft/35 focus-visible:ring-error/25"
    : "border-soft-mint/60 bg-warm-ivory focus-visible:border-ocean-teal focus-visible:ring-soft-mint/35";

  return (
    <div ref={rootRef} className="relative w-full font-sans">
      <label htmlFor={id} className="block text-sm font-medium text-charcoal">
        {label}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={hasError}
        onClick={handleToggle}
        className={`mt-1.5 flex w-full items-center gap-2.5 rounded-lg border py-2.5 pl-4 pr-3 text-left text-sm transition-all focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${stateClasses}`}
      >
        {selected ? (
          <>
            <BankLogo bank={selected} src={logos[selected.code]} />
            <span className="min-w-0 flex-1 truncate text-charcoal">
              {selected.name}
            </span>
          </>
        ) : (
          <span className="flex-1 text-charcoal/45">Select your bank</span>
        )}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-charcoal/60 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-soft-mint/60 bg-warm-ivory shadow-lg">
          <div className="relative border-b border-soft-mint/40 p-2">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45"
            />
            <input
              type="text"
              autoFocus
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={`${id}-option-${activeIndex}`}
              aria-label="Search banks"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search by bank name or code"
              className="w-full rounded-lg border border-soft-mint/60 bg-background py-2 pl-9 pr-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-ocean-teal focus:outline-none focus:ring-2 focus:ring-soft-mint/35"
            />
          </div>

          <div
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            aria-label="Banks"
            className="max-h-64 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <p className="px-4 py-3 text-sm text-charcoal/60">
                No bank found. Try a different name.
              </p>
            ) : (
              filtered.map((bank, index) => {
                const isSelected = bank.code === value;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={bank.code}
                    id={`${id}-option-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelect(bank)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`flex cursor-pointer items-center gap-2.5 px-4 py-2 text-sm ${
                      isActive ? "bg-pale-sage" : ""
                    } ${
                      isSelected
                        ? "font-semibold text-deep-teal"
                        : "text-charcoal"
                    }`}
                  >
                    <BankLogo bank={bank} src={logos[bank.code]} />
                    <span className="min-w-0 flex-1 truncate">{bank.name}</span>
                    {isSelected ? (
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-ocean-teal"
                      />
                    ) : (
                      <span className="shrink-0 font-mono text-[11px] text-charcoal/45">
                        {bank.code}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {hasError ? (
        <p className="mt-1.5 text-xs font-medium text-error">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-charcoal/65">{hint}</p>
      ) : null}
    </div>
  );
};

export default BankPicker;
