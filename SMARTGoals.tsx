import { ChevronLeft, Target, CheckCircle, XCircle, Lightbulb } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

export function SMARTGoals() {
  const navigate = useNavigate();
  
  const [goalSpecific, setGoalSpecific] = useState("");
  const [goalMeasurable, setGoalMeasurable] = useState("");
  const [goalAchievable, setGoalAchievable] = useState("");
  const [goalRelevant, setGoalRelevant] = useState("");
  const [goalTimeBound, setGoalTimeBound] = useState("");

  const handleSaveGoal = () => {
    if (goalSpecific.trim() && goalMeasurable.trim() && goalTimeBound.trim()) {
      alert("SMART goal saved! Now break it into weekly action steps.");
      // Save logic here
    } else {
      alert("Please complete at least the Specific, Measurable, and Time-bound fields.");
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
            SMART Goals Mastery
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
              Transform Dreams Into Achievable Goals
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The SMART framework turns vague aspirations into concrete, actionable goals that you can actually achieve.
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A well-defined goal is halfway to being accomplished.
            </p>
          </div>

          {/* What is SMART */}
          <div className="mb-12 bg-[#1A3A2E] border border-[#6B9080] p-6">
            <div className="flex items-start gap-3 mb-4">
              <Target className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
              <div>
                <h3 
                  className="text-lg md:text-xl mb-3 text-[#EAF4F4]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  What Makes a Goal SMART?
                </h3>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  SMART is an acronym that stands for Specific, Measurable, Achievable, Relevant, and Time-bound. Each element helps transform wishful thinking into a strategic plan.
                </p>
              </div>
            </div>
          </div>

          {/* The 5 SMART Components */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The 5 Elements of a SMART Goal
            </h3>

            {/* Specific */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-3 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-[#6B9080] text-2xl mr-2">S</span>pecific
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Define exactly what you want to achieve, who is involved, and what steps are necessary. Vague goals like "I want to get a better job" should become "I want to gain a project management certification to move into a project manager role".
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-xs text-[#A4C3B2] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Too Vague
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I want to get a better job"
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#6B9080] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080]" />
                    <span className="text-xs text-[#6B9080] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Specific
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I want to gain a project management certification to move into a project manager role"
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Ask yourself: What exactly do I want to accomplish? Why is this important? Who needs to be involved? What resources do I need?
                  </p>
                </div>
              </div>
            </div>

            {/* Measurable */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-3 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-[#6B9080] text-2xl mr-2">M</span>easurable
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Include numerical or tangible indicators to track progress and identify when you have met the goal (e.g., "apply for 5 jobs," "increase sales by 10%").
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-xs text-[#A4C3B2] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Not Measurable
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I want to apply for jobs"
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#6B9080] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080]" />
                    <span className="text-xs text-[#6B9080] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Measurable
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I want to apply for 5 project manager positions per week"
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Ask yourself: How much? How many? How will I know when it's accomplished? What are the indicators of progress?
                  </p>
                </div>
              </div>
            </div>

            {/* Achievable */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-3 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-[#6B9080] text-2xl mr-2">A</span>chievable
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Set realistic goals that challenge your abilities but are achievable within your current resources and skill set, rather than impossible, unattainable goals.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-xs text-[#A4C3B2] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Unrealistic
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "Become CEO of a Fortune 500 company in 6 months with no prior management experience"
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#6B9080] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080]" />
                    <span className="text-xs text-[#6B9080] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Achievable
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "Complete a leadership course and lead a small team project within the next 6 months"
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Ask yourself: Do I have the resources to accomplish this? Have others succeeded with similar resources? Is this realistic given my constraints?
                  </p>
                </div>
              </div>
            </div>

            {/* Relevant */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-3 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-[#6B9080] text-2xl mr-2">R</span>elevant
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Ensure the goal aligns with your long-term career aspirations, personal values, and current professional objectives.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-xs text-[#A4C3B2] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Not Aligned
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "Learn advanced calculus" (when your goal is to become a marketing manager)
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#6B9080] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080]" />
                    <span className="text-xs text-[#6B9080] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Relevant
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "Complete a digital marketing analytics certification" (to become a marketing manager)
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Ask yourself: Does this matter to my career? Is this the right time? Does it align with my other goals? Is it worth the effort?
                  </p>
                </div>
              </div>
            </div>

            {/* Time-bound */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-3 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-[#6B9080] text-2xl mr-2">T</span>ime-bound
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Set a specific, realistic deadline (e.g., "in 3 months" or "by December 31st") to create urgency and focus.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-xs text-[#A4C3B2] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      No Deadline
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I'll get my certification someday"
                  </p>
                </div>
                
                <div className="bg-[#001A0F] border border-[#6B9080] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#6B9080]" />
                    <span className="text-xs text-[#6B9080] uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Time-bound
                    </span>
                  </div>
                  <p className="text-sm text-[#EAF4F4]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "I will complete my PMP certification by June 30th, 2026"
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Ask yourself: When will I achieve this? What can I do today? What can I accomplish in 6 months? What milestones mark my progress?
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Build Your SMART Goal */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#6B9080] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Build Your SMART Goal
              </h3>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Now it's your turn. Use this template to create your own SMART goal.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080] font-semibold">Specific:</span> What exactly do you want to achieve?
                  </label>
                  <input
                    type="text"
                    value={goalSpecific}
                    onChange={(e) => setGoalSpecific(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Earn a Google Analytics certification to transition into a data analyst role"
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080] font-semibold">Measurable:</span> How will you track progress?
                  </label>
                  <input
                    type="text"
                    value={goalMeasurable}
                    onChange={(e) => setGoalMeasurable(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Complete all 8 course modules and pass the certification exam with 80%+"
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080] font-semibold">Achievable:</span> What steps will you take?
                  </label>
                  <input
                    type="text"
                    value={goalAchievable}
                    onChange={(e) => setGoalAchievable(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Study 5 hours per week, complete practice exams, join study group"
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080] font-semibold">Relevant:</span> Why does this matter to you?
                  </label>
                  <input
                    type="text"
                    value={goalRelevant}
                    onChange={(e) => setGoalRelevant(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Aligns with my passion for data and opens career opportunities in analytics"
                  />
                </div>

                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span className="text-[#6B9080] font-semibold">Time-bound:</span> By when will you achieve this?
                  </label>
                  <input
                    type="text"
                    value={goalTimeBound}
                    onChange={(e) => setGoalTimeBound(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., By September 1st, 2026"
                  />
                </div>
              </div>

              {/* Goal Summary */}
              {(goalSpecific || goalMeasurable || goalTimeBound) && (
                <div className="bg-[#001A0F] border border-[#6B9080] p-4 mb-6">
                  <p className="text-xs text-[#6B9080] mb-2 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Your SMART Goal:
                  </p>
                  <p className="text-sm text-[#EAF4F4] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {goalSpecific || "[Define your specific goal]"}
                    {goalMeasurable && `, tracking progress by ${goalMeasurable.toLowerCase()}`}
                    {goalAchievable && `. I will achieve this by ${goalAchievable.toLowerCase()}`}
                    {goalRelevant && `, which is important because ${goalRelevant.toLowerCase()}`}
                    {goalTimeBound && `. Timeline: ${goalTimeBound}`}.
                  </p>
                </div>
              )}

              <button
                onClick={handleSaveGoal}
                className="w-full bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Save My SMART Goal
              </button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-12">
            <h3 
              className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What Happens After Setting a SMART Goal?
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  1
                </div>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#EAF4F4] font-medium">Break it into milestones:</span> Divide your goal into smaller, manageable steps with their own mini-deadlines.
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  2
                </div>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#EAF4F4] font-medium">Create a weekly action plan:</span> What can you do this week to move closer to your goal?
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  3
                </div>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#EAF4F4] font-medium">Track and review regularly:</span> Check your progress weekly and adjust your approach if needed.
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  4
                </div>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="text-[#EAF4F4] font-medium">Share with accountability partner:</span> Tell someone about your goal to increase commitment.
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
              "A goal properly set is halfway reached."
            </p>
            <p 
              className="text-sm text-[#6B9080]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              — Zig Ziglar
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
