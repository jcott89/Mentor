import { ChevronLeft, BookOpen, Brain, Target, TrendingUp, CheckCircle } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

const learningModules = [
  {
    id: 1,
    title: "Understanding Imposter Syndrome",
    description: "Why high performers often doubt themselves and how to reframe it.",
    duration: "8 min"
  },
  {
    id: 2,
    title: "Confidence Through Action",
    description: "Why confidence follows action rather than preceding it.",
    duration: "6 min"
  },
  {
    id: 3,
    title: "Reframing Failure",
    description: "Turning mistakes into learning signals.",
    duration: "7 min"
  },
  {
    id: 4,
    title: "Speaking With Confidence",
    description: "Practical ways to sound more confident in meetings and presentations.",
    duration: "10 min"
  },
  {
    id: 5,
    title: "Handling Criticism",
    description: "Staying composed and using feedback constructively.",
    duration: "9 min"
  }
];

const mentalModels = [
  {
    title: "Action → Evidence → Confidence",
    description: "Taking action creates evidence.\nEvidence builds belief.\nBelief becomes confidence."
  },
  {
    title: "The 10% Braver Rule",
    description: "You don't need to be fearless.\nJust act slightly braver than yesterday."
  },
  {
    title: "Future Self Lens",
    description: "Ask yourself:\n\"What would the confident version of me do in this situation?\""
  }
];

export function ConfidenceBuilding() {
  const navigate = useNavigate();
  const [win1, setWin1] = useState("");
  const [win2, setWin2] = useState("");
  const [win3, setWin3] = useState("");
  const [evidenceList, setEvidenceList] = useState("");
  const [fearWhat, setFearWhat] = useState("");
  const [fearWorstCase, setFearWorstCase] = useState("");
  const [fearRecover, setFearRecover] = useState("");

  // Mock progress data
  const exercisesCompleted = 12;
  const lessonsCompleted = 3;
  const confidenceStreak = 5;

  const handleSaveWins = () => {
    if (win1.trim() || win2.trim() || win3.trim()) {
      // Save logic here
      alert("Wins saved! Keep building that evidence.");
      setWin1("");
      setWin2("");
      setWin3("");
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
            Confidence Building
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
              Build Your Confidence
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Confidence is not something you're born with. It's built through evidence, action and reflection.
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Small steps, repeated consistently, build lasting confidence.
            </p>
          </div>

          {/* Daily Confidence Exercise */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#6B9080] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Today's Confidence Exercise
              </h3>
              <h4 
                className="text-base md:text-lg mb-2 text-[#A4C3B2]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The 3 Wins Rule
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Write down three things you did well today. They can be small wins — progress builds confidence.
              </p>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Win #1
                  </label>
                  <input
                    type="text"
                    value={win1}
                    onChange={(e) => setWin1(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Enter your first win..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Win #2
                  </label>
                  <input
                    type="text"
                    value={win2}
                    onChange={(e) => setWin2(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Enter your second win..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Win #3
                  </label>
                  <input
                    type="text"
                    value={win3}
                    onChange={(e) => setWin3(e.target.value)}
                    className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Enter your third win..."
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleSaveWins}
                  className="flex-1 bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Save Today's Wins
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

          {/* Confidence Mental Models */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Confidence Mental Models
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
              Practical Exercises
            </h3>
            
            {/* Evidence List */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <h4 
                className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Evidence List
              </h4>
              <p 
                className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Write down five things you've achieved recently that prove your capability.
              </p>
              <textarea
                value={evidenceList}
                onChange={(e) => setEvidenceList(e.target.value)}
                className="w-full h-32 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
                placeholder="1. &#10;2. &#10;3. &#10;4. &#10;5. "
              />
            </div>

            {/* Fear Deconstruction */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h4 
                className="text-base md:text-lg mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Fear Deconstruction
              </h4>
              
              <div className="space-y-4">
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What are you afraid might happen?
                  </label>
                  <textarea
                    value={fearWhat}
                    onChange={(e) => setFearWhat(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Describe your fear..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    What is the realistic worst case?
                  </label>
                  <textarea
                    value={fearWorstCase}
                    onChange={(e) => setFearWorstCase(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="What would actually happen..."
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm text-[#A4C3B2] mb-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    How would you recover?
                  </label>
                  <textarea
                    value={fearRecover}
                    onChange={(e) => setFearRecover(e.target.value)}
                    className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="Your recovery plan..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Confidence Progress */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Your Confidence Momentum
              </h3>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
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
                    <BookOpen className="w-8 h-8 text-[#6B9080]" />
                  </div>
                  <div 
                    className="text-2xl text-[#EAF4F4] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {lessonsCompleted}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Lessons completed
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
                    {confidenceStreak}
                  </div>
                  <div 
                    className="text-xs text-[#A4C3B2]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Day streak
                  </div>
                </div>
              </div>

              <p 
                className="text-center text-sm text-[#6B9080] italic"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                You are building evidence for your confidence.
              </p>
            </div>
          </div>

          {/* Quote or Insight */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center">
            <p 
              className="text-lg md:text-xl text-[#EAF4F4] italic leading-relaxed"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "Confidence comes from keeping promises you make to yourself."
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
