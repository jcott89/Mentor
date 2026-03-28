import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ChalkBackground } from "../components/ChalkBackground";

export function SignUpPage() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/onboarding/1");
  };

  return (
    <div className="h-full bg-[#001A0F] flex flex-col overflow-hidden relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center flex-shrink-0 relative z-10">
        <button
          onClick={() => navigate("/")}
          className="mr-4 p-2 rounded-full hover:bg-[#1A3A2E] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#EAF4F4]" />
        </button>
        <h1 className="text-xl text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Mentor
        </h1>
      </header>

      {/* Progress Indicator */}
      <div className="px-6 py-2 flex-shrink-0 relative z-10">
        <div className="h-1 bg-[#2F5D4E] rounded-full overflow-hidden">
          <div className="h-full bg-[#A4C3B2] w-[0%]"></div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto relative z-10">
        <main className="px-6 py-8 pb-32">
          <div className="max-w-md mx-auto">
            <h2 
              className="text-4xl mb-3 leading-tight text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Small steps. Big growth.
            </h2>
            
            <p className="text-[#A4C3B2] mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              Let's begin your journey to career success
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="firstName" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  First Name
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="John"
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>

              <div>
                <Label htmlFor="lastName" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>

              <div>
                <Label htmlFor="birthday" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Birthday
                </Label>
                <Input
                  id="birthday"
                  type="date"
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>

              <div>
                <Label htmlFor="email" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>

              <div>
                <Label htmlFor="password" className="block mb-2 text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#1A3A2E] border border-[#2F5D4E] text-[#EAF4F4] placeholder:text-[#6B9080] px-4 py-3 focus:border-[#6B9080] focus:ring-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>
            </form>
          </div>
        </main>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="px-6 py-6 bg-[#001A0F] border-t border-[#2F5D4E] flex-shrink-0 relative z-10">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleSubmit}
            className="w-full bg-[#6B9080] text-[#001A0F] py-4 px-6 transition-all hover:bg-[#A4C3B2]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}