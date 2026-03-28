import { BookOpen, Heart, Brain, Map, User, Library, BookText, Plus } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

const motivationalQuotes = [
  {
    text: "Your career is a journey, not a destination. Every step forward is progress.",
    author: "Unknown"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Your potential is endless. Go do what you were created to do.",
    author: "Unknown"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
  },
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "The expert in anything was once a beginner.",
    author: "Helen Hayes"
  },
  {
    text: "Opportunities don't happen. You create them.",
    author: "Chris Grosser"
  },
  {
    text: "Your limitation—it's only your imagination.",
    author: "Unknown"
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown"
  },
  {
    text: "Success doesn't just find you. You have to go out and get it.",
    author: "Unknown"
  },
  {
    text: "Dream it. Wish it. Do it.",
    author: "Unknown"
  },
  {
    text: "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Unknown"
  },
  {
    text: "Don't stop when you're tired. Stop when you're done.",
    author: "Unknown"
  },
  {
    text: "Wake up with determination. Go to bed with satisfaction.",
    author: "Unknown"
  },
  {
    text: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
  },
  {
    text: "Little things make big days.",
    author: "Unknown"
  },
  {
    text: "It's going to be hard, but hard does not mean impossible.",
    author: "Unknown"
  },
  {
    text: "Don't wait for opportunity. Create it.",
    author: "Unknown"
  },
  {
    text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
    author: "Unknown"
  },
  {
    text: "The key to success is to focus on goals, not obstacles.",
    author: "Unknown"
  },
  {
    text: "Dream bigger. Do bigger.",
    author: "Unknown"
  },
  {
    text: "Don't be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller"
  },
  {
    text: "I find that the harder I work, the more luck I seem to have.",
    author: "Thomas Jefferson"
  },
  {
    text: "Success is walking from failure to failure with no loss of enthusiasm.",
    author: "Winston Churchill"
  },
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt"
  },
  {
    text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    author: "Zig Ziglar"
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis"
  },
  {
    text: "If you are not willing to risk the usual, you will have to settle for the ordinary.",
    author: "Jim Rohn"
  },
  {
    text: "Trust because you are willing to accept the risk, not because it's safe or certain.",
    author: "Unknown"
  },
];

// Get daily quote based on the current date
const getDailyQuote = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  const index = dayOfYear % motivationalQuotes.length;
  return motivationalQuotes[index];
};

const learningModules = [
  {
    id: 1,
    title: "How to Interview Like a Pro",
    description: "Master the art of interviewing with proven techniques and strategies",
    icon: BookOpen,
    color: "#6B9080",
    progress: 0,
    lessons: 12,
  },
  {
    id: 2,
    title: "Confidence Building",
    description: "Develop unshakeable self-confidence in your professional life",
    icon: Heart,
    color: "#A4C3B2",
    progress: 0,
    lessons: 10,
  },
  {
    id: 3,
    title: "Handling Stress",
    description: "Learn effective techniques to manage workplace stress and anxiety",
    icon: Brain,
    color: "#6B9080",
    progress: 0,
    lessons: 8,
  },
  {
    id: 4,
    title: "Build a Career Plan",
    description: "Create a roadmap for your professional growth and success",
    icon: Map,
    color: "#A4C3B2",
    progress: 0,
    lessons: 15,
  },
];

const recommendedReading = [
  {
    title: "The Confidence Code",
    author: "Katty Kay & Claire Shipman",
    topic: "Confidence",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    topic: "Personal Growth",
  },
  {
    title: "Designing Your Life",
    author: "Bill Burnett & Dave Evans",
    topic: "Career Planning",
  },
];

