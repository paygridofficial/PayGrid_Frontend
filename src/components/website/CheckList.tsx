import React from "react";
import { Check } from "lucide-react";

export default function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pale-sage text-ocean-teal"
          >
            <Check className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-sm font-medium text-charcoal sm:text-[15px]">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}