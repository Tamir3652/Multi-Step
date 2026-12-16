import { Check } from "lucide-react";

const steps = [
  { id: 1, label: "Account" },
  { id: 2, label: "Personal" },
  { id: 3, label: "Profile" },
];

export default function Stepper({ step }) {
  return (
    <div className="flex w-full max-w-[480px] items-center">
      {steps.map((item) => {
        const isDone = step > item.id;
        const isActive = step === item.id;

        let circleClass = "border border-neutral-300 bg-white text-neutral-400";
        let labelClass = "text-neutral-400";

        if (isDone || isActive) {
          circleClass = "border border-neutral-900 bg-neutral-900 text-white";
          labelClass = "text-neutral-900";
        }

        if (isActive) {
          labelClass = "font-medium text-neutral-900";
        }

        return (
          <div
            key={item.id}
            className="flex flex-1 items-center last:flex-none"
          >
            <div className="flex shrink-0 items-center gap-2">
              <span
                className={
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm " +
                  circleClass
                }
              >
                {isDone ? (
                  <Check className="size-4" strokeWidth={2.5} />
                ) : (
                  item.id
                )}
              </span>
              <span className={"text-sm whitespace-nowrap " + labelClass}>
                {item.label}
              </span>
            </div>
            {item.id < 3 && <span className="mx-3 h-px flex-1 bg-neutral-200" />}
          </div>
        );
      })}
    </div>
  );
}
