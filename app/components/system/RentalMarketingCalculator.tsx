"use client";

// Interactive marketing break-even calculator for rental companies. Everything
// runs client-side from typed inputs — no network calls, no persistence, no
// external libraries. The surrounding article explains the same formulas in
// plain text so the underlying math isn't locked behind JavaScript.

import { useId, useMemo, useState } from "react";

type FieldKey =
  | "avgRevenue"
  | "grossMarginPct"
  | "conversionRatePct"
  | "monthlyBudget"
  | "repeatRentals"
  | "cpl";

const DEFAULTS: Record<FieldKey, string> = {
  avgRevenue: "500",
  grossMarginPct: "50",
  conversionRatePct: "25",
  monthlyBudget: "1000",
  repeatRentals: "1",
  cpl: "30",
};

type FieldConfig = {
  key: FieldKey;
  label: string;
  prefix?: string;
  suffix?: string;
  help: string;
  softMax?: number;
  softMaxNote?: string;
};

const FIELDS: FieldConfig[] = [
  {
    key: "avgRevenue",
    label: "Average revenue per rental",
    prefix: "$",
    help: "What a typical rental brings in before any costs.",
  },
  {
    key: "grossMarginPct",
    label: "Gross profit margin",
    suffix: "%",
    help: "Revenue left after direct fulfillment costs — delivery, pickup, fuel, cleaning, servicing, and similar variable costs.",
    softMax: 100,
    softMaxNote: "Gross margin is usually between 0% and 100% of revenue.",
  },
  {
    key: "conversionRatePct",
    label: "Lead-to-customer conversion rate",
    suffix: "%",
    help: "Share of leads from this same source that actually become paying customers.",
    softMax: 100,
    softMaxNote: "Conversion rate is usually between 0% and 100%.",
  },
  {
    key: "monthlyBudget",
    label: "Total monthly acquisition budget",
    prefix: "$",
    help: "Everything spent to generate and convert these leads in a month, on the same cost basis as the cost-per-lead figure below.",
  },
  {
    key: "repeatRentals",
    label: "Expected additional repeat rentals",
    help: "Beyond the first rental, per acquired customer. Fractional values like 0.5 are fine — use 0 without reliable repeat data.",
  },
  {
    key: "cpl",
    label: "Expected cost per lead",
    prefix: "$",
    help: "What you expect to pay, on average, for each lead from this source.",
  },
];

type ParsedField = {
  value: number | null;
  error: string | null;
  warning: string | null;
};

function parseField(raw: string, softMax?: number, softMaxNote?: string): ParsedField {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { value: null, error: "Enter a value", warning: null };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, error: "Enter a valid number", warning: null };
  }
  if (n < 0) {
    return { value: null, error: "Enter a value of 0 or more", warning: null };
  }
  const warning = softMax !== undefined && n > softMax ? (softMaxNote ?? null) : null;
  return { value: n, error: null, warning };
}

