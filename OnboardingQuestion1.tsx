import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ChalkBackground } from "../components/ChalkBackground";

export function OnboardingQuestion1() {
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState("");
  const [industry, setIndustry] = useState("");

  const handleContinue = () => {
    navigate("/onboarding/2");
  };

  return (
    <div className="h-full bg-[#001A0F] flex flex-col overflow-hidden relative">
      <ChalkBackground />

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between flex-shrink-0 relative z-10">
        <button
          onClick={() => navigate("/signup")}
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
          <div className="h-full bg-[#A4C3B2] w-[25%] transition-all"></div>
        </div>
        <p className="text-xs text-[#A4C3B2] mt-2 text-right" style={{ fontFamily: "'Inter', sans-serif" }}>
          Step 1 of 4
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
              What is your current job title or most recent role, and in which industry do you primarily work?
            </h2>

            <div className="space-y-5 mb-8">
              <div>
                <Label htmlFor="jobTitle" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Job Title
                </Label>
                <Input
                  id="jobTitle"
                  type="text"
                  placeholder="e.g., Product Manager"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>

              <div>
                <Label htmlFor="industry" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Industry
                </Label>
                <Input
                  id="industry"
                  type="text"
                  placeholder="e.g., Technology"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>
            </div>

            {/* Why this question */}
            <div className="bg-[#1A3A2E] p-6 shadow-sm border border-[#2F5D4E]">
              <h3 className="mb-2 text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Why this question?
              </h3>
              <p className="text-[#A4C3B2] text-[13px]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Understanding your current role and industry helps us tailor your career development path with relevant insights and opportunities specific to your field.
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
            className="w-full bg-[#6B9080] text-[#001A0F] py-4 px-6 transition-all hover:bg-[#A4C3B2]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}