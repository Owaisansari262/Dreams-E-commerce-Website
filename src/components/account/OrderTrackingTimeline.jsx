import { Check } from "lucide-react";
import { orderStatusFlow } from "../../data/orders";

export default function OrderTrackingTimeline({ timeline }) {
  const stages = timeline?.length ? timeline : orderStatusFlow.map((stage) => ({ stage, done: false, date: null }));

  return (
    <div className="relative">
      {stages.map((step, i) => (
        <div key={step.stage} className="flex gap-3.5">
          <div className="flex flex-col items-center">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                step.done ? "bg-accent border-accent text-bg" : "bg-surface-2 border-border text-text-faint"
              }`}
            >
              {step.done ? <Check size={13} /> : <span className="w-1.5 h-1.5 rounded-full bg-current" />}
            </div>
            {i < stages.length - 1 && (
              <div className={`w-px flex-1 min-h-[28px] ${step.done ? "bg-accent" : "bg-border"}`} />
            )}
          </div>
          <div className="pb-6">
            <p className={`text-sm font-medium ${step.done ? "text-text" : "text-text-faint"}`}>{step.stage}</p>
            {step.date && <p className="text-xs text-text-faint mt-0.5">{step.date}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
