"use client";
import { ShieldCheck, TrendingDown, TrendingUp, TriangleAlert, ClipboardList } from "lucide-react";

const SWOT_FIELDS = [
  { key: "strength", label: "Strength", icon: ShieldCheck, card: "border-emerald-200 bg-emerald-50/70", iconClass: "bg-emerald-100 text-emerald-700", titleClass: "text-emerald-800" },
  { key: "weakness", label: "Weakness", icon: TrendingDown, card: "border-amber-200 bg-amber-50/70", iconClass: "bg-amber-100 text-amber-700", titleClass: "text-amber-800" },
  { key: "opportunity", label: "Opportunity", icon: TrendingUp, card: "border-blue-200 bg-blue-50/70", iconClass: "bg-blue-100 text-blue-700", titleClass: "text-blue-800" },
  { key: "threat", label: "Threat", icon: TriangleAlert, card: "border-red-200 bg-red-50/70", iconClass: "bg-red-100 text-red-700", titleClass: "text-red-800" }
];

const EVALUATORS = [
  { key: "rm", label: "Reporting Manager", shortLabel: "RM", description: "SWOT analysis provided by your Reporting Manager." },
  { key: "skip", label: "Skip-Level Manager", shortLabel: "Skip", description: "SWOT analysis provided by your Skip-Level Manager." }
];

function normalizeSWOT(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const normalized = Object.fromEntries(SWOT_FIELDS.map(({ key }) => [
    key, typeof value[key] === "string" ? value[key].trim() : ""
  ]));
  return Object.values(normalized).some(Boolean) ? normalized : null;
}

function SWOTCard({ field, value }) {
  const Icon = field.icon;
  return (
    <div className={`min-w-0 rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${field.card}`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${field.iconClass}`}>
          <Icon className="h-5 w-5" />
        </div>
        <h4 className={`text-sm font-semibold ${field.titleClass}`}>{field.label}</h4>
      </div>
      <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-[#374151] [overflow-wrap:anywhere]">
        {value || "Not provided."}
      </p>
    </div>
  );
}

function EvaluatorSWOTSection({ evaluator, swot }) {
  return (
    <div className="rounded-[24px] border border-gray-200 bg-[#FCFCFD] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-[#111827]">{evaluator.label} SWOT Analysis</h3>
          <p className="mt-1 text-xs leading-5 text-gray-500">{evaluator.description}</p>
        </div>
        <span className="rounded-full bg-[#FFF1EC] px-3 py-1 text-xs font-semibold text-[#F6490D]">{evaluator.shortLabel}</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {SWOT_FIELDS.map(field => <SWOTCard key={field.key} field={field} value={swot[field.key]} />)}
      </div>
    </div>
  );
}

export default function EmployeeSWOTAnalysis({ swot }) {
  if (!swot || typeof swot !== "object" || Array.isArray(swot)) return null;
  const sections = EVALUATORS.map(evaluator => ({
    evaluator,
    swot: normalizeSWOT(swot[evaluator.key])
  })).filter(section => section.swot !== null);
  if (!sections.length) return null;
  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)] animate-in fade-in duration-300">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1EC] text-[#F6490D]">
          <ClipboardList className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827]">SWOT Analysis</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Insights into your strengths, weaknesses, growth opportunities and potential challenges identified during your potential evaluation.</p>
        </div>
      </div>
      <div className="space-y-6">
        {sections.map(({ evaluator, swot: evaluatorSWOT }) => (
          <EvaluatorSWOTSection key={evaluator.key} evaluator={evaluator} swot={evaluatorSWOT} />
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
        <p className="text-xs leading-6 text-gray-500">SWOT analysis is qualitative developmental feedback and does not contribute to your numerical performance or potential scores.</p>
      </div>
    </div>
  );
}