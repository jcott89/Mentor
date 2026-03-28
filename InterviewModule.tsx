import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Lightbulb,
  Edit3,
  Mic,
  Search,
  ChevronDown,
} from "lucide-react";
import backgroundImage from "figma:asset/da8841e5c8f095c951e5a0d7e95796a6da81713b.png";
import exploreQuestionsImage from "figma:asset/d3f94a61faf1212eb35d426059eac0c1bccf6caf.png";

const topics = [
  { id: "about-you", label: "About You" },
  { id: "why-this-role", label: "Why This Role" },
  { id: "a-challenge", label: "A Challenge" },
  { id: "strengths", label: "Strengths" },
  { id: "5-year-vision", label: "5-Year Vision" },
];

export function InterviewModule() {
  const navigate = useNavigate();
  const [activeTopic, setActiveTopic] = useState("about-you");
  const [showAnswerGuide, setShowAnswerGuide] = useState(true);
  const [careerStory, setCareerStory] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [expandedQuestion, setExpandedQuestion] = useState<
    string | null
  >(null);

  return (
    <div className="min-h-screen bg-[#001A0F] relative overflow-hidden">
      {/* Background Image - hidden when answer guide is shown */}
      {!showAnswerGuide && (
        <>
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.4,
            }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#001A0F]/60 z-0" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-6 py-4 flex items-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[#A4C3B2] hover:text-[#EAF4F4] transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 py-8 flex flex-col overflow-y-auto pb-20">
          {/* Title Section */}
          <div className="text-center mb-8">
            <p
              className="text-[#A4C3B2] text-xs tracking-[0.2em] mb-4 uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Interview Preparation
            </p>
            <h1
              className="text-4xl mb-4 text-[#EAF4F4] leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Practice Your Interview Story
            </h1>
            <p
              className="text-[#A4C3B2] text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Guided activities to help you communicate
              <br />
              clearly and confidently
            </p>
          </div>

          {/* Topic Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeTopic === topic.id
                    ? "bg-[#6B9080] text-[#001A0F]"
                    : "bg-[#EAF4F4] text-[#001A0F] hover:bg-[#A4C3B2]"
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {topic.label}
              </button>
            ))}
          </div>

          {/* About You Content */}
          {activeTopic === "about-you" && (
            <>
              {/* Question Card */}
              <div className="bg-[#EAF4F4] rounded-3xl p-8 mb-6 text-center">
                <h2
                  className="text-2xl text-[#001A0F]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  "Tell me about yourself"
                </h2>
              </div>

          {/* Answer Guide Card */}
          <div className="bg-gradient-to-b from-[#A4C3B2] to-[#6B9080] rounded-3xl p-8 text-left shadow-lg mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-[#001A0F]" />
              <p
                className="text-[#001A0F] text-xs tracking-[0.15em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Answer Guide
              </p>
            </div>
            <h3
              className="text-3xl text-[#001A0F]"
              style={{
                fontFamily: "'Playfair Display', serif",
              }}
            >
              How to Answer This
            </h3>
          </div>

          {/* Model Answer Section */}
          {showAnswerGuide && (
            <div className="bg-[#EAF4F4] rounded-3xl p-6 md:p-8 space-y-8">
              {/* Model Answer */}
              <div>
                <h4
                  className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Model Answer
                </h4>
                <div className="bg-[#E5E5E5] rounded-2xl p-6">
                  <p
                    className="text-[#2A2A2A] leading-relaxed"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    "I'm a product manager with 6 years of
                    experience building customer-facing
                    products. I started my career in
                    engineering, which gave me a strong
                    technical foundation. Over time, I
                    transitioned into product because I loved
                    connecting user needs to business outcomes.
                    Most recently at my current company, I led
                    the redesign of our core onboarding flow,
                    which improved activation by 35%. I'm now
                    looking for an opportunity where I can lead
                    a product team and have more strategic
                    impact."
                  </p>
                </div>
              </div>

              {/* Why This Works */}
              <div>
                <h4
                  className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Why This Works
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                    <p
                      className="text-[#2A2A2A] leading-relaxed"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Opens with a clear professional identity
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                    <p
                      className="text-[#2A2A2A] leading-relaxed"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Explains career transitions with purpose
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                    <p
                      className="text-[#2A2A2A] leading-relaxed"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Provides a concrete, measurable
                      achievement
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                    <p
                      className="text-[#2A2A2A] leading-relaxed"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      Ends with clear motivation for this
                      opportunity
                    </p>
                  </li>
                </ul>
              </div>

              {/* Structure Your Answer */}
              <div>
                <h4
                  className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Structure Your Answer
                </h4>

                {/* Framework Box */}
                <div className="bg-[#D4E5DD] rounded-2xl p-6 mb-4">
                  <p
                    className="text-[#555555] text-sm mb-4"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    <span className="text-[#001A0F] font-semibold">
                      Framework:
                    </span>{" "}
                    <span className="text-[#6B9080]">
                      Present → Past → Future
                    </span>
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="text-[#6B9080] font-semibold text-sm mt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        1.
                      </span>
                      <p
                        className="text-[#555555] text-sm leading-relaxed"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Start with who you are professionally
                        today
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span
                        className="text-[#6B9080] font-semibold text-sm mt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        2.
                      </span>
                      <p
                        className="text-[#555555] text-sm leading-relaxed"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Briefly mention your background and key
                        transitions
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span
                        className="text-[#6B9080] font-semibold text-sm mt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        3.
                      </span>
                      <p
                        className="text-[#555555] text-sm leading-relaxed"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Highlight 1-2 relevant achievements
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span
                        className="text-[#6B9080] font-semibold text-sm mt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        4.
                      </span>
                      <p
                        className="text-[#555555] text-sm leading-relaxed"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Connect to why you're excited about this
                        role
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Write Your Story Section - Separate Box */}
          <div className="bg-[#EAF4F4] rounded-3xl p-[32px] mx-[0px] my-[60px]">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#D4E5DD] flex items-center justify-center">
                <Edit3 className="w-4 h-4 text-[#6B9080]" />
              </div>
              <div>
                <h3
                  className="text-xl text-[#001A0F] mb-1"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  Write down your career story so far
                </h3>
                <p
                  className="text-[#555555] text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Briefly describe your background, key
                  transitions, and what you're aiming for next.
                </p>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={careerStory}
                onChange={(e) => setCareerStory(e.target.value)}
                placeholder="I started my career as... After gaining experience in... I'm now looking to..."
                className="w-full bg-[#E5E5E5] rounded-2xl p-6 text-[#2A2A2A] min-h-[200px] resize-none focus:outline-none focus:ring-2 focus:ring-[#6B9080] placeholder:text-[#999999]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
              <div
                className="absolute bottom-4 right-6 text-xs text-[#999999]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {careerStory.length} characters
              </div>
            </div>
          </div>

          {/* Now Say It Out Loud Section */}
          <div className="bg-[#EAF4F4] rounded-3xl p-8 mb-6">
            <div className="flex items-start gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#D4E5DD] flex items-center justify-center flex-shrink-0">
                <Mic className="w-5 h-5 text-[#6B9080]" />
              </div>
              <div>
                <h3
                  className="text-2xl text-[#001A0F] mb-2"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  Now say it out loud
                </h3>
                <p
                  className="text-[#555555]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Record yourself introducing yourself in 30
                  seconds or less.
                </p>
              </div>
            </div>

            {/* Timer Box */}
            <div className="bg-[#E5E5E5] rounded-3xl p-8 mb-6">
              <div className="text-center mb-6">
                <div
                  className="text-7xl text-[#555555] mb-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {Math.floor(timeLeft / 60)}:
                  {(timeLeft % 60).toString().padStart(2, "0")}
                </div>
                <p
                  className="text-[#999999] text-xs tracking-[0.2em] uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  30 SECONDS MAX
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`px-8 py-3 rounded-full flex items-center gap-2 transition-all ${
                    isRecording
                      ? "bg-[#A4C3B2] text-[#001A0F]"
                      : "bg-[#6B9080] text-[#EAF4F4] hover:bg-[#A4C3B2]"
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <Mic className="w-4 h-4" />
                  {isRecording
                    ? "Stop Recording"
                    : "Start Recording"}
                </button>
              </div>
            </div>

            {/* Reflect on Delivery */}
            <div className="bg-[#D4E5DD] rounded-3xl p-8">
              <h4
                className="text-[#6B9080] text-xs tracking-[0.2em] mb-6 uppercase font-semibold"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Reflect on Delivery
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    1
                  </div>
                  <p
                    className="text-[#555555] pt-0.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Did you open with a clear professional
                    identity?
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    2
                  </div>
                  <p
                    className="text-[#555555] pt-0.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Did you explain your career transitions with
                    purpose?
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    3
                  </div>
                  <p
                    className="text-[#555555] pt-0.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Did you mention a concrete achievement?
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    4
                  </div>
                  <p
                    className="text-[#555555] pt-0.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Did you connect to why you're excited about
                    this opportunity?
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Explore Other Questions Section */}
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              backgroundImage: `url(${exploreQuestionsImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="p-8 bg-[#001A0F]">
              {/* Header with Search Icon */}
              <div className="flex items-start gap-4 mb-8 -mx-8 px-8">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 -ml-4">
                  <Search className="w-6 h-6 text-[#A4C3B2]" />
                </div>
                <div>
                  <h3
                    className="text-[#EAF4F4] mb-2 leading-tight text-[24px] w-full"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    Explore Other Questions
                  </h3>
                  <p
                    className="text-[#A4C3B2]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Switch your practice focus or preview answer
                    frameworks.
                  </p>
                </div>
              </div>

              {/* Question Cards */}
              <div className="space-y-4 mb-8">
                {/* Question 1: Why do you want this role? */}
                <div>
                  <button
                    className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === "why-role"
                          ? null
                          : "why-role",
                      )
                    }
                  >
                    <span
                      className="text-[#2A2A2A] text-lg"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      Why do you want this role?
                    </span>
                    <ChevronDown
                      className={`w-6 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                        expandedQuestion === "why-role"
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  {expandedQuestion === "why-role" && (
                    <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                      {/* Practice Button */}
                      <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                        <span
                          className="text-base font-medium"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Practice this question →
                        </span>
                      </button>

                      {/* Model Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Model Answer
                        </h4>
                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#2A2A2A] leading-relaxed text-[13px]"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            "I'm excited about this role because
                            it aligns with my career goals in
                            three key ways. First, it allows me
                            to leverage my product management
                            experience at a larger scale.
                            Second, your company's mission to
                            democratize education resonates
                            deeply with me—I've always believed
                            learning should be accessible.
                            Finally, I'm drawn to the
                            collaborative culture here. In my
                            research and conversations with the
                            team, it's clear you value diverse
                            perspectives, which is where I do my
                            best work."
                          </p>
                        </div>
                      </div>

                      {/* Why This Works */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Why This Works
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Shows you've done your research on
                              the company
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Connects your skills to the role's
                              requirements
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Demonstrates genuine alignment
                              with company values
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Balances professional goals with
                              cultural fit
                            </p>
                          </li>
                        </ul>
                      </div>

                      {/* Structure Your Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Structure Your Answer
                        </h4>

                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#555555] text-sm mb-4"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            <span className="text-[#001A0F] font-semibold">
                              Framework:
                            </span>{" "}
                            <span className="text-[#6B9080]">
                              Role → Mission → Culture
                            </span>
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                1.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Explain how the role fits your
                                career trajectory
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                2.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Connect to the company's mission
                                or product
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                3.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Mention what excites you about
                                the culture or team
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Question 2: Tell me about a challenge you've faced */}
                <div>
                  <button
                    className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === "challenge"
                          ? null
                          : "challenge",
                      )
                    }
                  >
                    <span
                      className="text-[#2A2A2A] text-lg"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      Tell me about a challenge you've faced
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                        expandedQuestion === "challenge"
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  {expandedQuestion === "challenge" && (
                    <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                      {/* Practice Button */}
                      <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                        <span
                          className="text-base font-medium"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Practice this question →
                        </span>
                      </button>

                      {/* Model Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Model Answer
                        </h4>
                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#2A2A2A] leading-relaxed text-[13px]"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            "Last year, we faced a major
                            challenge when our biggest feature
                            launch was delayed by two months due
                            to technical debt. As the product
                            lead, I organized a working group to
                            assess the scope, prioritize
                            critical fixes, and create a
                            realistic timeline. We implemented
                            daily standups, brought in
                            additional engineering support, and
                            communicated transparently with
                            stakeholders about the new timeline.
                            We successfully launched six weeks
                            later with 99% of planned features,
                            and the product became our
                            highest-rated release that year."
                          </p>
                        </div>
                      </div>

                      {/* Why This Works */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Why This Works
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Clearly describes a significant
                              challenge
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Shows leadership and
                              problem-solving skills
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Demonstrates transparency with
                              stakeholders
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily:
                                  "'Inter', sans-serif",
                              }}
                            >
                              Ends with a positive, measurable
                              outcome
                            </p>
                          </li>
                        </ul>
                      </div>

                      {/* Structure Your Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Structure Your Answer
                        </h4>

                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#555555] text-sm mb-4"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            <span className="text-[#001A0F] font-semibold">
                              Framework:
                            </span>{" "}
                            <span className="text-[#6B9080]">
                              Situation → Task → Action → Result
                            </span>
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                1.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Set the context: What was the
                                challenge?
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                2.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Explain the actions you took to
                                address it
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                3.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily:
                                    "'Inter', sans-serif",
                                }}
                              >
                                Share the outcome with specific
                                results
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Question 3: What are your strengths? */}
                <div>
                  <button 
                    className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === "strengths"
                          ? null
                          : "strengths",
                      )
                    }
                  >
                    <span
                      className="text-[#2A2A2A] text-lg"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      What are your strengths?
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                        expandedQuestion === "strengths" ? "rotate-180" : ""
                      }`} 
                    />
                  </button>

                  {expandedQuestion === "strengths" && (
                    <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                      {/* Practice Button */}
                      <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                        <span
                          className="text-base font-medium"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Practice this question →
                        </span>
                      </button>

                      {/* Model Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Model Answer
                        </h4>
                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#2A2A2A] leading-relaxed text-[13px]"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            "One of my key strengths is my ability to translate complex technical concepts into clear, actionable insights for non-technical stakeholders. In my current role, I regularly bridge the gap between engineering and business teams, ensuring everyone understands the 'why' behind our decisions. I'm also highly adaptable—I've successfully navigated multiple product pivots and organizational changes by staying focused on the user and maintaining strong cross-functional relationships."
                          </p>
                        </div>
                      </div>

                      {/* Why This Works */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Why This Works
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Names specific, relevant strengths rather than generic qualities
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Provides concrete examples of strengths in action
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Shows how strengths add value to the organization
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Demonstrates self-awareness and adaptability
                            </p>
                          </li>
                        </ul>
                      </div>

                      {/* Structure Your Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Structure Your Answer
                        </h4>

                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#555555] text-sm mb-4"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            <span className="text-[#001A0F] font-semibold">
                              Framework:
                            </span>{" "}
                            <span className="text-[#6B9080]">
                              Strength → Example → Impact
                            </span>
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                1.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Name 2-3 specific strengths relevant to the role
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                2.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Provide brief examples of each in action
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                3.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Connect how these strengths will benefit this role
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Question 4: Where do you see yourself in five years? */}
                <div>
                  <button 
                    className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === "five-years"
                          ? null
                          : "five-years",
                      )
                    }
                  >
                    <span
                      className="text-[#2A2A2A] text-lg"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      Where do you see yourself in five years?
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                        expandedQuestion === "five-years" ? "rotate-180" : ""
                      }`} 
                    />
                  </button>

                  {expandedQuestion === "five-years" && (
                    <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                      {/* Practice Button */}
                      <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                        <span
                          className="text-base font-medium"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Practice this question →
                        </span>
                      </button>

                      {/* Model Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Model Answer
                        </h4>
                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#2A2A2A] leading-relaxed text-[13px]"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            "In five years, I see myself having grown significantly in my product leadership capabilities. I'd love to be leading a cross-functional team on a product that's making a meaningful impact for users. I'm particularly interested in deepening my expertise in AI-powered features and how they can solve real user problems. I'm excited about this role because I see it as a natural stepping stone—I'll gain experience scaling products and working closely with senior leadership, which aligns perfectly with where I want to go."
                          </p>
                        </div>
                      </div>

                      {/* Why This Works */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Why This Works
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Shows ambition and growth mindset without being unrealistic
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Connects future goals directly to this specific role
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Demonstrates thoughtfulness about career trajectory
                            </p>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[14px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              Shows commitment without promising you'll stay forever
                            </p>
                          </li>
                        </ul>
                      </div>

                      {/* Structure Your Answer */}
                      <div>
                        <h4
                          className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Structure Your Answer
                        </h4>

                        <div className="bg-[#F5F5F5] rounded-2xl p-6">
                          <p
                            className="text-[#555555] text-sm mb-4"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            <span className="text-[#001A0F] font-semibold">
                              Framework:
                            </span>{" "}
                            <span className="text-[#6B9080]">
                              Future Vision → Skills to Develop → Why This Role
                            </span>
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                1.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Share your aspirational but realistic career goal
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                2.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Mention specific areas of growth or expertise you want
                              </p>
                            </div>
                            <div className="flex items-start gap-3">
                              <span
                                className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                3.
                              </span>
                              <p
                                className="text-[#555555] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Connect how this role helps you get there
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Text */}
              <div className="text-center pt-20 pb-4">
                <p
                  className="text-[#6B9080] text-xs tracking-[0.3em] uppercase"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  TAKE YOUR TIME · PRACTICE MAKES PROGRESS
                </p>
              </div>
            </div>
          </div>
            </>
          )}

          {/* Why This Role Content */}
          {activeTopic === "why-this-role" && (
            <>
              {/* Question Card */}
              <div className="bg-[#EAF4F4] rounded-3xl p-8 mb-6 text-center">
                <h2
                  className="text-2xl text-[#001A0F]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  "Why do you want this role?"
                </h2>
              </div>

              {/* Answer Guide Card */}
              <div className="bg-gradient-to-b from-[#A4C3B2] to-[#6B9080] rounded-3xl p-8 text-left shadow-lg mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-[#001A0F]" />
                  <p
                    className="text-[#001A0F] text-xs tracking-[0.15em] uppercase"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Answer Guide
                  </p>
                </div>
                <h3
                  className="text-3xl text-[#001A0F]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  How to Answer This
                </h3>
              </div>

              {/* Model Answer Section */}
              {showAnswerGuide && (
                <div className="bg-[#EAF4F4] rounded-3xl p-6 md:p-8 space-y-8">
                  {/* Model Answer */}
                  <div>
                    <h4
                      className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Model Answer
                    </h4>
                    <div className="bg-[#E5E5E5] rounded-2xl p-6">
                      <p
                        className="text-[#2A2A2A] leading-relaxed"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        "I'm really excited about this Product Manager role because it combines three things I'm passionate about: building customer-facing products, working with cross-functional teams, and driving measurable impact. I've been following your company's product evolution over the past year, and I'm impressed by how you've maintained a user-first approach while scaling. The opportunity to lead the onboarding experience specifically appeals to me because my recent work improving activation rates showed me how critical that first experience is. I'm at a point in my career where I want to take on more strategic ownership, and this role feels like the perfect next step."
                      </p>
                    </div>
                  </div>

                  {/* Why This Works */}
                  <div>
                    <h4
                      className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Why This Works
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                        <p
                          className="text-[#2A2A2A] leading-relaxed"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Shows genuine research about the company
                        </p>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                        <p
                          className="text-[#2A2A2A] leading-relaxed"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Connects personal values to company values
                        </p>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                        <p
                          className="text-[#2A2A2A] leading-relaxed"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          References specific, relevant experience
                        </p>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                        <p
                          className="text-[#2A2A2A] leading-relaxed"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          Expresses clear career growth motivation
                        </p>
                      </li>
                    </ul>
                  </div>

                  {/* Structure Your Answer */}
                  <div>
                    <h4
                      className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Structure Your Answer
                    </h4>

                    {/* Framework Box */}
                    <div className="bg-[#D4E5DD] rounded-2xl p-6 mb-4">
                      <p
                        className="text-[#555555] text-sm mb-4"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        <span className="text-[#001A0F] font-semibold">
                          Framework:
                        </span>{" "}
                        <span className="text-[#6B9080]">
                          Role + Company + Timing
                        </span>
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-[#6B9080] font-semibold text-sm mt-0.5"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            1.
                          </span>
                          <p
                            className="text-[#555555] text-sm leading-relaxed"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Explain what excites you about the specific role responsibilities
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span
                            className="text-[#6B9080] font-semibold text-sm mt-0.5"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            2.
                          </span>
                          <p
                            className="text-[#555555] text-sm leading-relaxed"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Connect your experience to what the company needs
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span
                            className="text-[#6B9080] font-semibold text-sm mt-0.5"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            3.
                          </span>
                          <p
                            className="text-[#555555] text-sm leading-relaxed"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Reference something specific you've learned about the company
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span
                            className="text-[#6B9080] font-semibold text-sm mt-0.5"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            4.
                          </span>
                          <p
                            className="text-[#555555] text-sm leading-relaxed"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Share why this is the right next step in your career
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Prepare Your Answer Section - Separate Box */}
              <div className="bg-[#EAF4F4] rounded-3xl p-[32px] mx-[0px] my-[60px]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#D4E5DD] flex items-center justify-center">
                    <Edit3 className="w-4 h-4 text-[#6B9080]" />
                  </div>
                  <div>
                    <h3
                      className="text-xl text-[#001A0F] mb-1"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      What interests you about this specific opportunity?
                    </h3>
                    <p
                      className="text-[#555555] text-sm"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Think about what you've learned about the role, company, and why it aligns with your goals.
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    value={careerStory}
                    onChange={(e) => setCareerStory(e.target.value)}
                    placeholder="I'm interested in this role because... The company's approach to... resonates with me... This aligns with my goal to..."
                    className="w-full bg-[#E5E5E5] rounded-2xl p-6 text-[#2A2A2A] min-h-[200px] resize-none focus:outline-none focus:ring-2 focus:ring-[#6B9080] placeholder:text-[#999999]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                  <div
                    className="absolute bottom-4 right-6 text-xs text-[#999999]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {careerStory.length} characters
                  </div>
                </div>
              </div>

              {/* Now Say It Out Loud Section */}
              <div className="bg-[#EAF4F4] rounded-3xl p-8 mb-6">
                <div className="flex items-start gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#D4E5DD] flex items-center justify-center flex-shrink-0">
                    <Mic className="w-5 h-5 text-[#6B9080]" />
                  </div>
                  <div>
                    <h3
                      className="text-2xl text-[#001A0F] mb-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      Practice your answer
                    </h3>
                    <p
                      className="text-[#555555]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Record yourself answering "Why do you want this role?" in 60 seconds or less.
                    </p>
                  </div>
                </div>

                {/* Timer Box */}
                <div className="bg-[#E5E5E5] rounded-3xl p-8 mb-6">
                  <div className="text-center mb-6">
                    <div
                      className="text-7xl text-[#555555] mb-2"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {Math.floor(timeLeft / 60)}:
                      {(timeLeft % 60).toString().padStart(2, "0")}
                    </div>
                    <p
                      className="text-[#999999] text-xs tracking-[0.2em] uppercase"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      60 SECONDS MAX
                    </p>
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={() => setIsRecording(!isRecording)}
                      className={`px-8 py-3 rounded-full flex items-center gap-2 transition-all ${
                        isRecording
                          ? "bg-[#A4C3B2] text-[#001A0F]"
                          : "bg-[#6B9080] text-[#EAF4F4] hover:bg-[#A4C3B2]"
                      }`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <Mic className="w-4 h-4" />
                      {isRecording
                        ? "Stop Recording"
                        : "Start Recording"}
                    </button>
                  </div>
                </div>

                {/* Reflect on Delivery */}
                <div className="bg-[#D4E5DD] rounded-3xl p-8">
                  <h4
                    className="text-[#6B9080] text-xs tracking-[0.2em] mb-6 uppercase font-semibold"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Reflect on Delivery
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        1
                      </div>
                      <p
                        className="text-[#555555] pt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Did you reference something specific about the role or company?
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div
                        className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        2
                      </div>
                      <p
                        className="text-[#555555] pt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Did you connect your past experience to what they need?
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div
                        className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        3
                      </div>
                      <p
                        className="text-[#555555] pt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Did you express genuine enthusiasm?
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div
                        className="w-6 h-6 rounded-full bg-[#6B9080]/20 flex items-center justify-center flex-shrink-0 text-[#6B9080] text-sm"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        4
                      </div>
                      <p
                        className="text-[#555555] pt-0.5"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Did you explain why this is the right next step for you?
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Questions Section */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  backgroundImage: `url(${exploreQuestionsImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="p-8 bg-[#001A0F]">
                  {/* Header with Search Icon */}
                  <div className="flex items-start gap-4 mb-8 -mx-8 px-8">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 -ml-4">
                      <Search className="w-6 h-6 text-[#A4C3B2]" />
                    </div>
                    <div>
                      <h3
                        className="text-[#EAF4F4] mb-2 leading-tight text-[24px] w-full"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        Related Questions
                      </h3>
                      <p
                        className="text-[#A4C3B2]"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        More ways interviewers might ask about your interest in the role.
                      </p>
                    </div>
                  </div>

                  {/* Question Cards */}
                <div className="space-y-4 mb-8">
                  {/* Question 1: Why do you want to work here? */}
                  <div>
                    <button
                      className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                      onClick={() =>
                        setExpandedQuestion(
                          expandedQuestion === "why-company"
                            ? null
                            : "why-company",
                        )
                      }
                    >
                      <span
                        className="text-[#2A2A2A] text-lg"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        Why do you want to work here?
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                          expandedQuestion === "why-company"
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {expandedQuestion === "why-company" && (
                      <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                        {/* Practice Button */}
                        <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                          <span
                            className="text-base font-medium"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Practice this question →
                          </span>
                        </button>

                        {/* Model Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Model Answer
                          </h4>
                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[12px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              "I'm really excited about your company's mission to democratize access to financial tools. I've been following your product launches over the past year, and I'm impressed by how you've maintained a user-first approach while scaling rapidly. The combination of innovation in fintech and a strong culture of collaboration really resonates with me. I also admire how your team has been transparent about the challenges you've faced—it shows authenticity and a commitment to continuous improvement, which aligns with my own values."
                            </p>
                          </div>
                        </div>

                        {/* Why This Works */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Why This Works
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Shows genuine research and knowledge about the company
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Connects personal values to company values
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Mentions specific, recent company achievements
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Demonstrates enthusiasm without being overly flattering
                              </p>
                            </li>
                          </ul>
                        </div>

                        {/* Structure Your Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Structure Your Answer
                          </h4>

                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#555555] text-sm mb-4"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              <span className="text-[#001A0F] font-semibold">
                                Framework:
                              </span>{" "}
                              <span className="text-[#6B9080]">
                                Mission → Product → Culture
                              </span>
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  1.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Start with what drew you to the company's mission
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  2.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Mention specific products or initiatives you admire
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  3.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Connect to the culture or values that resonate with you
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Question 2: What interests you about this position? */}
                  <div>
                    <button
                      className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                      onClick={() =>
                        setExpandedQuestion(
                          expandedQuestion === "position-interest"
                            ? null
                            : "position-interest",
                        )
                      }
                    >
                      <span
                        className="text-[#2A2A2A] text-lg"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        What interests you about this position?
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                          expandedQuestion === "position-interest"
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {expandedQuestion === "position-interest" && (
                      <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                        {/* Practice Button */}
                        <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                          <span
                            className="text-base font-medium"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Practice this question →
                          </span>
                        </button>

                        {/* Model Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Model Answer
                          </h4>
                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[12px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              "This role excites me because it sits at the intersection of product strategy and customer impact—two areas I'm passionate about. I'm particularly drawn to the opportunity to lead a cross-functional team and shape the roadmap for a product that serves millions of users. The job description mentioned working closely with data analytics, which aligns perfectly with my data-driven approach to decision-making. I also see this as a chance to deepen my expertise in subscription-based business models, which is where I want to focus my career growth."
                            </p>
                          </div>
                        </div>

                        {/* Why This Works */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Why This Works
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Identifies specific aspects of the role that align with strengths
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                References details from the job description
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Shows how the role fits into career development goals
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Expresses genuine excitement about the work itself
                              </p>
                            </li>
                          </ul>
                        </div>

                        {/* Structure Your Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Structure Your Answer
                          </h4>

                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#555555] text-sm mb-4"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              <span className="text-[#001A0F] font-semibold">
                                Framework:
                              </span>{" "}
                              <span className="text-[#6B9080]">
                                Skills Match → Unique Aspects → Growth
                              </span>
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  1.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Highlight how your skills align with key responsibilities
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  2.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Mention unique or exciting aspects of this specific role
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  3.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Connect to your professional development goals
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Question 3: Why are you leaving your current role? */}
                  <div>
                    <button
                      className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                      onClick={() =>
                        setExpandedQuestion(
                          expandedQuestion === "leaving-role"
                            ? null
                            : "leaving-role",
                        )
                      }
                    >
                      <span
                        className="text-[#2A2A2A] text-lg"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        Why are you leaving your current role?
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                          expandedQuestion === "leaving-role"
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {expandedQuestion === "leaving-role" && (
                      <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                        {/* Practice Button */}
                        <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                          <span
                            className="text-base font-medium"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Practice this question →
                          </span>
                        </button>

                        {/* Model Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Model Answer
                          </h4>
                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[12px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              "I've learned a tremendous amount at my current company and I'm grateful for the opportunities I've had there. Over the past three years, I've grown from an individual contributor to leading a small team, and I've successfully launched two major product features. However, I'm now looking for a role where I can take on more strategic responsibility and work on products that operate at a larger scale. I'm ready for the next step in my career, and this position offers exactly the kind of challenges and impact I'm seeking."
                            </p>
                          </div>
                        </div>

                        {/* Why This Works */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Why This Works
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Stays positive and professional about current employer
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Acknowledges growth and accomplishments at current role
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Frames departure as seeking growth, not running away
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Connects directly to what this new role offers
                              </p>
                            </li>
                          </ul>
                        </div>

                        {/* Structure Your Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Structure Your Answer
                          </h4>

                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#555555] text-sm mb-4"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              <span className="text-[#001A0F] font-semibold">
                                Framework:
                              </span>{" "}
                              <span className="text-[#6B9080]">
                                Gratitude → Growth → New Opportunity
                              </span>
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  1.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Express appreciation for current role and what you've learned
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  2.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Explain what you're seeking in your next opportunity
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  3.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Connect how this new role fulfills those goals
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Question 4: What do you know about our company? */}
                  <div>
                    <button
                      className="w-full bg-[#EAF4F4] rounded-3xl text-left flex items-center justify-between hover:bg-white transition-colors m-[0px] p-[24px]"
                      onClick={() =>
                        setExpandedQuestion(
                          expandedQuestion === "company-knowledge"
                            ? null
                            : "company-knowledge",
                        )
                      }
                    >
                      <span
                        className="text-[#2A2A2A] text-lg"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        What do you know about our company?
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#555555] flex-shrink-0 transition-transform ${
                          expandedQuestion === "company-knowledge"
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {expandedQuestion === "company-knowledge" && (
                      <div className="bg-white rounded-3xl p-8 mt-4 space-y-6 -mx-8">
                        {/* Practice Button */}
                        <button className="w-full bg-[#6B9080] text-[#EAF4F4] rounded-full py-4 text-center hover:bg-[#A4C3B2] transition-colors">
                          <span
                            className="text-base font-medium"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Practice this question →
                          </span>
                        </button>

                        {/* Model Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Model Answer
                          </h4>
                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#2A2A2A] leading-relaxed text-[12px]"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              "From my research, I know you were founded in 2018 with a mission to simplify small business accounting. You've grown to serve over 500,000 businesses and recently raised a Series C. I've been impressed by your 'Features in Beta' program, where you involve customers early in the development process—that really speaks to your commitment to user-centered design. I also read your CEO's recent blog post about sustainable growth over rapid scaling, which aligns with how I think about building products for the long term."
                            </p>
                          </div>
                        </div>

                        {/* Why This Works */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Why This Works
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Demonstrates thorough research beyond the company website
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Includes specific facts and figures to show preparation
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Highlights unique aspects that differentiate the company
                              </p>
                            </li>
                            <li className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-[#6B9080] mt-2 flex-shrink-0" />
                              <p
                                className="text-[#2A2A2A] leading-relaxed text-[14px]"
                                style={{
                                  fontFamily: "'Inter', sans-serif",
                                }}
                              >
                                Connects company philosophy to personal approach
                              </p>
                            </li>
                          </ul>
                        </div>

                        {/* Structure Your Answer */}
                        <div>
                          <h4
                            className="text-[#6B9080] text-xs tracking-[0.2em] mb-4 uppercase font-semibold"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Structure Your Answer
                          </h4>

                          <div className="bg-[#F5F5F5] rounded-2xl p-6">
                            <p
                              className="text-[#555555] text-sm mb-4"
                              style={{
                                fontFamily: "'Inter', sans-serif",
                              }}
                            >
                              <span className="text-[#001A0F] font-semibold">
                                Framework:
                              </span>{" "}
                              <span className="text-[#6B9080]">
                                Facts → Unique Insights → Personal Connection
                              </span>
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  1.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Share basic facts about the company's history and growth
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  2.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Mention something specific that caught your attention
                                </p>
                              </div>
                              <div className="flex items-start gap-3">
                                <span
                                  className="text-[#6B9080] font-semibold text-sm mt-0.5"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  3.
                                </span>
                                <p
                                  className="text-[#555555] text-sm leading-relaxed"
                                  style={{
                                    fontFamily: "'Inter', sans-serif",
                                  }}
                                >
                                  Explain why what you learned resonates with you
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Text */}
                <div className="text-center pt-20 pb-4">
                  <p
                    className="text-[#6B9080] text-xs tracking-[0.3em] uppercase"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    RESEARCH MAKES THE DIFFERENCE
                  </p>
                </div>
              </div>
            </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}