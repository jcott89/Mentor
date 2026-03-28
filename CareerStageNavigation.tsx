import { ChevronLeft, MapPin, Compass, Target, Route, Lightbulb, TrendingUp, RefreshCw } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

export function CareerStageNavigation() {
  const navigate = useNavigate();
  
  // Current Stage Assessment
  const [currentSkills, setCurrentSkills] = useState("");
  const [currentValues, setCurrentValues] = useState("");
  const [careerHighs, setCareerHighs] = useState("");
  const [careerLows, setCareerLows] = useState("");
  const [skillGap, setSkillGap] = useState("");

  // Goal Setting
  const [shortTermGoal, setShortTermGoal] = useState("");
  const [longTermGoal, setLongTermGoal] = useState("");
  const [targetRole, setTargetRole] = useState("");

  // Action Planning
  const [milestone1, setMilestone1] = useState("");
  const [milestone2, setMilestone2] = useState("");
  const [milestone3, setMilestone3] = useState("");
  const [networkingPlan, setNetworkingPlan] = useState("");

  const handleSaveNavigation = () => {
    if (currentSkills.trim() || shortTermGoal.trim() || milestone1.trim()) {
      alert("Career navigation plan saved! Review it monthly and adjust as needed.");
      // Save logic here
    } else {
      alert("Please complete at least one section from each stage.");
    }
  };

  return (
    <div className="min-h-full bg-[#001A0F] relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="sticky top-0 bg-[#001A0F]/95 backdrop-blur-sm border-b border-[#2F5D4E] z-20 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/career-plan")}
            className="text-[#A4C3B2] hover:text-[#EAF4F4] transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Career Stage Navigation
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-8 pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-[#EAF4F4] leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Navigate Your Career Journey
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Your career is a road trip, not a ladder. This structured process helps you identify where you are, where you want to go, and how to get there — with room for pivots and detours along the way.
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Career development is not linear. It's exploratory, adaptive, and uniquely yours.
            </p>
          </div>

          {/* The 4-Stage Navigation Framework */}
          <div className="mb-12 bg-[#1A3A2E] border border-[#6B9080] p-6">
            <h3 
              className="text-lg md:text-xl mb-4 text-center text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The 4-Stage Navigation Framework
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="bg-[#001A0F] border border-[#6B9080] p-4 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#001A0F]" />
                  </div>
                </div>
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Stage 1
                </h4>
                <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Where am I now?
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#6B9080] p-4 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <Compass className="w-5 h-5 text-[#001A0F]" />
                  </div>
                </div>
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Stage 2
                </h4>
                <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Where do I want to be?
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#6B9080] p-4 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <Route className="w-5 h-5 text-[#001A0F]" />
                  </div>
                </div>
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Stage 3
                </h4>
                <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  How do I get there?
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#6B9080] p-4 text-center">
                <div className="flex justify-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-[#001A0F]" />
                  </div>
                </div>
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Stage 4
                </h4>
                <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Review & Adapt
                </p>
              </div>
            </div>
          </div>

          {/* Stage 1: Where Am I Now? */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 
                    className="text-lg md:text-xl mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Stage 1: Assessment of Current Stage
                  </h3>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Understanding where you are is the foundation for knowing where to go next. Conduct an honest self-assessment.
                  </p>

                  {/* Self-Assessment */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-4">
                    <h4 className="text-base text-[#EAF4F4] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Self-Assessment
                    </h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Current Skills (Technical & Soft Skills)
                        </label>
                        <textarea
                          value={currentSkills}
                          onChange={(e) => setCurrentSkills(e.target.value)}
                          className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Project management, Python programming, team leadership, communication..."
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Values, Interests & Motivations
                        </label>
                        <textarea
                          value={currentValues}
                          onChange={(e) => setCurrentValues(e.target.value)}
                          className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., I value autonomy, lifelong learning, and making an impact. I'm motivated by solving complex problems..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Lifeline Exercise */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-4">
                    <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Lifeline Exercise
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Reflect on your professional journey. What were the highs and lows?
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Career Highs (Achievements, Wins, Turning Points)
                        </label>
                        <textarea
                          value={careerHighs}
                          onChange={(e) => setCareerHighs(e.target.value)}
                          className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Promoted to manager in 2024, launched successful product in 2023, earned certification in 2022..."
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Career Lows (Challenges, Setbacks, Lessons Learned)
                        </label>
                        <textarea
                          value={careerLows}
                          onChange={(e) => setCareerLows(e.target.value)}
                          className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Struggled with work-life balance in 2023, project failure taught me importance of communication..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Gap Analysis */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Gap Analysis
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Compare your current skills against your desired role. What's missing?
                    </p>
                    
                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Skills Gap (What I need to develop)
                      </label>
                      <textarea
                        value={skillGap}
                        onChange={(e) => setSkillGap(e.target.value)}
                        className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Need to develop public speaking skills, learn advanced Excel/data analysis, gain experience managing larger teams..."
                      />
                    </div>
                  </div>

                  <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        Understanding your starting point helps you create a realistic, personalized career plan rather than following someone else's path.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 2: Where Do I Want to Be? */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <div className="flex items-start gap-3 mb-4">
                <Compass className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 
                    className="text-lg md:text-xl mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Stage 2: Occupational Exploration & Goal Setting
                  </h3>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Define your destination. What does success look like for you in 1–2 years? In 5+ years?
                  </p>

                  {/* Defining Goals */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-4">
                    <h4 className="text-base text-[#EAF4F4] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Defining Goals
                    </h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Short-Term Goal (1–2 years)
                        </label>
                        <input
                          type="text"
                          value={shortTermGoal}
                          onChange={(e) => setShortTermGoal(e.target.value)}
                          className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Get promoted to Senior Developer, earn PMP certification, lead a team of 3-5 people"
                        />
                      </div>

                      <div>
                        <label 
                          className="block text-sm text-[#A4C3B2] mb-2"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          Long-Term Goal (5+ years)
                        </label>
                        <input
                          type="text"
                          value={longTermGoal}
                          onChange={(e) => setLongTermGoal(e.target.value)}
                          className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Become VP of Engineering, start my own consulting business, transition into executive leadership"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Profiling Roles */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Profiling Target Role
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Research your target role. What competencies are required? Who can you shadow or speak with?
                    </p>
                    
                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Target Role Research
                      </label>
                      <textarea
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Target Role: Engineering Manager. Required: 5+ years experience, team leadership, budget management, strategic planning. People to connect with: Sarah (current EM at Company X), LinkedIn group for Engineering Leaders..."
                      />
                    </div>
                  </div>

                  <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        Make your goals SMART: Specific, Measurable, Achievable, Relevant, and Time-bound. Research real job descriptions to understand what's truly required.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 3: How Do I Get There? */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <div className="flex items-start gap-3 mb-4">
                <Route className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 
                    className="text-lg md:text-xl mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Stage 3: Action Planning & Skill Acquisition
                  </h3>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Break your goals into actionable steps. Create your roadmap from where you are to where you want to be.
                  </p>

                  {/* Milestone Setting */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-4">
                    <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Milestone Setting
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      What are the key milestones on your journey? Break big goals into smaller wins.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold mt-1">
                          1
                        </div>
                        <input
                          type="text"
                          value={milestone1}
                          onChange={(e) => setMilestone1(e.target.value)}
                          className="flex-1 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Complete AWS certification by June 2026"
                        />
                      </div>

                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold mt-1">
                          2
                        </div>
                        <input
                          type="text"
                          value={milestone2}
                          onChange={(e) => setMilestone2(e.target.value)}
                          className="flex-1 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Lead a cross-functional project by September 2026"
                        />
                      </div>

                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold mt-1">
                          3
                        </div>
                        <input
                          type="text"
                          value={milestone3}
                          onChange={(e) => setMilestone3(e.target.value)}
                          className="flex-1 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                          placeholder="e.g., Speak at industry conference by December 2026"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Networking and Mentorship */}
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Networking & Mentorship Plan
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Who can help you? Cultivate relationships with mentors, peers, and industry professionals.
                    </p>
                    
                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Your Networking Strategy
                      </label>
                      <textarea
                        value={networkingPlan}
                        onChange={(e) => setNetworkingPlan(e.target.value)}
                        className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Attend 2 industry meetups per month, schedule coffee chats with 3 senior engineers, find a mentor through company mentorship program, join Tech Leaders Slack community..."
                      />
                    </div>
                  </div>

                  <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        Document your roadmap: steps, resources needed, timeline, and who can help. Review this monthly and track your progress toward each milestone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stage 4: Review & Adaptation */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <div className="flex items-start gap-3 mb-4">
                <RefreshCw className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 
                    className="text-lg md:text-xl mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Stage 4: Review & Adaptation
                  </h3>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Your career plan should be a living document. Regular reviews keep you on track and allow for necessary pivots.
                  </p>

                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-4">
                    <h4 className="text-base text-[#EAF4F4] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Regular Review Schedule
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-[#001A0F] border border-[#2F5D4E]">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-xs font-semibold">
                            M
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Monthly Check-In
                          </p>
                          <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Review progress on current milestones. Adjust weekly actions if needed. Celebrate small wins.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-[#001A0F] border border-[#2F5D4E]">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-xs font-semibold">
                            Q
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Quarterly Review
                          </p>
                          <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Assess if your goals still align with your values. Update milestones based on new opportunities or changes in priorities.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-[#001A0F] border border-[#2F5D4E]">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-xs font-semibold">
                            Y
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Annual Reflection
                          </p>
                          <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Complete reassessment of Stage 1. Update your lifeline. Set new short-term and long-term goals.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <h4 className="text-base text-[#EAF4F4] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Adaptability Questions
                    </h4>
                    <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Ask yourself these questions during each review:
                    </p>
                    
                    <ul className="text-sm text-[#A4C3B2] space-y-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080] mt-1">•</span>
                        <span>Is this path still fulfilling and aligned with my values?</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080] mt-1">•</span>
                        <span>What unexpected opportunities or challenges have emerged?</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080] mt-1">•</span>
                        <span>Do I need to pivot, pause, or accelerate my timeline?</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080] mt-1">•</span>
                        <span>What have I learned that changes my perspective on my goals?</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080] mt-1">•</span>
                        <span>Am I still excited about my destination, or has it changed?</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        Flexibility is strength. The best career plans adapt to new information, interests, and market changes. Don't be afraid to recalibrate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Save Navigation Plan */}
          <div className="mb-12">
            <button
              onClick={handleSaveNavigation}
              className="w-full bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-4 px-6 font-semibold text-base transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Save My Career Navigation Plan
            </button>
          </div>

          {/* Common Navigation Models */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-12">
            <h3 
              className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Common Career Navigation Models
            </h3>
            <p className="text-sm text-[#A4C3B2] mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              These frameworks can help structure your career planning:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  SCAN Model
                </h4>
                <p className="text-xs text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#6B9080]">S</span>elf-awareness → <span className="text-[#6B9080]">C</span>areer exploration → <span className="text-[#6B9080]">A</span>rriving at decision → <span className="text-[#6B9080]">N</span>ext steps
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  4-Step Navigation
                </h4>
                <p className="text-xs text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#6B9080]">Propel</span> (start) → <span className="text-[#6B9080]">Pivot</span> (change) → <span className="text-[#6B9080]">Position</span> (ascend) → <span className="text-[#6B9080]">Plan</span> (return)
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  DEAP Stages
                </h4>
                <p className="text-xs text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#6B9080]">D</span>iscover → <span className="text-[#6B9080]">E</span>xplore → <span className="text-[#6B9080]">A</span>chieve → <span className="text-[#6B9080]">P</span>rogress
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-sm text-[#EAF4F4] font-semibold mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Road Trip Mindset
                </h4>
                <p className="text-xs text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Your career is a journey with scenic routes, detours, and rest stops — not a rigid ladder to climb.
                </p>
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center">
            <p 
              className="text-lg md:text-xl text-[#EAF4F4] italic leading-relaxed mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle."
            </p>
            <p 
              className="text-sm text-[#6B9080]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              — Steve Jobs
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
