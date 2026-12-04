"use client";

import { Target, TrendingUp, AlertTriangle, ShieldAlert, CheckCircle2, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const SWOT_FIELDS = ["strength", "weakness", "opportunity", "threat"];
export const SWOT_MAX_LENGTH = 10000;

const SWOT_CONFIG = [
  {
    key: "strength",
    label: "Strength",
    icon: TrendingUp,
    description: "Internal capabilities, skills and positive attributes.",
    placeholder: "Describe the employee's key strengths, capabilities and positive attributes...",
    theme: "border-emerald-200 bg-emerald-50/60",
    iconTheme: "bg-emerald-100 text-emerald-700",
    labelTheme: "text-emerald-800",
    focusTheme: "focus:border-emerald-500 focus:ring-emerald-500/20"
  },
  {
    key: "weakness",
    label: "Weakness",
    icon: AlertTriangle,
    description: "Internal limitations and areas requiring improvement.",
    placeholder: "Describe areas where the employee needs further improvement or development...",
    theme: "border-amber-200 bg-amber-50/60",
    iconTheme: "bg-amber-100 text-amber-700",
    labelTheme: "text-amber-800",
    focusTheme: "focus:border-amber-500 focus:ring-amber-500/20"
  },
  {
    key: "opportunity",
    label: "Opportunity",
    icon: Target,
    description: "Future growth, development and career opportunities.",
    placeholder: "Describe potential growth opportunities, responsibilities and development areas...",
    theme: "border-blue-200 bg-blue-50/60",
    iconTheme: "bg-blue-100 text-blue-700",
    labelTheme: "text-blue-800",
    focusTheme: "focus:border-blue-500 focus:ring-blue-500/20"
  },
  {
    key: "threat",
    label: "Threat",
    icon: ShieldAlert,
    description: "Risks and challenges that may affect future potential.",
    placeholder: "Describe potential challenges, risks or external factors affecting the employee...",
    theme: "border-rose-200 bg-rose-50/60",
    iconTheme: "bg-rose-100 text-rose-700",
    labelTheme: "text-rose-800",
    focusTheme: "focus:border-rose-500 focus:ring-rose-500/20"
  }
];

export function normalizeSWOT(value) {
  return Object.fromEntries(SWOT_FIELDS.map(field => [
    field, typeof value?.[field] === "string" ? value[field] : ""
  ]));
}

export function validateSWOT(value, required = false, maxLength = SWOT_MAX_LENGTH) {
  const errors = {};
  const normalized = normalizeSWOT(value);
  for (const field of SWOT_FIELDS) {
    const answer = normalized[field].trim();
    if (required && !answer) {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required.`;
    } else if (answer.length > maxLength) {
      errors[field] = `Maximum ${maxLength.toLocaleString()} characters are allowed.`;
    }
  }
  return errors;
}

export function countCompletedSWOT(value) {
  return SWOT_FIELDS.filter(field => Boolean(value?.[field]?.trim())).length;
}

export function swotChanged(current, original) {
  const a = normalizeSWOT(current);
  const b = normalizeSWOT(original);
  return SWOT_FIELDS.some(field => a[field].trim() !== b[field].trim());
}

export default function PotentialSWOTSection({
  value = {},
  onChange,
  errors = {},
  disabled = false,
  readOnly = false,
  required = true,
  maxLength = SWOT_MAX_LENGTH,
  title = "SWOT Analysis",
  subtitle,
  idPrefix = "potential-swot",
  showProgress = true
}) {
  const normalized = normalizeSWOT(value);
  const completed = countCompletedSWOT(normalized);
  const locked = disabled || readOnly;

  return (
    <section id={idPrefix} className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-[#FFF1EC] p-3">
            <ClipboardList className="h-6 w-6 text-[#F6490D]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <p className="mt-1 text-sm leading-6 text-gray-500">
              {subtitle || "Evaluate the employee's strengths, weaknesses, opportunities and threats."}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-0 bg-blue-50 text-blue-700">Non-Scored</Badge>
          {showProgress && (
            <Badge className={`border-0 ${completed === 4 ? "bg-emerald-100 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
              {completed === 4 && <CheckCircle2 className="mr-1 h-3.5 w-3.5" />}
              {completed}/4 Completed
            </Badge>
          )}
        </div>
      </div>
      {!readOnly && (
        <div className="mb-5 rounded-2xl border border-[#F6490D]/15 bg-[#FFF7F4] p-4 text-sm leading-6 text-gray-700">
          Provide a descriptive assessment for each of the four SWOT fields.
          {required && " All four fields are mandatory for final submission."}
          {" "}These responses do not contribute to the numerical Potential score.
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {SWOT_CONFIG.map(config => {
          const Icon = config.icon;
          const answer = normalized[config.key];
          const error = errors[config.key];
          const filled = Boolean(answer.trim());
          const fieldId = `${idPrefix}-${config.key}`;
          return (
            <div key={config.key} id={`${fieldId}-card`} className={`rounded-2xl border p-4 transition-all duration-200 ${config.theme} ${error ? "ring-2 ring-red-400/40" : "hover:shadow-md"}`}>
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`rounded-xl p-2.5 ${config.iconTheme}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <label htmlFor={readOnly ? undefined : fieldId} className={`text-sm font-semibold ${config.labelTheme}`}>
                      {config.label}
                      {required && !readOnly && <span className="ml-1 text-red-500">*</span>}
                    </label>
                    <p className="mt-1 text-xs leading-5 text-gray-600">{config.description}</p>
                  </div>
                </div>
                {filled && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
              </div>
              {readOnly ? (
                <div className="min-h-28 whitespace-pre-wrap break-words rounded-xl border border-white bg-white/80 p-4 text-sm leading-7 text-gray-700">
                  {filled ? answer : <span className="italic text-gray-400">No response available.</span>}
                </div>
              ) : (
                <>
                  <textarea
                    id={fieldId}
                    value={answer}
                    disabled={locked}
                    maxLength={maxLength}
                    placeholder={config.placeholder}
                    aria-invalid={Boolean(error)}
                    aria-required={required}
                    aria-describedby={error ? `${fieldId}-error` : undefined}
                    onChange={event => onChange?.(config.key, event.target.value)}
                    className={`min-h-36 w-full resize-y rounded-xl border bg-white p-3 text-sm leading-6 text-gray-800 outline-none transition-all focus:ring-4 disabled:cursor-not-allowed disabled:bg-gray-50 ${config.focusTheme} ${error ? "border-red-400" : "border-gray-200"}`}
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    {error ? <p id={`${fieldId}-error`} className="text-xs font-medium text-red-600">{error}</p> : <span className="text-xs text-gray-500">{filled ? "Response entered" : "Awaiting response"}</span>}
                    <span className="ml-auto text-xs text-gray-400">{answer.length.toLocaleString()}/{maxLength.toLocaleString()}</span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}