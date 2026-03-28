import { ChevronLeft, Target, Compass, TrendingUp, Brain, BookOpen, CheckCircle, Map, Star } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

const learningModules = [
  {
    id: 1,
    title: "SMART Goals Mastery",
    description: "Transform vague dreams into concrete, achievable career objectives.",
    duration: "10 min"
  },
  {
    id: 2,
    title: "The T-Shaped Professional",
    description: "Balance deep expertise with broad knowledge for career flexibility.",
    duration: "8 min"
  },
  {
    id: 3,
    title: "Career Stage Navigation",
    description: "Understand where you are: Apprentice, Professional, Mentor, or Visionary.",
    duration: "9 min"
  },
  {
    id: 4,
    title: "Skills Gap Analysis",
    description: "Bridge the distance between your current and target role.",
    duration: "11 min"
  }
];

const mentalModels = [
  {
    title: "The 3 Career Scenarios Model",
    description: "Always have three viable paths:\n1. Your current trajectory\n2. A pivot option\n3. A wild card choice"
  },
  {
    title: "Career Compound Interest",
    description: "Small, consistent investments in your skills today create exponential growth tomorrow.\n1% better each week = 67% better in a year."
  },
  {
    title: "The Adjacent Possible",
    description: "Your next career move is limited to what's adjacent to your current position.\nFocus on opening new doors, not leaping to distant destinations."
  }
];

