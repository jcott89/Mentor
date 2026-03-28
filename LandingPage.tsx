import { Target, TrendingUp, Sparkles, BookOpen } from "lucide-react";
import { useNavigate } from "react-router";
import { ChalkTarget, ChalkTrendingUp, ChalkSparkles, ChalkBookOpen } from "../components/ChalkIcons";
import backgroundImage from "figma:asset/4936b6e1e80cec6fbb52ad2a9c62d140e823778a.png";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div 
      className="h-full bg-[#06141B] flex flex-col overflow-hidden relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      
      {/* Header */}
      <header className="px-6 py-4 flex-shrink-0 relative z-10">
        <h1 className="text-2xl text-[#CCD0CF]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Mentor
        </h1>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto relative z-10">
        <main className="px-6 py-8 flex flex-col h-full">
          <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
            <h2 
              className="leading-tight text-[36px] mx-[0px] mt-[0px] mb-[24px] text-center text-[#ffffff]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Unlock your career potential
            </h2>
            
            <p className="text-[#ffffff] text-center mx-[0px] mt-[0px] mb-[32px] text-[15px]" style={{ fontFamily: "'Forum', serif" }}>
              Personalized guidance, actionable insights, and proven strategies to achieve your career goals
            </p>

            {/* Benefits Section */}
            <div className="grid grid-cols-2 gap-4 mb-8 flex-1">
              

              

              

              
            </div>

            {/* Buttons at bottom */}
            <div className="space-y-4 pb-4">
              <p className="text-[#ffffff] text-center font-bold text-[20px] mx-[0px] mt-[0px] mb-[50px]" style={{ fontFamily: "'Playfair Display SC', serif" }}>Y<span className="italic">our pocket career, rocket!</span></p>
              <button
                onClick={() => navigate("/signup")}
                className="w-full bg-[#2F5D4E] text-[#CCD0CF] py-4 px-6 transition-all hover:bg-[#3D6B5A]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Begin Now
              </button>
              
              <button
                onClick={() => navigate("/signup")}
                className="w-full py-2 hover:text-[#CCD0CF] transition-colors text-[#000000]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Or Sign In
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}