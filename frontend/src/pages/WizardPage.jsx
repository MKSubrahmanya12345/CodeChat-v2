import React from "react";
import WizardStepper from "../components/WizardStepper";
import ChatPanel from "../components/ChatPanel";
import { useWizardStore } from "../store/useWizardStore";

const WizardPage = () => {
  const { currentPhase } = useWizardStore();

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* ??$$$ Step progress indicator */}
      <WizardStepper />

      <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-2 p-4 gap-4">
        {/* ??$$$ Interactive Deterministic Chat */}
        <ChatPanel />

        {/* ??$$$ Live State / Preview of Architecture */}
        <div className="bg-base-200 rounded-xl p-6 shadow-sm overflow-y-auto">
           <h2 className="text-xl font-bold mb-4">Phase {currentPhase} Overview</h2>
           <p className="opacity-70">Architecture being executed...</p>
           {/* Future: Dynamic diagram rendering here */}
        </div>
      </div>
    </div>
  );
};

export default WizardPage;
