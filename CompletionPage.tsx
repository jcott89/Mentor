import { useNavigate } from "react-router";
import { CheckCircle2 } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { ChalkCheck } from "../components/ChalkIcons";

export function CompletionPage() {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-[#001A0F] flex flex-col items-center justify-center px-6 relative">
      <ChalkBackground />
      
      <div className="max-w-md mx-auto text-center relative z-10">
        <div className="flex items-center justify-center mx-auto mb-6">
          <ChalkCheck className="w-20 h-20" />
        </div>
        
        <h1 
          className="text-4xl mb-4 leading-tight text-[#EAF4F4]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          You're all set!
        </h1>
        
        <p className="text-lg text-[#A4C3B2] mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          Your personalized career journey begins now. We're excited to help you unlock your full potential.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-[#6B9080] text-[#001A0F] py-4 px-6 transition-all hover:bg-[#A4C3B2]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}