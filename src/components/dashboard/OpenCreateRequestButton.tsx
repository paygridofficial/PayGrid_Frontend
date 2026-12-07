"use client";

import React from "react";
import { Plus } from "lucide-react";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { openCreateRequest } from "@/store/slices/uiSlice";

export default function OpenCreateRequestButton({
  label = "Create payment request",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(openCreateRequest())}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-deep-teal px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-warm-ivory shadow-xs transition-colors duration-150 hover:bg-ocean-teal active:scale-[0.99] ${className}`}
    >
      <Plus aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