function formatCurrency(n: number | null): string {
  if (n === null || !Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

function formatNumber(n: number | null, decimals = 2): string {
  if (n === null || !Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function ResultRow({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <span className={`text-sm ${emphasis ? "font-semibold text-navy-900" : "text-gray-600"}`}>
        {label}
      </span>
      <span
        className={`shrink-0 text-right tabular-nums ${
          emphasis ? "text-lg font-bold text-navy-900" : "text-sm font-semibold text-navy-800"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function RentalMarketingCalculator() {
  const [raw, setRaw] = useState<Record<FieldKey, string>>(DEFAULTS);
  const idPrefix = useId();

  const parsed = useMemo(() => {
    const result = {} as Record<FieldKey, ParsedField>;
    for (const field of FIELDS) {
      result[field.key] = parseField(raw[field.key], field.softMax, field.softMaxNote);
    }
    return result;
  }, [raw]);

  const allValid = FIELDS.every((f) => parsed[f.key].value !== null);

  const calc = useMemo(() => {
    if (!allValid) return null;

    const revenue = parsed.avgRevenue.value as number;
    const marginFrac = (parsed.grossMarginPct.value as number) / 100;
    const convFrac = (parsed.conversionRatePct.value as number) / 100;
    const budget = parsed.monthlyBudget.value as number;
    const repeat = parsed.repeatRentals.value as number;
    const cpl = parsed.cpl.value as number;

    const firstRentalGrossProfit = revenue * marginFrac;
    const totalRentalsPerCustomer = 1 + repeat;
    const lifetimeGrossProfit = firstRentalGrossProfit * totalRentalsPerCustomer;

    const breakEvenCACFirst = firstRentalGrossProfit;
    const breakEvenCPLFirst = firstRentalGrossProfit * convFrac;
    const breakEvenCPLLifetime = lifetimeGrossProfit * convFrac;

    const projectedLeads = cpl > 0 ? budget / cpl : null;
    const projectedNewCustomers = projectedLeads !== null ? projectedLeads * convFrac : null;
    const projectedCAC = convFrac > 0 ? cpl / convFrac : null;
    const customersNeeded =
      firstRentalGrossProfit > 0 ? Math.ceil(budget / firstRentalGrossProfit) : null;
    const projectedFirstRentalGrossProfit =
      projectedNewCustomers !== null ? projectedNewCustomers * firstRentalGrossProfit : null;
    const projectedFirstRentalRemaining =
      projectedFirstRentalGrossProfit !== null ? projectedFirstRentalGrossProfit - budget : null;
    const lifetimeGrossProfitGenerated =
      projectedNewCustomers !== null ? projectedNewCustomers * lifetimeGrossProfit : null;
    const lifetimeRemaining =
      lifetimeGrossProfitGenerated !== null ? lifetimeGrossProfitGenerated - budget : null;

    let status: "below" | "at" | "above" | null = null;
    if (breakEvenCPLFirst > 0) {
      const ratio = cpl / breakEvenCPLFirst;
      if (ratio <= 0.97) status = "below";
      else if (ratio < 1.03) status = "at";
      else status = "above";
    } else if (cpl === 0) {
      status = "at";
    } else {
      status = "above";
    }

    return {
      firstRentalGrossProfit,
      lifetimeGrossProfit,
      breakEvenCACFirst,
      breakEvenCPLFirst,
      breakEvenCPLLifetime,
      projectedLeads,
      projectedNewCustomers,
      projectedCAC,
      customersNeeded,
      projectedFirstRentalRemaining,
      lifetimeRemaining,
      status,
      cpl,
    };
  }, [allValid, parsed]);

  function handleChange(key: FieldKey, value: string) {
    setRaw((prev) => ({ ...prev, [key]: value }));
  }

  function handleReset() {
    setRaw(DEFAULTS);
  }

  const statusCopy = {
    below: {
      label: "Below first-rental break-even",
      box: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    at: {
      label: "At first-rental break-even",
      box: "border-amber-200 bg-amber-50 text-amber-800",
    },
    above: {
      label: "Above first-rental break-even",
      box: "border-red-200 bg-red-50 text-red-800",
    },
  } as const;

  return (
    <div className="not-prose rounded-3xl border border-gray-200/70 bg-gray-50 p-5 shadow-[0_12px_32px_-16px_rgba(15,27,45,0.18)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-navy-900">Rental Marketing Break-Even Calculator</h3>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-semibold text-gray-600 transition-colors hover:border-orange-300 hover:text-orange-600"
        >
          Reset to defaults
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-5">
          {FIELDS.map((field) => {
            const fieldId = `${idPrefix}-${field.key}`;
            const state = parsed[field.key];
            return (
              <div key={field.key}>
                <label htmlFor={fieldId} className="block text-sm font-semibold text-navy-900">
                  {field.label}
                </label>
                <div className="relative mt-1.5">
                  {field.prefix && (
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-400">
                      {field.prefix}
                    </span>
                  )}
                  <input
                    id={fieldId}
                    type="number"
                    inputMode="decimal"
                    step="any"
                    value={raw[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    aria-describedby={`${fieldId}-help`}
                    aria-invalid={state.error !== null}
                    className={`w-full rounded-lg border bg-white py-2 text-base text-navy-900 shadow-sm transition-colors focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 ${
                      field.prefix ? "pl-7" : "pl-3"
                    } ${field.suffix ? "pr-9" : "pr-3"} ${
                      state.error ? "border-red-300" : "border-gray-300"
                    }`}
                  />
                  {field.suffix && (
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-400">
                      {field.suffix}
                    </span>
                  )}
                </div>
                <p id={`${fieldId}-help`} className="mt-1 text-xs leading-snug text-gray-500">
                  {field.help}
                </p>
                {state.error && <p className="mt-1 text-xs font-medium text-red-600">{state.error}</p>}
                {!state.error && state.warning && (
                  <p className="mt-1 text-xs font-medium text-amber-600">{state.warning}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Results */}
        <div>
          {!calc ? (
            <div className="flex h-full items-center rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-500">
              Enter a valid value (0 or more) in every field to see your break-even numbers.
            </div>
          ) : (
            <div className="space-y-5">
              <div
                className={`rounded-2xl border p-4 ${statusCopy[calc.status ?? "above"].box}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {statusCopy[calc.status ?? "above"].label}
                </p>
                <p className="mt-1 text-sm">
                  Your expected cost per lead ({formatCurrency(calc.cpl)}) compared to a
                  first-rental break-even cost per lead of{" "}
                  <span className="font-bold">{formatCurrency(calc.breakEvenCPLFirst)}</span>.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  First-Rental Economics
                </p>
                <div className="mt-2 divide-y divide-gray-100">
                  <ResultRow label="Gross profit per rental" value={formatCurrency(calc.firstRentalGrossProfit)} />
                  <ResultRow
                    label="Break-even customer acquisition cost"
                    value={formatCurrency(calc.breakEvenCACFirst)}
                  />
                  <ResultRow
                    label="Break-even cost per lead"
                    value={formatCurrency(calc.breakEvenCPLFirst)}
                    emphasis
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Monthly Acquisition Scenario
                </p>
                <div className="mt-2 divide-y divide-gray-100">
                  <ResultRow label="Projected leads" value={formatNumber(calc.projectedLeads)} />
                  <ResultRow label="Projected new customers" value={formatNumber(calc.projectedNewCustomers)} />
                  <ResultRow
                    label="Projected customer acquisition cost"
                    value={calc.projectedCAC !== null ? formatCurrency(calc.projectedCAC) : "—"}
                  />
                  <ResultRow
                    label="Customers needed to recover acquisition spend"
                    value={calc.customersNeeded !== null ? formatNumber(calc.customersNeeded, 0) : "—"}
                  />
                  <ResultRow
                    label="First-rental gross profit remaining after acquisition spend"
                    value={
                      calc.projectedFirstRentalRemaining !== null
                        ? formatCurrency(calc.projectedFirstRentalRemaining)
                        : "—"
                    }
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Repeat-Customer Economics
                </p>
                <div className="mt-2 divide-y divide-gray-100">
                  <ResultRow label="Estimated lifetime gross profit per customer" value={formatCurrency(calc.lifetimeGrossProfit)} />
                  <ResultRow
                    label="Estimated lifetime break-even cost per lead"
                    value={formatCurrency(calc.breakEvenCPLLifetime)}
                  />
                  <ResultRow
                    label="Estimated lifetime gross profit remaining after acquisition spend (cohort)"
                    value={calc.lifetimeRemaining !== null ? formatCurrency(calc.lifetimeRemaining) : "—"}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-gray-500">
        These estimates are illustrative, not guaranteed results. Actual profitability depends on
        fulfillment costs, overhead, customer retention, lead quality, seasonality, available
        capacity, and other business expenses. Repeat-rental projections are assumptions, not
        confirmed future revenue.
      </p>
    </div>
  );
}