export function Dashboard() {
  const navigate = useNavigate();
  const dailyQuote = getDailyQuote();
  const [journalEntry, setJournalEntry] = useState("");
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      date: "March 13, 2026",
      text: "Had a great conversation with my mentor today about career goals. Feeling motivated to take the next step.",
      preview: "Had a great conversation with my mentor today..."
    },
    {
      id: 2,
      date: "March 10, 2026",
      text: "Completed the confidence building module. Already noticing improvements in how I present myself.",
      preview: "Completed the confidence building module..."
    },
    {
      id: 3,
      date: "March 8, 2026",
      text: "Started practicing interview techniques. Nervous but excited to see progress.",
      preview: "Started practicing interview techniques..."
    }
  ]);

  const handleAddEntry = () => {
    if (journalEntry.trim()) {
      const newEntry = {
        id: journalEntries.length + 1,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        text: journalEntry,
        preview: journalEntry.substring(0, 50) + (journalEntry.length > 50 ? "..." : "")
      };
      setJournalEntries([newEntry, ...journalEntries]);
      setJournalEntry("");
    }
  };

  return (
    <div className="min-h-full bg-[#001A0F] relative">
      <ChalkBackground />
      
      {/* Header */}
      <header className="sticky top-0 bg-[#001A0F]/95 backdrop-blur-sm border-b border-[#2F5D4E] z-20 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Mentor
          </h1>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-[#6B9080] flex items-center justify-center text-[#001A0F] font-semibold text-sm">
              JD
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-8 pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-3 text-[#EAF4F4] leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome back
            </h2>
            <p className="text-base md:text-lg text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>Continue your journey to career excellence with your AI career mentor</p>
          </div>

          {/* Daily Quote Module */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center max-w-2xl mx-auto">
              <p 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4] leading-relaxed italic"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                "{dailyQuote.text}"
              </p>
              <p 
                className="text-sm text-[#A4C3B2]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                — {dailyQuote.author}
              </p>
            </div>
          </div>

          {/* Learning Modules Grid */}
          <div className="mb-16">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your Learning Path
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {learningModules.map((module) => {
                const Icon = module.icon;
                return (
                  <button
                    key={module.id}
                    className="bg-[#1A3A2E] border border-[#2F5D4E] p-4 text-center hover:border-[#6B9080] transition-all group"
                    onClick={() => navigate(
                      module.id === 1 ? "/interview" : 
                      module.id === 2 ? "/confidence-building" : 
                      module.id === 3 ? "/handling-stress" :
                      module.id === 4 ? "/career-plan" :
                      `/learning-module/${module.id}`
                    )}
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: module.color }}
                      >
                        <Icon className="w-5 h-5 text-[#001A0F]" />
                      </div>
                      <div className="flex-1 min-w-0 w-full">
                        <h4 
                          className="text-sm md:text-base mb-1.5 text-[#EAF4F4] group-hover:text-[#A4C3B2] transition-colors leading-snug break-words"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {module.title}
                        </h4>
                        <p 
                          className="text-[#A4C3B2] mb-2.5 leading-relaxed break-words text-[10px]"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {module.description}
                        </p>
                        <div className="flex flex-col items-center gap-1.5">
                          <span className="text-[10px] text-[#6B9080]" style={{ fontFamily: "'Inter', sans-serif" }}>
                            {module.lessons} lessons
                          </span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 sm:w-24 h-1.5 bg-[#2F5D4E] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#6B9080] transition-all"
                                style={{ width: `${module.progress}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-[#A4C3B2] whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                              {module.progress}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            
            {/* Career Archetype Wide Box */}
            <button
              className="w-full mt-4 bg-[#1A3A2E] border border-[#2F5D4E] p-5 hover:border-[#6B9080] transition-all group"
              onClick={() => navigate('/learning-module/5')}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#6B9080" }}
                >
                  <User className="w-5 h-5 text-[#001A0F]" />
                </div>
                <div className="flex-1 text-left">
                  <h4 
                    className="text-sm md:text-base mb-1 text-[#EAF4F4] group-hover:text-[#A4C3B2] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Discover Your Career Archetype
                  </h4>
                  <p 
                    className="text-[#A4C3B2] text-[10px]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Uncover your unique professional identity and strengths
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] text-[#6B9080]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    6 lessons
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Journal Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <BookText className="w-6 h-6 text-[#6B9080]" />
              <h3 
                className="text-lg md:text-xl text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Your Journal
              </h3>
            </div>
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <p className="text-xs md:text-sm text-[#A4C3B2] mb-6 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                Reflect on your progress and insights in your career journey
              </p>
              <div className="space-y-4">
                {journalEntries.map((entry, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 pb-4 last:pb-0 border-b border-[#2F5D4E] last:border-0"
                  >
                    <div className="w-12 h-16 bg-[#2F5D4E] flex-shrink-0 flex items-center justify-center">
                      <BookText className="w-6 h-6 text-[#6B9080]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 
                        className="text-sm md:text-base mb-1 text-[#EAF4F4] leading-snug break-words"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {entry.date}
                      </h4>
                      <p 
                        className="text-xs md:text-sm text-[#A4C3B2] mb-1 break-words"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {entry.preview}
                      </p>
                    </div>
                    <button className="text-[#6B9080] hover:text-[#A4C3B2] text-xs md:text-sm font-medium transition-colors flex-shrink-0">
                      View
                    </button>
                  </div>
                ))}
                <div className="flex items-start gap-4 pt-4 border-t border-[#2F5D4E]">
                  <div className="w-12 h-16 bg-[#2F5D4E] flex-shrink-0 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-[#6B9080]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <textarea
                      className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-xs md:text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      value={journalEntry}
                      onChange={(e) => setJournalEntry(e.target.value)}
                      placeholder="Write your journal entry here..."
                    />
                  </div>
                  <button 
                    className="bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] text-xs md:text-sm font-medium transition-colors flex-shrink-0 px-4 py-2"
                    onClick={handleAddEntry}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Reading Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Library className="w-6 h-6 text-[#6B9080]" />
              <h3 
                className="text-lg md:text-xl text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Recommended Reading
              </h3>
            </div>
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6">
              <p className="text-xs md:text-sm text-[#A4C3B2] mb-6 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                Expand your knowledge with these curated books selected for your growth journey
              </p>
              <div className="space-y-4">
                {recommendedReading.map((book, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 pb-4 last:pb-0 border-b border-[#2F5D4E] last:border-0"
                  >
                    <div className="w-12 h-16 bg-[#2F5D4E] flex-shrink-0 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-[#6B9080]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 
                        className="text-sm md:text-base mb-1 text-[#EAF4F4] leading-snug break-words"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {book.title}
                      </h4>
                      <p 
                        className="text-xs md:text-sm text-[#A4C3B2] mb-1 break-words"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        by {book.author}
                      </p>
                      <span 
                        className="inline-block text-xs px-2 py-1 bg-[#2F5D4E] text-[#6B9080] rounded-full whitespace-nowrap"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {book.topic}
                      </span>
                    </div>
                    <button className="text-[#6B9080] hover:text-[#A4C3B2] text-xs md:text-sm font-medium transition-colors flex-shrink-0">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}