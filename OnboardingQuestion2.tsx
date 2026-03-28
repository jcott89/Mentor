import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ChalkBackground } from "../components/ChalkBackground";

const experienceOptions = [
  { value: "0-2", label: "0–2 years" },
  { value: "2-5", label: "2–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10-15", label: "10–15 years" },
  { value: "15+", label: "15+ years" },
];

export function OnboardingQuestion2() {
  const navigate = useNavigate();
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedExperience) {
      navigate("/onboarding/3");
    }
  };

  return (
    <div className="h-full bg-[#001A0F] flex flex-col overflow-hidden relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between flex-shrink-0 relative z-10">
        <button
          onClick={() => navigate("/onboarding/1")}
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
          <div className="h-full bg-[#A4C3B2] w-[50%] transition-all"></div>
        </div>
        <p className="text-xs text-[#A4C3B2] mt-2 text-right" style={{ fontFamily: "'Inter', sans-serif" }}>
          Step 2 of 4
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
              How many years of professional experience do you have?
            </h2>

            <div className="space-y-3 mb-8">
              {experienceOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedExperience(option.value)}
                  className={`w-full text-left px-6 py-4 border-2 transition-all ${
                    selectedExperience === option.value
                      ? "bg-[#6B9080] text-[#001A0F] border-[#6B9080]"
                      : "bg-[#1A3A2E] border-[#2F5D4E] text-[#EAF4F4] hover:border-[#6B9080]"
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Why this question */}
            <div className="bg-[#1A3A2E] p-6 shadow-sm border border-[#2F5D4E]">
              <h3 className="mb-2 text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Why this question?
              </h3>
              <p className="text-[#A4C3B2] text-[13px]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Your experience level helps us recommend appropriate career milestones, learning paths, and mentorship opportunities that match where you are in your professional journey.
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
            disabled={!selectedExperience}
            className={`w-full py-4 px-6 transition-all ${
              selectedExperience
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