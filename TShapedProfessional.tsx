import { ChevronLeft, Lightbulb, TrendingUp, Users, Briefcase, Target, CheckCircle } from "lucide-react";
import { ChalkBackground } from "../components/ChalkBackground";
import { useNavigate } from "react-router";
import { useState } from "react";

export function TShapedProfessional() {
  const navigate = useNavigate();
  
  const [deepExpertise, setDeepExpertise] = useState("");
  const [technicalSkills, setTechnicalSkills] = useState("");
  const [softSkills, setSoftSkills] = useState("");
  const [businessAcumen, setBusinessAcumen] = useState("");
  const [collaborationExperience, setCollaborationExperience] = useState("");
  const [skillsToDevelop, setSkillsToDevelop] = useState("");

  const handleSaveProfile = () => {
    if (deepExpertise.trim() || technicalSkills.trim()) {
      alert("T-Shaped profile saved! Keep building both depth and breadth.");
      // Save logic here
    } else {
      alert("Please fill in at least your deep expertise and technical skills.");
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
            The T-Shaped Professional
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
              Balance Deep Expertise with Broad Knowledge
            </h2>
            <p 
              className="text-base md:text-lg text-[#A4C3B2] mb-2 leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The most valuable professionals are T-shaped: they have deep expertise in one area (the vertical bar) combined with broad knowledge across multiple disciplines (the horizontal bar).
            </p>
            <p 
              className="text-sm text-[#6B9080] italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Depth makes you valuable. Breadth makes you adaptable.
            </p>
          </div>

          {/* Visual T-Shape Representation */}
          <div className="mb-12 bg-[#1A3A2E] border border-[#6B9080] p-8">
            <h3 
              className="text-lg md:text-xl mb-6 text-center text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The T-Shaped Skills Model
            </h3>
            
            {/* Visual T */}
            <div className="flex flex-col items-center mb-6">
              {/* Horizontal bar */}
              <div className="w-full max-w-md bg-[#6B9080] p-4 mb-0">
                <p className="text-center text-sm text-[#001A0F] font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Broad Knowledge Across Multiple Disciplines
                </p>
              </div>
              {/* Vertical bar */}
              <div className="w-32 bg-[#6B9080] p-6 flex items-center justify-center min-h-[160px]">
                <p className="text-center text-sm text-[#001A0F] font-semibold transform -rotate-0" style={{ fontFamily: "'Inter', sans-serif", writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                  Deep Expertise
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-base text-[#EAF4F4] mb-2 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <div className="w-1 h-8 bg-[#6B9080]"></div>
                  Vertical Bar (Deep Expertise)
                </h4>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Represents profound knowledge, technical proficiency, and skills in a single, specific field (e.g., SEO, engineering, data analysis).
                </p>
              </div>

              <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                <h4 className="text-base text-[#EAF4F4] mb-2 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <div className="w-8 h-1 bg-[#6B9080]"></div>
                  Horizontal Bar (Broad Knowledge)
                </h4>
                <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Represents the capacity to collaborate across disciplines, adaptability, and an understanding of other fields to foster innovation.
                </p>
              </div>
            </div>
          </div>

          {/* Key Components */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Key Components of the T-Shape
            </h3>

            {/* Technical Skills */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <Target className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h4 
                    className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Technical Skills (The Vertical)
                  </h4>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Core, specialized expertise for daily tasks. This is your domain mastery — what makes you an expert.
                  </p>
                  
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <p className="text-xs text-[#6B9080] mb-2 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Examples:
                    </p>
                    <ul className="text-sm text-[#A4C3B2] space-y-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Software Engineer: Advanced Python, system architecture, algorithm optimization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Marketing Specialist: SEO strategy, content marketing, analytics interpretation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Data Analyst: Statistical modeling, SQL mastery, data visualization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>UX Designer: User research, prototyping, interaction design principles</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Your vertical depth takes 5-10 years to develop. It's what makes you irreplaceable in your specific domain.
                  </p>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <Users className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h4 
                    className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Soft Skills (The Horizontal)
                  </h4>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Emotional intelligence, creativity, and communication. These enable you to collaborate effectively across departments.
                  </p>
                  
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <p className="text-xs text-[#6B9080] mb-2 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Essential Soft Skills:
                    </p>
                    <ul className="text-sm text-[#A4C3B2] space-y-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Communication: Explaining complex ideas simply to non-experts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Collaboration: Working effectively with design, sales, engineering teams</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Adaptability: Pivoting when priorities shift or projects change direction</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Problem-solving: Applying creative thinking beyond your core discipline</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Emotional intelligence: Reading rooms, managing conflict, building relationships</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Soft skills are what allow you to translate your technical expertise into business impact and lead cross-functional initiatives.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Acumen */}
            <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <Briefcase className="w-6 h-6 text-[#6B9080] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h4 
                    className="text-base md:text-lg mb-2 text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Business Acumen (The Horizontal)
                  </h4>
                  <p 
                    className="text-sm text-[#A4C3B2] mb-4 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Understanding how to connect specialized skills to broader company goals. This is strategic thinking beyond your role.
                  </p>
                  
                  <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                    <p className="text-xs text-[#6B9080] mb-2 uppercase tracking-wide" style={{ fontFamily: "'Inter', sans-serif" }}>
                      Business Acumen Includes:
                    </p>
                    <ul className="text-sm text-[#A4C3B2] space-y-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Understanding company strategy and how your work contributes to revenue</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Basic financial literacy: budgets, ROI, cost-benefit analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Industry awareness: trends, competitors, market dynamics</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Project management: organizing work, setting priorities, meeting deadlines</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#6B9080]">•</span>
                        <span>Customer perspective: understanding user needs and business objectives</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-[#001A0F] border border-[#2F5D4E] p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#6B9080] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A4C3B2]" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Business acumen is what transforms you from a skilled executor into a strategic partner who can influence company direction.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits for Career Planning */}
          <div className="mb-12">
            <h3 
              className="text-lg md:text-xl mb-6 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Why T-Shaped Matters for Your Career
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Improved Adaptability */}
              <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-[#001A0F]" />
                  </div>
                  <h4 
                    className="text-base text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Improved Adaptability
                  </h4>
                </div>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Enables employees to pivot and manage multiple project aspects, increasing resilience to changes in the market or company direction.
                </p>
              </div>

              {/* Increased Collaboration */}
              <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <Users className="w-4 h-4 text-[#001A0F]" />
                  </div>
                  <h4 
                    className="text-base text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Increased Collaboration
                  </h4>
                </div>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Allows deep specialists to effectively collaborate with different departments, enhancing team efficiency and fostering innovation.
                </p>
              </div>

              {/* Career Growth */}
              <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <Target className="w-4 h-4 text-[#001A0F]" />
                  </div>
                  <h4 
                    className="text-base text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Career Growth
                  </h4>
                </div>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  As individuals progress, the vertical specialization is paired with broader, horizontal leadership or managerial skills for advancement.
                </p>
              </div>

              {/* Continuous Improvement */}
              <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#6B9080] flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-[#001A0F]" />
                  </div>
                  <h4 
                    className="text-base text-[#EAF4F4]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Continuous Improvement
                  </h4>
                </div>
                <p 
                  className="text-sm text-[#A4C3B2] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Encourages ongoing development to keep skills relevant in a changing market, preventing professional stagnation.
                </p>
              </div>
            </div>
          </div>

          {/* Build Your T-Shaped Profile */}
          <div className="mb-12">
            <div className="bg-[#1A3A2E] border border-[#6B9080] p-6">
              <h3 
                className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Map Your T-Shaped Profile
              </h3>
              <p 
                className="text-sm text-[#A4C3B2] mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Identify your current T-shape to understand where you excel and where to expand.
              </p>

              <div className="space-y-6 mb-6">
                {/* Vertical - Deep Expertise */}
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-8 bg-[#6B9080]"></div>
                    <h4 className="text-base text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      The Vertical: Your Deep Expertise
                    </h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        What is your primary area of deep expertise?
                      </label>
                      <input
                        type="text"
                        value={deepExpertise}
                        onChange={(e) => setDeepExpertise(e.target.value)}
                        className="w-full bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Full-Stack Web Development, Digital Marketing Strategy, Financial Analysis"
                      />
                    </div>

                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        List your core technical skills in this area
                      </label>
                      <textarea
                        value={technicalSkills}
                        onChange={(e) => setTechnicalSkills(e.target.value)}
                        className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., React/Node.js, API development, database design, testing frameworks, performance optimization..."
                      />
                    </div>
                  </div>
                </div>

                {/* Horizontal - Broad Knowledge */}
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-1 bg-[#6B9080]"></div>
                    <h4 className="text-base text-[#EAF4F4]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      The Horizontal: Your Broad Knowledge
                    </h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        What soft skills do you possess?
                      </label>
                      <textarea
                        value={softSkills}
                        onChange={(e) => setSoftSkills(e.target.value)}
                        className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Clear communication, team collaboration, conflict resolution, creative problem-solving, adaptability..."
                      />
                    </div>

                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        What business acumen do you have?
                      </label>
                      <textarea
                        value={businessAcumen}
                        onChange={(e) => setBusinessAcumen(e.target.value)}
                        className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Understanding of company strategy, basic financial concepts, project management, customer empathy..."
                      />
                    </div>

                    <div>
                      <label 
                        className="block text-sm text-[#A4C3B2] mb-2"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        What cross-functional collaboration experience do you have?
                      </label>
                      <textarea
                        value={collaborationExperience}
                        onChange={(e) => setCollaborationExperience(e.target.value)}
                        className="w-full h-20 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        placeholder="e.g., Worked with design team on UX improvements, collaborated with sales on product demos, partnered with marketing on campaigns..."
                      />
                    </div>
                  </div>
                </div>

                {/* Growth Areas */}
                <div className="bg-[#001A0F] border border-[#2F5D4E] p-4">
                  <h4 className="text-base text-[#EAF4F4] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Skills to Develop
                  </h4>
                  <p className="text-xs text-[#A4C3B2] mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Where can you expand your T-shape? What skills would make you more valuable?
                  </p>
                  <textarea
                    value={skillsToDevelop}
                    onChange={(e) => setSkillsToDevelop(e.target.value)}
                    className="w-full h-24 bg-[#001A0F] border border-[#2F5D4E] p-3 text-[#EAF4F4] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#6B9080] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    placeholder="e.g., Deepen: Advanced machine learning algorithms. Broaden: Basic design principles, public speaking, understanding of sales process..."
                  />
                </div>
              </div>

              <button
                onClick={handleSaveProfile}
                className="w-full bg-[#6B9080] hover:bg-[#A4C3B2] text-[#001A0F] py-3 px-6 font-medium transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Save My T-Shaped Profile
              </button>
            </div>
          </div>

          {/* Action Steps */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-6 mb-12">
            <h3 
              className="text-lg md:text-xl mb-4 text-[#EAF4F4]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              How to Develop Your T-Shape
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  1
                </div>
                <div>
                  <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Go Deep First
                  </p>
                  <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Spend 5-7 years building your vertical expertise. Master your craft before expanding horizontally.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  2
                </div>
                <div>
                  <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Seek Cross-Functional Projects
                  </p>
                  <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Volunteer for initiatives that require collaboration with other departments to build your horizontal skills.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  3
                </div>
                <div>
                  <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Learn Adjacent Skills
                  </p>
                  <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Study skills that complement your expertise. Engineers learn UX basics. Designers learn basic coding.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  4
                </div>
                <div>
                  <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Build Business Literacy
                  </p>
                  <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Understand how your company makes money, what metrics matter, and how decisions are made at the top.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#6B9080] flex items-center justify-center flex-shrink-0 text-[#001A0F] text-xs font-semibold">
                  5
                </div>
                <div>
                  <p className="text-sm text-[#EAF4F4] font-medium mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Communicate Across Levels
                  </p>
                  <p className="text-sm text-[#A4C3B2] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Practice explaining your work to non-technical audiences. Effective communication expands your T's horizontal bar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="bg-[#1A3A2E] border border-[#2F5D4E] p-8 text-center">
            <p 
              className="text-lg md:text-xl text-[#EAF4F4] italic leading-relaxed mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              "The future belongs to those who can combine deep expertise with the ability to collaborate across boundaries."
            </p>
            <p 
              className="text-sm text-[#6B9080]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              — Tim Brown, CEO of IDEO
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
