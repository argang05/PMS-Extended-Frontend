"use client";

import { ClipboardList, Eye, EyeOff, CheckCircle2, Clock3, Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import PotentialSWOTSection from "@/components/admin/potential/PotentialSWOTSection";

const REVIEWERS = [
  { key: "rm", title: "Reporting Manager", visibilityKey: "show_rm_swot", availabilityKey: "has_rm_swot" },
  { key: "skip", title: "Skip-Level Manager", visibilityKey: "show_skip_swot", availabilityKey: "has_skip_swot" }
];

function ReviewerVisibilityCard({ reviewer, data, disabled, pendingField, onVisibilityChange }) {
  const available = data?.[reviewer.availabilityKey] === true;
  const visible = data?.[reviewer.visibilityKey] === true;
  const released = data?.is_released_to_employee === true;
  const pending = pendingField === reviewer.visibilityKey;
  return (
    <div className="rounded-2xl border border-gray-200 bg-[#FCFCFD] p-4 transition-all hover:shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className={`rounded-xl p-2.5 ${visible ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
            {visible ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-sm font-semibold text-[#111827]">{reviewer.title} SWOT</p>
            <p className="mt-1 text-xs leading-5 text-gray-500">Include this SWOT analysis in the employee's released analytics report.</p>
          </div>
        </div>
        {pending ? (
          <Loader2 className="mt-1 h-5 w-5 shrink-0 animate-spin text-[#F6490D]" />
        ) : (
          <Switch
            checked={visible}
            disabled={disabled || (!available && !visible)}
            aria-label={`Show ${reviewer.title} SWOT to employee`}
            onCheckedChange={checked => onVisibilityChange(reviewer.visibilityKey, checked)}
            className="data-[state=checked]:bg-[#F6490D]"
          />
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge className={`border-0 ${available ? "bg-emerald-100 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
          {available ? <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> : <Clock3 className="mr-1 h-3.5 w-3.5" />}
          {available ? "SWOT Available" : "No Submitted SWOT"}
        </Badge>
        <Badge className={`border-0 ${visible ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
          {visible ? "Visibility ON" : "Visibility OFF"}
        </Badge>
      </div>
      <p className="mt-3 text-xs leading-5 text-gray-500">
        {!available
          ? "No submitted SWOT responses are available for this evaluator."
          : !visible
            ? "This SWOT analysis is excluded from the employee's report."
            : released
              ? "Included in the employee's report when the released analytics is current."
              : "Will be included when analytics is released to the employee."}
      </p>
    </div>
  );
}

function ReviewerSWOTCard({ reviewer, data, questionnaireId }) {
  const value = data?.swot?.[reviewer.key];
  if (!value) {
    return (
      <div className="rounded-[24px] border border-dashed border-gray-200 bg-gray-50/70 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gray-100 p-3"><Clock3 className="h-5 w-5 text-gray-500" /></div>
          <div>
            <h3 className="text-sm font-semibold text-[#111827]">{reviewer.title} SWOT Analysis</h3>
            <p className="mt-1 text-xs leading-5 text-gray-500">No submitted SWOT analysis is available for this evaluator.</p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-gray-500">The evaluation may be pending, this evaluator may not be required, or the assessment may have been completed before SWOT was introduced.</p>
      </div>
    );
  }
  return (
    <PotentialSWOTSection
      value={value}
      readOnly
      required={false}
      showProgress={false}
      title={`${reviewer.title} SWOT Analysis`}
      subtitle="Submitted qualitative assessment of the employee's future potential."
      idPrefix={`admin-swot-${questionnaireId}-${reviewer.key}`}
    />
  );
}

export function PotentialSWOTVisibilityControls({ data, disabled = false, pendingField = "", onVisibilityChange }) {
  if (!data) return null;
  return (
    <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4">
      <div className="mb-4 flex items-start gap-3">
        <div className="rounded-xl bg-[#FFF1EC] p-2.5"><ShieldCheck className="h-5 w-5 text-[#F6490D]" /></div>
        <div>
          <h3 className="text-sm font-semibold text-[#111827]">SWOT Report Visibility</h3>
          <p className="mt-1 text-xs leading-5 text-gray-500">Control which submitted SWOT analyses are visible to the employee. These settings are independent of numerical scores and other feedback visibility.</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {REVIEWERS.map(reviewer => (
          <ReviewerVisibilityCard
            key={reviewer.key}
            reviewer={reviewer}
            data={data}
            disabled={disabled || Boolean(pendingField)}
            pendingField={pendingField}
            onVisibilityChange={onVisibilityChange}
          />
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs leading-5 text-blue-800">
        SWOT visibility does not release the analytics report automatically. The employee can access SWOT only when analytics has been released, its underlying results are current and the corresponding visibility setting is enabled.
      </div>
    </div>
  );
}

export default function PotentialSWOTReview({ questionnaireId, data, loading = false, error = "", disabled = false, onRefresh }) {
  if (!questionnaireId) return null;
  return (
    <section className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-[#FFF1EC] p-3"><ClipboardList className="h-6 w-6 text-[#F6490D]" /></div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Potential Evaluation — SWOT Analysis</h2>
            <p className="mt-1 text-sm leading-6 text-gray-500">Review independent SWOT assessments submitted by the Reporting Manager and Skip-Level Manager.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="border-0 bg-blue-50 text-blue-700">Non-Scored</Badge>
          <button type="button" disabled={disabled || loading} onClick={onRefresh} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-[#F6490D] transition hover:bg-[#FFF7F4] disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh
          </button>
        </div>
      </div>
      {loading ? (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl bg-gray-50">
          <Loader2 className="h-7 w-7 animate-spin text-[#F6490D]" />
          <p className="text-sm text-gray-500">Loading SWOT assessments...</p>
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">Unable to retrieve SWOT assessments.</p>
          <p className="mt-1 text-xs">{error}</p>
        </div>
      ) : !data ? (
        <div className="rounded-xl border border-dashed p-6 text-center text-sm text-gray-500">SWOT assessment data is not available.</div>
      ) : (
        <>
          <div className="mb-5 grid gap-3 sm:grid-cols-2">
            {REVIEWERS.map(reviewer => (
              <div key={reviewer.key} className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-[#FCFCFD] p-4">
                <p className="text-sm font-medium text-[#111827]">{reviewer.title}</p>
                <Badge className={`border-0 ${data?.swot?.[reviewer.key] ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>
                  {data?.swot?.[reviewer.key] ? "Submitted" : "Unavailable"}
                </Badge>
              </div>
            ))}
          </div>
          <div className="space-y-5">
            {REVIEWERS.map(reviewer => <ReviewerSWOTCard key={reviewer.key} reviewer={reviewer} data={data} questionnaireId={questionnaireId} />)}
          </div>
        </>
      )}
    </section>
  );
}