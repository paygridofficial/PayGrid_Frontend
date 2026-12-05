import Link from "next/link";
import { ArrowRight, Check, Clock, Package, ShieldAlert } from "lucide-react";
import type { ComponentType } from "react";
import { formatDateTime, pluralize } from "@/lib/format";
import type { OverviewData } from "@/types/overview";

interface AttentionItem {
  key: string;
  href: string;
  tag: string;
  title: string;
  hint: string;
  deadline?: string;
  cta: string;
  icon: ComponentType<{ className?: string }>;
  urgent: boolean;
}

function buildItems(data: OverviewData): AttentionItem[] {
  const items: AttentionItem[] = [];

  if (data.openDisputes.count > 0) {
    const { count, respondBy } = data.openDisputes;
    items.push({
      key: "disputes",
      href: "/dashboard/disputes",
      tag: "Disputes",
      title: `${count} open ${pluralize(count, "dispute")} awaiting response`,
      hint: "Submit delivery proof or buyer correspondence to resolve.",
      deadline: respondBy ? `Due ${formatDateTime(respondBy)}` : undefined,
      cta: "Resolve",
      icon: ShieldAlert,
      urgent: true,
    });
  }

  if (data.toShipCount > 0) {
    items.push({
      key: "to-ship",
      href: "/dashboard/orders",
      tag: "Fulfillment",
      title: `${data.toShipCount} paid ${pluralize(data.toShipCount, "order")} ready to ship`,
      hint: "Confirm dispatch to initiate your settlement window.",
      cta: "View orders",
      icon: Package,
      urgent: false,
    });
  }

  return items;
}

export default function AttentionList({ data }: { data: OverviewData }) {
  const items = buildItems(data);

  return (
    <section aria-labelledby="attention-title" className="space-y-3">
      {/* Header */}
      <div className="flex items-baseline justify-between">
        <div className="flex items-center gap-2.5">
          <h2
            id="attention-title"
            className="font-heading text-base font-semibold tracking-tight text-deep-teal"
          >
            Needs your attention
          </h2>
          {items.length > 0 && (
            <span className="font-mono text-xs font-medium text-ocean-teal">
              ({String(items.length).padStart(2, "0")})
            </span>
          )}
        </div>

        <span className="font-mono text-[11px] tracking-wider text-charcoal/45 uppercase">
          {items.length > 0 ? "Pending" : "Clear"}
        </span>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="flex items-center justify-between rounded-xl border border-deep-teal/10 bg-white px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-pale-sage text-deep-teal"
            >
              <Check className="h-3.5 w-3.5 stroke-[2.25]" />
            </span>
            <p className="text-sm text-charcoal/80">
              No pending actions. Your orders and settlements are on track.
            </p>
          </div>
          <span className="hidden font-mono text-[11px] text-ocean-teal/70 sm:inline">
            00 items
          </span>
        </div>
      ) : (
        /* Ledger List */
        <div className="overflow-hidden rounded-xl border border-deep-teal/12 bg-white">
          <ul className="divide-y divide-deep-teal/8">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="group flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-warm-ivory/80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ocean-teal sm:flex-row sm:items-center sm:px-5 sm:py-4"
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Minimal Icon Container */}
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          item.urgent
                            ? "border-warning/25 bg-warning-soft/60 text-warning"
                            : "border-deep-teal/10 bg-pale-sage/60 text-deep-teal group-hover:border-ocean-teal/25 group-hover:bg-pale-sage"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] font-medium tracking-widest text-charcoal/50 uppercase">
                            {item.tag}
                          </span>

                          {item.deadline && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-charcoal/25"
                              >
                                &bull;
                              </span>
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-warning">
                                <Clock className="h-3 w-3" />
                                {item.deadline}
                              </span>
                            </>
                          )}
                        </div>

                        <p className="mt-0.5 text-sm font-semibold text-deep-teal">
                          {item.title}
                        </p>

                        <p className="mt-0.5 text-xs text-charcoal/65">
                          {item.hint}
                        </p>
                      </div>
                    </div>

                    {/* Subtle Text-Link CTA */}
                    <div className="flex shrink-0 items-center gap-1.5 pl-12.5 text-xs font-semibold text-ocean-teal transition-colors group-hover:text-deep-teal sm:pl-0">
                      <span>{item.cta}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
