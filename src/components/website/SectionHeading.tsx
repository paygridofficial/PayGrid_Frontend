import React from "react";
import TrustBadge from "./TrustBadge";

export default function SectionHeading({
  badge,
  title,
  highlight,
  description,
  align = "center",
  className = "",
}: {
  badge: string;
  title: string;
  highlight: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} ${className}`}>
      <div className={centered ? "flex justify-center" : ""}>
        <TrustBadge label={badge} />
      </div>

      <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {title}
        <span className="block text-ocean-teal">{highlight}</span>
      </h2>

      {description ? (
        <p
          className={`mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-[15px] ${
            centered ? "mx-auto max-w-xl" : "max-w-md"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}