import React from "react";
import { useWizardStore } from "../store/useWizardStore";

const steps = [
  { id: 1, title: "IDEA", desc: "What are we building?" },
  { id: 2, title: "MODELS", desc: "Define Data Structure" },
  { id: 3, title: "ROUTES", desc: "Map Execution Logic" },
  { id: 4, title: "FRONTEND", desc: "Select UI/UX Components" },
  { id: 5, title: "GENERATE", desc: "Lock and Execute Code" },
];

const WizardStepper = () => {
  const { currentPhase, setPhase } = useWizardStore();

  return (
    <div className="p-4 bg-base-100 border-b border-base-300">
      <ul className="steps w-full">
        {steps.map((step) => (
          <li
            key={step.id}
            className={`step ${currentPhase >= step.id ? "step-primary" : ""} cursor-pointer`}
            data-content={currentPhase > step.id ? "✓" : step.id}
            onClick={() => setPhase(step.id)}
          >
            <div className="font-bold">{step.title}</div>
            <div className="hidden md:block text-xs opacity-50">{step.desc}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WizardStepper;
