import React, { useEffect, useRef, useState } from "react";
import { VapiWidget } from "@vapi-ai/client-sdk-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// Add custom styles for animations
const customStyles = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes subtitle-glow {
    0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.3); }
    50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.6); }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
  
  .animate-subtitle-glow {
    animation: subtitle-glow 2s ease-in-out infinite;
  }
`;

// Inject styles
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = customStyles;
  document.head.appendChild(styleSheet);
}

const Interview = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCallActive, setIsCallActive] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interviewData, setInterviewData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [assistantMessage, setAssistantMessage] = useState("");
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false);
  const vapiRef = useRef(null);

  // --- New States for mic/camera ---
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const videoRef = useRef(null);
  const mediaStreamRef = useRef(null);

  // Load interview info & questions
  useEffect(() => {
    if (!user || !user.access) {
      toast.error("You must be logged in to start an interview.");
      navigate("/login");
      return;
    }

    try {
      const stored = localStorage.getItem("current_interview");
      if (!stored) {
        toast.error("No active interview session found.");
        navigate("/");
        return;
      }
      const data = JSON.parse(stored);
      setInterviewData(data);
      fetchQuestions(data.id, user.access);
    } catch {
      toast.error("Failed to parse interview data.");
      navigate("/");
    }
  }, [navigate, user]);

  const fetchQuestions = async (id, token) => {
    setIsLoading(true);
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/questions/list/${id}/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.data?.length) setQuestions(res.data);
      else {
        toast.error("No questions generated.");
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || "Could not load questions.");
      navigate("/");
    } finally {
      setIsLoading(false);
    }
  };

  // Video stream management
  useEffect(() => {
    const initMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        mediaStreamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch {
        toast.error("Could not access camera/microphone.");
      }
    };

    initMedia();
    return () => {
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const toggleMic = () => {
    const tracks = mediaStreamRef.current?.getAudioTracks();
    if (tracks?.length) {
      tracks[0].enabled = !tracks[0].enabled;
      setMicOn(tracks[0].enabled);
    }
  };

  const toggleCamera = () => {
    const tracks = mediaStreamRef.current?.getVideoTracks();
    if (tracks?.length) {
      tracks[0].enabled = !tracks[0].enabled;
      setCameraOn(tracks[0].enabled);
    }
  };

  const handleMessage = (m) => {
    if (m.role === "assistant") {
      // Display what the assistant is saying as live subtitles
      setAssistantMessage(m.content || "");
      setIsAssistantSpeaking(true);

      // Clear assistant message after a delay
      setTimeout(() => {
        setIsAssistantSpeaking(false);
      }, 3000);
    }

    if (m.role === "user" && questions[currentIndex]) {
      if (currentIndex < questions.length - 1) setCurrentIndex((p) => p + 1);
    }
  };

  const handleSpeechUpdate = (s) => {
    if (s.transcript) {
      setTranscript(s.transcript);
    }
  };

  const handleCallStart = () => {
    setIsCallActive(true);
    toast.success("Interview started! Listen carefully to the questions.");
  };

  const handleCallEnd = () => {
    setIsCallActive(false);
    setAssistantMessage("");
    setIsAssistantSpeaking(false);
  };

  // Auto-start call when component mounts and questions are loaded
  useEffect(() => {
    if (questions.length > 0 && !isCallActive && vapiRef.current) {
      // Small delay to ensure everything is ready
      const timer = setTimeout(() => {
        try {
          vapiRef.current?.start();
        } catch (error) {
          console.log("Auto-start failed, user will need to click start");
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [questions.length, isCallActive]);

  if (isLoading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Loading Your Interview
          </h2>
          <p className="text-slate-300">
            Preparing questions and setting up your session...
          </p>
        </div>
      </div>
    );

  if (!questions.length)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center bg-red-500/10 border border-red-500/20 rounded-2xl p-8">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-bold text-red-400 mb-2">
            No Questions Available
          </h2>
          <p className="text-red-300">
            No questions are available for this interview session.
          </p>
        </div>
      </div>
    );

  const interviewComplete = currentIndex >= questions.length;
  const progressPercentage = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎤</span>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Voice Interview
            </h1>
          </div>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-300">Progress</span>
              <span className="text-sm text-blue-400 font-semibold">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {!interviewComplete ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Video & Controls */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Live Video Feed
              </h2>

              <div className="relative mb-6">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted={!micOn}
                  className={`w-full aspect-video rounded-xl border-2 border-slate-600 shadow-2xl object-cover transition-all duration-300 ${
                    cameraOn ? "opacity-100 scale-100" : "opacity-40 scale-95"
                  }`}
                />

                {/* Video Overlay */}
                {!cameraOn && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 rounded-xl">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-2xl">📷</span>
                      </div>
                      <p className="text-slate-400 font-medium">
                        Camera is off
                      </p>
                    </div>
                  </div>
                )}

                {/* Status Indicators */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                      micOn
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    <span>{micOn ? "🎙️" : "🔇"}</span>
                    {micOn ? "Mic On" : "Mic Off"}
                  </div>
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                      isCallActive
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "bg-slate-500/20 text-slate-400 border border-slate-500/30"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        isCallActive
                          ? "bg-red-400 animate-pulse"
                          : "bg-slate-400"
                      }`}
                    ></div>
                    {isCallActive ? "Recording" : "Standby"}
                  </div>
                </div>
              </div>

              {/* Media Controls */}
              <div className="flex justify-center gap-4 mb-6">
                <button
                  onClick={toggleMic}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
                    micOn
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg"
                      : "bg-slate-700 hover:bg-slate-600 text-slate-300"
                  }`}
                >
                  <span className="text-lg">{micOn ? "🎙️" : "🔇"}</span>
                  {micOn ? "Mic On" : "Mic Off"}
                </button>
                <button
                  onClick={toggleCamera}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
                    cameraOn
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg"
                      : "bg-slate-700 hover:bg-slate-600 text-slate-300"
                  }`}
                >
                  <span className="text-lg">{cameraOn ? "📹" : "📷"}</span>
                  {cameraOn ? "Camera On" : "Camera Off"}
                </button>
              </div>

              {/* Interview Status */}
              <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                <p className="text-slate-300 mb-2">
                  {isCallActive
                    ? "🎯 Interview in progress… answer each question clearly."
                    : "🚀 Press Start Interview when ready."}
                </p>
                <div className="text-sm text-slate-400">
                  Question {currentIndex + 1} of {questions.length}
                </div>
              </div>
            </div>

            {/* Right Panel - Question & Controls */}
            <div className="space-y-6">
              {/* Current Question */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    Question {currentIndex + 1} of {questions.length}
                  </div>
                  <h2 className="text-2xl font-bold text-white leading-tight">
                    {questions[currentIndex].text}
                  </h2>
                </div>

                {/* Live Assistant Subtitles */}
                {isAssistantSpeaking && assistantMessage && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl animate-subtitle-glow">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-blue-400 text-sm font-medium">
                        🎤 AI Interviewer Speaking
                      </span>
                      <div className="ml-auto flex gap-1">
                        <div
                          className="w-1 h-4 bg-blue-400 rounded animate-pulse"
                          style={{ animationDelay: "0ms" }}
                        ></div>
                        <div
                          className="w-1 h-3 bg-blue-400 rounded animate-pulse"
                          style={{ animationDelay: "150ms" }}
                        ></div>
                        <div
                          className="w-1 h-5 bg-blue-400 rounded animate-pulse"
                          style={{ animationDelay: "300ms" }}
                        ></div>
                        <div
                          className="w-1 h-2 bg-blue-400 rounded animate-pulse"
                          style={{ animationDelay: "450ms" }}
                        ></div>
                      </div>
                    </div>
                    <p className="text-white text-lg leading-relaxed animate-fade-in font-medium">
                      "{assistantMessage}"
                    </p>
                  </div>
                )}

                {/* Show when assistant is about to speak */}
                {isCallActive && !isAssistantSpeaking && (
                  <div className="mt-6 p-3 bg-slate-700/30 border border-slate-600/50 rounded-xl">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                      <span className="text-slate-400 text-sm">
                        Listening for AI response...
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Vapi Widget */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      isCallActive
                        ? "bg-green-400 animate-pulse"
                        : "bg-blue-400"
                    }`}
                  ></span>
                  Interview Controls
                  {isCallActive && (
                    <span className="ml-auto text-sm text-green-400 font-medium">
                      ● Live
                    </span>
                  )}
                </h3>
                <VapiWidget
                  ref={vapiRef}
                  publicKey="ba9925cd-79ac-4d55-bf87-f28c7ccdd926"
                  mode="voice"
                  size="full"
                  theme="dark"
                  mainLabel="Interview"
                  startButtonText={
                    isCallActive ? "Interview Running" : "Start Interview"
                  }
                  endButtonText="End Interview"
                  assistant={{
                    model: {
                      provider: "openai",
                      model: "gpt-4",
                      messages: [
                        {
                          role: "system",
                          content: `You are a professional interviewer. Ask ${
                            questions.length
                          } questions one by one. Start with: "${
                            questions[currentIndex].text
                          }". Wait for complete answers before moving to the next question. Be encouraging and professional. Questions: ${questions
                            .map((q) => q.text)
                            .join(" | ")}`,
                        },
                      ],
                    },
                    voice: {
                      provider: "11labs",
                      voiceId: "pNInz6obpgDQGcFmaJgB",
                    },
                    firstMessage: `Welcome to your interview! I'll be asking you ${questions.length} questions today. Let's begin with the first question: ${questions[currentIndex].text}`,
                  }}
                  onMessage={handleMessage}
                  onCallStart={handleCallStart}
                  onCallEnd={handleCallEnd}
                  onSpeechUpdate={handleSpeechUpdate}
                  speech={{ model: "whisper-1" }}
                />

                {/* Auto-start notification */}
                {!isCallActive && questions.length > 0 && (
                  <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <p className="text-blue-300 text-sm flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      Interview will start automatically, or click "Start
                      Interview" to begin manually.
                    </p>
                  </div>
                )}
              </div>

              {/* Live Transcript */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                  Live Transcript
                </h3>
                <div className="bg-slate-900/50 rounded-xl p-4 min-h-[120px] max-h-[200px] overflow-y-auto">
                  <p className="whitespace-pre-line text-slate-200 text-sm leading-relaxed">
                    {transcript || (
                      <span className="text-slate-500 italic flex items-center gap-2">
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></span>
                        Waiting for speech...
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Interview Complete */
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎉</span>
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-4">
                Interview Completed!
              </h2>
              <p className="text-green-200 text-lg mb-6">
                Congratulations! You have successfully answered all{" "}
                {questions.length} questions.
              </p>
              <div className="bg-green-500/10 rounded-xl p-4">
                <p className="text-green-300 text-sm">
                  Your responses have been recorded and will be reviewed by our
                  team.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Interview;