export function CareerPlan() {
  const navigate = useNavigate();
  
  // Ikigai Framework States
  const [whatYouLove, setWhatYouLove] = useState("");
  const [whatYouAreGoodAt, setWhatYouAreGoodAt] = useState("");
  const [whatWorldNeeds, setWhatWorldNeeds] = useState("");
  const [whatYouCanBePaid, setWhatYouCanBePaid] = useState("");

  // SMART Goal States
  const [smartGoal, setSmartGoal] = useState({
    specific: "",
    measurable: "",
    achievable: "",
    relevant: "",
    timeBound: ""
  });

  // Odyssey Plans States
  const [odysseyPlan1, setOdysseyPlan1] = useState("");
  const [odysseyPlan2, setOdysseyPlan2] = useState("");
  const [odysseyPlan3, setOdysseyPlan3] = useState("");

  // T-Shaped Skills
  const [deepSkill, setDeepSkill] = useState("");
  const [broadSkills, setBroadSkills] = useState("");

  // Skills Gap Analysis
  const [currentSkills, setCurrentSkills] = useState("");
  const [targetSkills, setTargetSkills] = useState("");
  const [skillsToLearn, setSkillsToLearn] = useState("");

  // Mock progress data
  const modulesCompleted = 2;
  const goalsSet = 5;
  const planningStreak = 3;

  const handleSaveIkigai = () => {
    if (whatYouLove.trim() || whatYouAreGoodAt.trim() || whatWorldNeeds.trim() || whatYouCanBePaid.trim()) {
      alert("Ikigai framework saved! You're one step closer to clarity.");
      // Save logic here
    }
  };

  const handleSaveSmartGoal = () => {
    if (smartGoal.specific.trim() && smartGoal.measurable.trim() && smartGoal.timeBound.trim()) {
      alert("SMART goal created! Now turn it into action steps.");
      // Save logic here
    }
  };

  return (
    <div className="min-h-full bg-[#001A0F] relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="sticky top-0 bg-[#001A0F]/95 backdrop-blur-sm border-b border-[#2F5D4E] z-20 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[#A4C3B2] hover:text-[#EAF4F4] transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Build a Career Plan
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
              Design Your Career Path
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A career without a plan is a journey without a map. Use these frameworks to create clarity, direction, and actionable steps toward your professional goals.
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The best career plan is one that evolves with you — review and adjust quarterly.
            </p>
          </div>

          {/* Today's Planning Exercise - Ikigai Framework */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#6B9080] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Today's Exercise: Find Your Ikigai
              </h3>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Ikigai is a Japanese concept meaning "reason for being." Answer these four questions to find the intersection of passion, mission, vocation, and profession.
              </p>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What do you love? (Passion)
                  </label>
                  <textarea
                    value={whatYouLove}
                    onChange={(e) => setWhatYouLove(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What activities make you lose track of time? What topics fascinate you?"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What are you good at? (Profession)
                  </label>
                  <textarea
                    value={whatYouAreGoodAt}
                    onChange={(e) => setWhatYouAreGoodAt(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What skills do others ask you for help with? What comes naturally to you?"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What does the world need? (Mission)
                  </label>
                  <textarea
                    value={whatWorldNeeds}
                    onChange={(e) => setWhatWorldNeeds(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What problems do you want to solve? How can you contribute to others?"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What can you be paid for? (Vocation)
                  </label>
                  <textarea
                    value={whatYouCanBePaid}
                    onChange={(e) => setWhatYouCanBePaid(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What valuable skills do you have? What would people pay you to do?"
                  />
                </div>
              </div>

              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-6">
                <p 
                  className="text-xs text-[#6B9080] mb-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  💡 Your Ikigai lives at the intersection of all four answers
                </p>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Review your answers above. Where do they overlap? That intersection is your career sweet spot.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleSaveIkigai}
                  className="flex-1 bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Save My Ikigai
                </button>
                <button
                  className="text-[#6B9080] hover:text-[#A4C3B2] py-3 px-6 font-medium transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Skip
                </button>
              </div>
            </div>
          </div>

          {/* Learning Modules */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Career Planning Modules
            </h3>
            <div className="space-y-4">
              {learningModules.map((module) => (
                <div
                  key={module.id}
                  className="bg-[#1A3A2E] border border-[#2F5D4E] p-5 hover:border-[#6B9080] transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h4 
                        className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {module.title}
                      </h4>
                      <p 
                        className="text-sm text-[#A4C3B2] leading-relaxed"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {module.description}
                      </p>
                    </div>
                    <span 
                      className="text-xs text-[#6B9080] whitespace-nowrap"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {module.duration}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      if (module.id === 1) {
                        navigate("/smart-goals");
                      } else if (module.id === 2) {
                        navigate("/t-shaped-professional");
                      } else if (module.id === 3) {
                        navigate("/career-stage-navigation");
                      }
                    }}
                    className="bg-[#2F5D4E] hover:bg-[#6B9080] text-[#EAF4F4] hover:text-[#001A0F] py-2 px-4 text-sm font-medium transition-colors w-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Start Lesson
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Career Planning Mental Models */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Career Planning Mental Models
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mentalModels.map((model, index) => (
                <div
                  key={index}
                  className="bg-[#1A3A2E] border border-[#2F5D4E] p-5"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <Brain className="w-5 h-5 text-[#6B9080] flex-shrink-0 mt-1" />
                    <h4 
                      className="text-base text-[#EAF4F4] leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {model.title}
                    </h4>
                  </div>
                  <p 
                    className="text-sm text-[#A4C3B2] leading-relaxed whitespace-pre-line"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {model.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Planning Exercises */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Practical Planning Exercises
            </h3>
            
            {/* SMART Goal Builder */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                SMART Goal Builder
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Create a goal that is Specific, Measurable, Achievable, Relevant, and Time-bound.
              </p>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080]">S</span>pecific: What exactly do you want to achieve?
                  </label>
                  <input
                    type="text"
                    value={smartGoal.specific}
                    onChange={(e) => setSmartGoal({...smartGoal, specific: e.target.value})}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Become a Senior Product Manager at a tech company"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080]">M</span>easurable: How will you track progress?
                  </label>
                  <input
                    type="text"
                    value={smartGoal.measurable}
                    onChange={(e) => setSmartGoal({...smartGoal, measurable: e.target.value})}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Apply to 20 positions, get 5 interviews, receive 2 offers"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080]">A</span>chievable: What steps will you take?
                  </label>
                  <input
                    type="text"
                    value={smartGoal.achievable}
                    onChange={(e) => setSmartGoal({...smartGoal, achievable: e.target.value})}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Complete PM certification, update portfolio, network with 10 PMs"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080]">R</span>elevant: Why does this matter to you?
                  </label>
                  <input
                    type="text"
                    value={smartGoal.relevant}
                    onChange={(e) => setSmartGoal({...smartGoal, relevant: e.target.value})}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Aligns with my passion for building products and leading teams"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080]">T</span>ime-bound: By when will you achieve this?
                  </label>
                  <input
                    type="text"
                    value={smartGoal.timeBound}
                    onChange={(e) => setSmartGoal({...smartGoal, timeBound: e.target.value})}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Within the next 12 months (by March 2027)"
                  />
                </div>
              </div>

              <button
                onClick={handleSaveSmartGoal}
                className="w-full bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Save SMART Goal
              </button>
            </div>

            {/* Odyssey Plans - 3 Career Scenarios */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Odyssey Plans: 3 Different Five-Year Paths
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Explore three different possible versions of your life in 5 years. This removes the pressure of "the one right choice."
              </p>
              
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Path 1: Current Trajectory
                  </label>
                  <textarea
                    value={odysseyPlan1}
                    onChange={(e) => setOdysseyPlan1(e.target.value)}
                    className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="If you continue on your current path for 5 years, where will you be? What role? What skills? What lifestyle?"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Path 2: The Pivot
                  </label>
                  <textarea
                    value={odysseyPlan2}
                    onChange={(e) => setOdysseyPlan2(e.target.value)}
                    className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="If your current path disappeared, what adjacent career would you pursue? What would that 5-year journey look like?"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Path 3: The Wild Card
                  </label>
                  <textarea
                    value={odysseyPlan3}
                    onChange={(e) => setOdysseyPlan3(e.target.value)}
                    className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="If money and judgment weren't factors, what would you do? Dream big and describe your ideal 5-year vision."
                  />
                </div>
              </div>
            </div>

            {/* T-Shaped Skills Mapper */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                T-Shaped Skills Mapper
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Identify your deep expertise (the vertical) and your broad knowledge areas (the horizontal) to maximize career flexibility.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Deep Skill (Your Expertise)
                  </label>
                  <input
                    type="text"
                    value={deepSkill}
                    onChange={(e) => setDeepSkill(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Data Analysis, UX Design, Software Development, Marketing Strategy"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Broad Skills (Complementary Knowledge)
                  </label>
                  <textarea
                    value={broadSkills}
                    onChange={(e) => setBroadSkills(e.target.value)}
                    className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="List 5-8 skills you have working knowledge of (e.g., Communication, Project Management, Basic Coding, Business Strategy, etc.)"
                  />
                </div>
              </div>
            </div>

            {/* Skills Gap Analysis */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Skills Gap Analysis
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Identify the gap between where you are and where you want to be. This becomes your learning roadmap.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Current Skills (What you have now)
                  </label>
                  <textarea
                    value={currentSkills}
                    onChange={(e) => setCurrentSkills(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="List your current skills and competencies..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Target Role Skills (What you need)
                  </label>
                  <textarea
                    value={targetSkills}
                    onChange={(e) => setTargetSkills(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Research your dream role and list required skills..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Skills to Develop (The Gap)
                  </label>
                  <textarea
                    value={skillsToLearn}
                    onChange={(e) => setSkillsToLearn(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What skills do you need to learn or strengthen? Prioritize the top 3-5..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Career Stage Indicator */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The 4-Stage Career Model
              </h3>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Understanding your current stage helps you set appropriate goals and expectations.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-sm font-semibold">
                      1
                    </div>
                    <h4 
                      className="text-base text-[#EAF4F4]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Apprentice
                    </h4>
                  </div>
                  <p 
                    className="text-sm text-[#A4C3B2] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Learning phase. Focus: Absorb knowledge, build foundation, make mistakes safely.
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-sm font-semibold">
                      2
                    </div>
                    <h4 
                      className="text-base text-[#EAF4F4]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Professional
                    </h4>
                  </div>
                  <p 
                    className="text-sm text-[#A4C3B2] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Mastery phase. Focus: Deep expertise, consistent delivery, building reputation.
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-sm font-semibold">
                      3
                    </div>
                    <h4 
                      className="text-base text-[#EAF4F4]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Mentor
                    </h4>
                  </div>
                  <p 
                    className="text-sm text-[#A4C3B2] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Teaching phase. Focus: Share knowledge, develop others, multiply your impact.
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#2F5D4E] flex items-center justify-center text-[#A4C3B2] text-sm font-semibold">
                      4
                    </div>
                    <h4 
                      className="text-base text-[#EAF4F4]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Visionary
                    </h4>
                  </div>
                  <p 
                    className="text-sm text-[#A4C3B2] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Leadership phase. Focus: Set direction, inspire change, shape the future.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Career Planning Progress */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Your Planning Progress
              </h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <BookOpen className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {modulesCompleted}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Modules completed
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Target className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {goalsSet}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Goals set
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {planningStreak}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Week streak
                  </div>
                </div>
              </div>

              <p 
                className="text-center text-sm text-[#6B9080] italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                A plan without action is just a dream. Schedule weekly check-ins.
              </p>
            </div>
          </div>

          {/* Quarterly Review Reminder */}
          <div className="bg-[#1A3A2E] border border-[#6B9080] p-6 mb-12">
            <div className="flex items-start gap-4">
              <Map className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
              <div>
                <h4 
                  className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Career Plan Review Cycle
                </h4>
                <p 
                  className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Your career plan should be a living document. Review and adjust quarterly:
                </p>
                <ul className="text-sm text-[#A4C3B2] space-y-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                    <span>What progress have I made toward my goals?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                    <span>What obstacles did I encounter and how did I respond?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                    <span>Do my goals still align with my values and vision?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                    <span>What adjustments do I need to make for next quarter?</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quote or Insight */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center">
            <p 
              className="text-lg md:text-xl text-[#EAF4F4] italic leading-relaxed mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "A goal without a plan is just a wish."
            </p>
            <p 
              className="text-sm text-[#6B9080]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              — Antoine de Saint-Exupéry
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}