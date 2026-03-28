import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ChalkBackground } from "../components/ChalkBackground";
import { ChalkBook, ChalkHeart, ChalkCompass, ChalkFlower } from "../components/ChalkIcons";

const helpOptions = [
  { value: "interview-prep", label: "Interview Prep", icon: ChalkBook },
  { value: "building-confidence", label: "Building Confidence", icon: ChalkHeart },
  { value: "career-direction", label: "Career Direction", icon: ChalkCompass },
  { value: "handling-stress", label: "Handling Stress", icon: ChalkFlower },
];

export function OnboardingQuestion4() {
  const navigate = useNavigate();
  const [selectedHelp, setSelectedHelp] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedHelp) {
      navigate("/complete");
    }
  };

  return (
    <div className="h-full bg-[#001A0F] flex flex-col overflow-hidden relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between flex-shrink-0 relative z-10">
        <button
          onClick={() => navigate("/onboarding/3")}
          className="p-2 rounded-full hover:bg-[#1A3A2E] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#EAF4F4]" />
        </button>
        <h1 className="text-xl text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Mentor
        </h1>
        <div className="w-9"></div>
      </header>

      {/* Progress Indicator */}
      <div className="px-6 py-2 flex-shrink-0 relative z-10">
        <div className="h-1 bg-[#2F5D4E] rounded-full overflow-hidden">
          <div className="h-full bg-[#A4C3B2] w-[100%] transition-all"></div>
        </div>
        <p className="text-xs text-[#A4C3B2] mt-2 text-right" style={{ fontFamily: "'Inter', sans-serif" }}>
          Step 4 of 4
        </p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto relative z-10">
        <main className="px-6 py-8 pb-32">
          <div className="max-w-md mx-auto">
            <h2 
              className="text-3xl mb-8 leading-tight text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Tell us about how Mentor can help
            </h2>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {helpOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedHelp === option.value;
                
                return (
                  <button
                    key={option.value}
                    onClick={() => setSelectedHelp(option.value)}
                    className={`flex flex-col items-center justify-center p-6 border-2 transition-all ${
                      isSelected
                        ? "bg-[#6B9080] text-[#001A0F] border-[#6B9080]"
                        : "bg-[#1A3A2E] border-[#2F5D4E] text-[#EAF4F4] hover:border-[#6B9080]"
                    }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <Icon className="w-8 h-8 mb-3" />
                    <span className="text-center text-sm">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Why this question */}
            <div className="bg-[#1A3A2E] p-6 shadow-sm border border-[#2F5D4E]">
              <h3 className="mb-2 text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Why this question?
              </h3>
              <p className="text-sm text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Understanding your primary need helps us prioritize the most relevant tools, coaching strategies, and support systems to accelerate your progress.
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="px-6 py-6 bg-[#001A0F] border-t border-[#2F5D4E] flex-shrink-0 relative z-10">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleContinue}
            disabled={!selectedHelp}
            className={`w-full py-4 px-6 transition-all ${
              selectedHelp
                ? "bg-[#6B9080] text-[#001A0F] hover:bg-[#A4C3B2]"
                : "bg-[#2F5D4E] text-[#6B9080] cursor-not-allowed"
            }`}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}