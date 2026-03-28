import { ChevronLeft, BookOpen, Brain, Wind, TrendingDown, CheckCircle } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

const learningModules = [
  {
    id: 1,
    title: "Understanding Stress",
    description: "How your brain and body respond to pressure.",
    duration: "7 min"
  },
  {
    id: 2,
    title: "Work Pressure vs Real Danger",
    description: "Why your nervous system treats work stress like a survival threat.",
    duration: "8 min"
  },
  {
    id: 3,
    title: "Breaking the Stress Loop",
    description: "How rumination and overthinking keep stress active.",
    duration: "9 min"
  },
  {
    id: 4,
    title: "Regaining Control",
    description: "Simple techniques to reset when stress spikes.",
    duration: "6 min"
  },
  {
    id: 5,
    title: "Managing High-Pressure Situations",
    description: "Staying calm during presentations, deadlines and difficult conversations.",
    duration: "11 min"
  }
];

const mentalModels = [
  {
    title: "The Control Model",
    description: "Separate situations into three categories:\n\n• Things I control\n• Things I influence\n• Things I cannot control\n\nFocus energy only on the first two."
  },
  {
    title: "The 90 Second Rule",
    description: "Emotional stress chemicals in the body last around 90 seconds.\n\nIf you don't fuel them with thoughts, they pass quickly."
  },
  {
    title: "Zoom Out Principle",
    description: "Ask yourself:\n\n\"Will this matter in a week, a month, or a year?\""
  }
];

export function HandlingStress() {
  const navigate = useNavigate();
  const [priority1, setPriority1] = useState("");
  const [priority2, setPriority2] = useState("");
  const [priority3, setPriority3] = useState("");
  const [stressDump, setStressDump] = useState("");
  const [worstCase, setWorstCase] = useState("");
  const [worstLikelihood, setWorstLikelihood] = useState("");
  const [worstPlan, setWorstPlan] = useState("");
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  // Mock progress data
  const resetsCompleted = 15;
  const exercisesCompleted = 8;
  const reflectionStreak = 7;

  const handleStartBreathing = () => {
    setIsBreathingActive(true);
    alert("Starting 2-minute breathing reset. Follow the rhythm: Inhale for 4 seconds, hold for 2, exhale for 6.");
    // In a real app, this would trigger a breathing animation/timer
    setTimeout(() => {
      setIsBreathingActive(false);
      alert("Reset complete! Notice how you feel now.");
    }, 2000);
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
            Handling Stress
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
              Handling Stress
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Stress is a normal response to pressure, but it becomes manageable when you understand it and have the right tools.
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Small actions can help you regain clarity and control.
            </p>
          </div>

          {/* Daily Stress Reset */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#6B9080] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Today's Stress Reset
              </h3>
              <h4 
                className="text-base md:text-lg mb-2 text-[#A4C3B2]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                2-Minute Breathing Reset
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Slow your breathing to calm your nervous system.
              </p>
              
              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4 mb-6">
                <p 
                  className="text-sm text-[#A4C3B2] mb-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Instructions:
                </p>
                <ul className="space-y-2">
                  <li 
                    className="text-sm text-[#EAF4F4] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    • Inhale slowly through your nose for 4 seconds
                  </li>
                  <li 
                    className="text-sm text-[#EAF4F4] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    • Hold for 2 seconds
                  </li>
                  <li 
                    className="text-sm text-[#EAF4F4] leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    • Exhale slowly for 6 seconds
                  </li>
                </ul>
                <p 
                  className="text-sm text-[#6B9080] mt-3"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Repeat for 2 minutes.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleStartBreathing}
                  disabled={isBreathingActive}
                  className="flex-1 bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {isBreathingActive ? "In Progress..." : "Start 2 Minute Reset"}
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
              Learning Modules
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
                    className="bg-[#2F5D4E] hover:bg-[#6B9080] text-[#EAF4F4] hover:text-[#001A0F] py-2 px-4 text-sm font-medium transition-colors w-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Start Lesson
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Stress Mental Models */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Stress Mental Models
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

          {/* Practical Exercises */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Practical Stress Exercises
            </h3>
            
            {/* Stress Dump */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Stress Dump
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-2 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Write down everything currently on your mind.
              </p>
              <p 
                className="text-xs text-[#6B9080] mb-4 italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Goal: Clear mental clutter and organise thoughts.
              </p>
              <textarea
                value={stressDump}
                onChange={(e) => setStressDump(e.target.value)}
                className="w-full h-40 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
                placeholder="Let everything out... every thought, worry, task, or concern..."
              />
            </div>

            {/* Priority Reset */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Priority Reset
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                What are the three most important things you need to focus on today?
              </p>
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Priority 1
                  </label>
                  <input
                    type="text"
                    value={priority1}
                    onChange={(e) => setPriority1(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Your top priority..."
                  />
                </div>
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Priority 2
                  </label>
                  <input
                    type="text"
                    value={priority2}
                    onChange={(e) => setPriority2(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Your second priority..."
                  />
                </div>
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Priority 3
                  </label>
                  <input
                    type="text"
                    value={priority3}
                    onChange={(e) => setPriority3(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Your third priority..."
                  />
                </div>
              </div>
            </div>

            {/* Worst Case Reframe */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h4 
                className="text-base md:text-lg mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Worst Case Reframe
              </h4>
              
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What is the worst realistic outcome of this situation?
                  </label>
                  <textarea
                    value={worstCase}
                    onChange={(e) => setWorstCase(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Describe the worst realistic outcome..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    How likely is it?
                  </label>
                  <textarea
                    value={worstLikelihood}
                    onChange={(e) => setWorstLikelihood(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Honestly assess the probability..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What would you do if it happened?
                  </label>
                  <textarea
                    value={worstPlan}
                    onChange={(e) => setWorstPlan(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Your action plan if it happens..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stress Progress */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Your Stress Awareness
              </h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Wind className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {resetsCompleted}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Resets completed
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {exercisesCompleted}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Exercises completed
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingDown className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {reflectionStreak}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Reflection streak
                  </div>
                </div>
              </div>

              <p 
                className="text-center text-sm text-[#6B9080] italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Awareness and small resets reduce stress over time.
              </p>
            </div>
          </div>

          {/* Quote or Insight */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center">
            <p 
              className="text-lg md:text-xl text-[#EAF4F4] italic leading-relaxed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "You can't always control what happens, but you can control how you respond."
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}