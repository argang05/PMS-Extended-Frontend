"use client";
import { ClipboardCheck, ListChecks, MessageSquareText, CircleDashed, ClipboardList } from "lucide-react";

function ProgressCard({ title, value, description, icon: Icon, color, background }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
        <div className={`rounded-xl p-2.5 ${background}`}><Icon className={`h-5 w-5 ${color}`} /></div>
      </div>
    </div>
  );
}

export default function PotentialEvaluationProgress({ progress, swotAnswered, swotRequired = true }) {
  const completedSWOT = Math.min(4, Math.max(0, Number(swotAnswered ?? progress?.swotAnswered) || 0));
  const includeSWOT = swotRequired || completedSWOT > 0;
  const swotTotal = includeSWOT ? 4 : 0;
  const questionAnswered = Number(progress.answered) || 0;
  const questionTotal = Number(progress.total) || 0;
  const total = questionTotal + swotTotal;
  const answered = questionAnswered + completedSWOT;
  const remaining = Math.max(0, total - answered);
  const percentage = total ? Math.min(100, Math.round(answered / total * 100)) : 0;
  const swotComplete = completedSWOT === 4;

  return (
    <section className="space-y-4 rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-semibold text-gray-900">Evaluation Progress</h2>
          <p className="mt-1 text-xs text-gray-500">Complete all required questions{includeSWOT ? " and SWOT fields" : ""} before final submission.</p>
        </div>
        <span className={`text-xl font-bold ${percentage === 100 ? "text-emerald-600" : "text-[#F6490D]"}`}>{percentage}%</span>
      </div>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label="Evaluation completion" className="h-3 overflow-hidden rounded-full bg-gray-100">
        <div className={`h-full rounded-full transition-all duration-500 ${percentage === 100 ? "bg-emerald-500" : "bg-[#F6490D]"}`} style={{ width: `${percentage}%` }} />
      </div>
      <div className={`grid grid-cols-2 gap-3 md:grid-cols-3 ${includeSWOT ? "xl:grid-cols-5" : "xl:grid-cols-4"}`}>
        <ProgressCard title="Total Answered" value={`${answered}/${total}`} description="Valid responses" icon={ClipboardCheck} color="text-emerald-600" background="bg-emerald-50" />
        <ProgressCard title="Objective" value={`${progress.objectiveAnswered}/${progress.objective}`} description="Numerical ratings" icon={ListChecks} color="text-blue-600" background="bg-blue-50" />
        <ProgressCard title="Descriptive" value={`${progress.descriptiveAnswered}/${progress.descriptive}`} description="Written evaluations" icon={MessageSquareText} color="text-purple-600" background="bg-purple-50" />
        {includeSWOT && (
          <ProgressCard title="SWOT Analysis" value={`${completedSWOT}/4`} description={swotComplete ? "Analysis completed" : "Qualitative feedback"} icon={ClipboardList} color={swotComplete ? "text-emerald-600" : "text-[#F6490D]"} background={swotComplete ? "bg-emerald-50" : "bg-[#FFF1EC]"} />
        )}
        <ProgressCard title="Remaining" value={remaining} description="Required responses" icon={CircleDashed} color="text-amber-600" background="bg-amber-50" />
      </div>
    </section>
  );
}