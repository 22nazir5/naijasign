 import { useState, useEffect, useRef } from "react";

// =============================================
// COLORS
// =============================================
const C = {
  bg: "#0A0C10",
  surface: "#111318",
  card: "#161B24",
  border: "#1E2633",
  green: "#00E676",
  greenDim: "#00C853",
  amber: "#FFB300",
  red: "#FF5252",
  blue: "#448AFF",
  text: "#E8EDF5",
  muted: "#6B7A99",
};

// =============================================
// DATA - ALL LESSONS
// =============================================
const LESSONS = [
  {
    id: 1,
    title: "Greetings",
    emoji: "👋",
    level: "Beginner",
    signs: [
      { word: "Hello",    description: "Open palm, wave side to side",              fingers: "all-open", color: C.green },
      { word: "Thank You",description: "Flat hand from chin, moving forward",       fingers: "flat",     color: C.blue  },
      { word: "Please",   description: "Circular motion on chest with flat hand",   fingers: "flat",     color: C.amber },
      { word: "Sorry",    description: "Fist, circular motion on chest",            fingers: "fist",     color: C.red   },
      { word: "Yes",      description: "Fist nodding up and down",                  fingers: "fist",     color: C.green },
      { word: "No",       description: "Index & middle finger close on thumb",      fingers: "pinch",    color: C.red   },
    ],
  },
  {
    id: 2,
    title: "Numbers 1–10",
    emoji: "🔢",
    level: "Beginner",
    signs: [
      { word: "One",  description: "Index finger pointing up",         fingers: "one",   color: C.green },
      { word: "Two",  description: "Index and middle finger up",       fingers: "two",   color: C.blue  },
      { word: "Three",description: "Thumb, index, middle finger up",   fingers: "three", color: C.amber },
      { word: "Four", description: "Four fingers up, thumb folded",    fingers: "four",  color: C.red   },
      { word: "Five", description: "All five fingers spread open",     fingers: "five",  color: C.green },
      { word: "Ten",  description: "Thumb up, shake wrist",            fingers: "thumb", color: C.blue  },
    ],
  },
  {
    id: 3,
    title: "Family",
    emoji: "👨‍👩‍👧",
    level: "Intermediate",
    signs: [
      { word: "Mother", description: "Thumb touches chin, fingers spread",              fingers: "five",   color: C.amber },
      { word: "Father", description: "Thumb touches forehead, fingers spread",          fingers: "five",   color: C.blue  },
      { word: "Brother",description: "L-shape hand, then flat hands come together",     fingers: "L",      color: C.green },
      { word: "Sister", description: "A-shape at chin, then flat hands come together",  fingers: "A",      color: C.red   },
      { word: "Baby",   description: "Arms cradled, rocking side to side",              fingers: "cradle", color: C.amber },
    ],
  },
  {
    id: 4,
    title: "Emergency Signs",
    emoji: "🚨",
    level: "Essential",
    signs: [
      { word: "Help!",  description: "Thumb up on flat palm, push upward urgently", fingers: "thumb",   color: C.red  },
      { word: "Doctor", description: "Fingertips tap inner wrist (like taking pulse)",fingers: "D",      color: C.blue },
      { word: "Police", description: "P-shape hand tapped on shoulder badge area",   fingers: "P",       color: C.green},
      { word: "Fire",   description: "Flickering fingers moving upward like flames", fingers: "flicker", color: C.red  },
    ],
  },
  {
    id: 5,
    title: "Colours",
    emoji: "🎨",
    level: "Beginner",
    signs: [
      { word: "Red",    description: "Index finger brushes down lips",                         fingers: "one",   color: C.red   },
      { word: "Blue",   description: "B-handshape, twist at wrist",                            fingers: "four",  color: C.blue  },
      { word: "Green",  description: "G-handshape, shake side to side",                        fingers: "L",     color: C.green },
      { word: "Yellow", description: "Y-handshape, shake side to side",                        fingers: "thumb", color: C.amber },
      { word: "White",  description: "Open hand on chest, pull away closing fingers to fist",  fingers: "five",  color: C.text  },
    ],
  },
  {
    id: 6,
    title: "School & Education",
    emoji: "📚",
    level: "Intermediate",
    signs: [
      { word: "School",  description: "Clap hands twice",                                      fingers: "flat",  color: C.blue  },
      { word: "Teacher", description: "Flat hands at temples, move forward and open",          fingers: "flat",  color: C.green },
      { word: "Learn",   description: "Fingers scoop from flat palm up to forehead",           fingers: "five",  color: C.amber },
      { word: "Book",    description: "Both palms together then open like a book",             fingers: "flat",  color: C.red   },
      { word: "Write",   description: "Mime writing with index on palm",                       fingers: "one",   color: C.blue  },
      { word: "Exam",    description: "Both index fingers point down, then wiggle outward",    fingers: "two",   color: C.red   },
    ],
  },
];

// =============================================
// HAND DRAWING COMPONENT (SVG)
// =============================================
function Hand({ type = "all-open", color = C.green, size = 90 }) {
  const shapes = {
    "all-open": { f: [1, 1, 1, 1], t: 1    },
    "flat":     { f: [1, 1, 1, 1], t: 0.25 },
    "fist":     { f: [0, 0, 0, 0], t: 0    },
    "one":      { f: [1, 0, 0, 0], t: 0    },
    "two":      { f: [1, 1, 0, 0], t: 0    },
    "three":    { f: [1, 1, 1, 0], t: 1    },
    "four":     { f: [1, 1, 1, 1], t: 0    },
    "five":     { f: [1, 1, 1, 1], t: 1    },
    "thumb":    { f: [0, 0, 0, 0], t: 1    },
    "pinch":    { f: [0.2,0.2,0,0],t: 0.2  },
    "L":        { f: [1, 0, 0, 0], t: 1    },
    "A":        { f: [0, 0, 0, 0], t: 0.5  },
    "D":        { f: [1, 0, 0, 0], t: 0.8  },
    "P":        { f: [0, 1, 1, 0], t: 0    },
    "cradle":   { f: [0.5,0.5,0.5,0.5],t:0.5},
    "flicker":  { f: [1, 1, 1, 1], t: 1    },
  };

  const s = shapes[type] || shapes["all-open"];
  const fingerX = [36, 50, 64, 78];
  const fingerBaseY = [60, 50, 46, 50];

  return (
    <svg
      viewBox="0 0 110 125"
      width={size}
      height={size}
      style={{ filter: `drop-shadow(0 0 10px ${color}66)` }}
    >
      {/* Palm */}
      <ellipse cx="57" cy="93" rx="33" ry="28" fill={color} opacity="0.12" stroke={color} strokeWidth="1.5" />

      {/* Thumb */}
      <g transform="translate(16,76) rotate(-38)">
        <rect x="-5" y={-32 * s.t} width="10" height={32 * s.t} rx="5"
          fill={color} opacity={s.t > 0.3 ? 0.9 : 0.2} />
      </g>

      {/* Four Fingers */}
      {fingerX.map((x, i) => (
        <g key={i}>
          <rect
            x={x - 5}
            y={fingerBaseY[i] - 38 * s.f[i]}
            width="10"
            height={38 * s.f[i]}
            rx="5"
            fill={color}
            opacity={s.f[i] > 0.5 ? 0.88 : 0.2}
          />
          {/* Knuckle */}
          <circle cx={x} cy={fingerBaseY[i]} r="5" fill={color} opacity="0.4" />
        </g>
      ))}
    </svg>
  );
}

// =============================================
// AI TUTOR MODAL
// =============================================
function AITutor({ onClose }) {
  const [msgs, setMsgs] = useState([
    {
      role: "assistant",
      content:
        "Sannu! I'm your NaijaSign AI Tutor 🤟\n\nAsk me anything about Nigerian Sign Language — how to do a sign, deaf culture in Nigeria, learning tips, or anything else!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput("");
    const updated = [...msgs, { role: "user", content: text }];
    setMsgs(updated);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are an expert Nigerian Sign Language (NSL) tutor inside the NaijaSign app.
Help users learn NSL signs, deaf culture in Nigeria, hand gestures, and encouragement.
Be warm, practical, culturally Nigerian. Use occasional Hausa/Yoruba/Igbo. Use emojis. Keep responses concise.`,
          messages: updated.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.map((c) => c.text).join("") || "Try again!";
      setMsgs((p) => [...p, { role: "assistant", content: reply }]);
    } catch {
      setMsgs((p) => [...p, { role: "assistant", content: "Network error. Try again." }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, backdropFilter: "blur(10px)", padding: "16px" }}>
      <div style={{ background: C.card, border: `1px solid ${C.green}44`, borderRadius: "20px", width: "100%", maxWidth: "520px", height: "570px", display: "flex", flexDirection: "column", boxShadow: `0 0 80px ${C.green}18` }}>
        
        {/* Header */}
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: `linear-gradient(135deg,${C.green},${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px" }}>🤟</div>
            <div>
              <div style={{ color: C.text, fontWeight: "800", fontSize: "14px" }}>NaijaSign AI Tutor</div>
              <div style={{ color: C.green, fontSize: "11px" }}>● Online</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.muted, fontSize: "20px", cursor: "pointer" }}>✕</button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "82%", padding: "11px 15px", borderRadius: "16px", background: m.role === "user" ? `linear-gradient(135deg,${C.green}28,${C.blue}28)` : C.surface, border: `1px solid ${m.role === "user" ? C.green + "33" : C.border}`, color: C.text, fontSize: "13px", lineHeight: "1.65", whiteSpace: "pre-wrap" }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: "5px", padding: "10px 14px" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: "7px", height: "7px", borderRadius: "50%", background: C.green, animation: `bounce 1s infinite ${i * 0.18}s` }} />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: "14px 18px", borderTop: `1px solid ${C.border}`, display: "flex", gap: "8px" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about any sign..."
            style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: "12px", padding: "11px 14px", color: C.text, fontSize: "13px", outline: "none" }}
          />
          <button
            onClick={send}
            disabled={loading}
            style={{ background: loading ? C.border : `linear-gradient(135deg,${C.green},${C.greenDim})`, border: "none", borderRadius: "12px", padding: "11px 18px", color: "#000", fontWeight: "800", cursor: loading ? "not-allowed" : "pointer", fontSize: "13px" }}
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }`}</style>
    </div>
  );
}

// =============================================
// SIGN CARD (flip to reveal)
// =============================================
function SignCard({ sign, index }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{ background: open ? `linear-gradient(135deg,${sign.color}15,${C.card})` : C.card, border: `1px solid ${open ? sign.color + "55" : C.border}`, borderRadius: "14px", padding: "20px", cursor: "pointer", transition: "all 0.25s", position: "relative", animation: `fadeUp 0.4s ease ${index * 0.06}s both`, transform: open ? "scale(1.01)" : "scale(1)" }}
    >
      <div style={{ position: "absolute", top: "10px", right: "10px", background: done ? `${C.green}22` : `${C.muted}15`, border: `1px solid ${done ? C.green : C.border}`, borderRadius: "20px", padding: "2px 9px", fontSize: "10px", color: done ? C.green : C.muted, fontWeight: "700" }}>
        {done ? "✓ Done" : "Tap"}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Hand type={sign.fingers} color={sign.color} size={78} />
        <div>
          <div style={{ color: sign.color, fontSize: "20px", fontWeight: "900" }}>{sign.word}</div>
          <div style={{ color: C.text, fontSize: "12px", lineHeight: "1.6", marginTop: "5px", opacity: open ? 1 : 0.45, transition: "opacity 0.3s" }}>
            {open ? sign.description : "Tap to see how to sign"}
          </div>
          {open && (
            <button
              onClick={(e) => { e.stopPropagation(); setDone(true); }}
              style={{ marginTop: "10px", background: done ? `${C.green}22` : "transparent", border: `1px solid ${C.green}55`, borderRadius: "8px", padding: "5px 12px", color: C.green, fontSize: "11px", cursor: "pointer", fontWeight: "700" }}
            >
              {done ? "✓ Practiced!" : "Mark Practiced"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// =============================================
// QUIZ MODE
// =============================================
function Quiz({ lesson, onBack }) {
  const signs = lesson.signs;
  const [cur, setCur] = useState(0);
  const [score, setScore] = useState(0);
  const [sel, setSel] = useState(null);
  const [done, setDone] = useState(false);

  const sign = signs[cur];

  // Build 4 options including the correct one
  const buildOptions = () => {
    const others = signs.filter((s) => s.word !== sign.word).sort(() => Math.random() - 0.5).slice(0, 3).map((s) => s.word);
    return [...others, sign.word].sort(() => Math.random() - 0.5);
  };
  const [options] = useState(buildOptions);

  const pick = (opt) => {
    if (sel !== null) return;
    setSel(opt);
    if (opt === sign.word) setScore((s) => s + 1);
    setTimeout(() => {
      if (cur + 1 >= signs.length) setDone(true);
      else { setCur((c) => c + 1); setSel(null); }
    }, 1100);
  };

  if (done) {
    const pct = Math.round((score / signs.length) * 100);
    return (
      <div style={{ textAlign: "center", padding: "50px 20px" }}>
        <div style={{ fontSize: "56px", marginBottom: "12px" }}>{pct >= 80 ? "🏆" : pct >= 50 ? "🎯" : "💪"}</div>
        <div style={{ color: C.green, fontSize: "36px", fontWeight: "900" }}>{score}/{signs.length}</div>
        <div style={{ color: C.text, fontSize: "16px", margin: "10px 0" }}>
          {pct === 100 ? "Perfect score! You're a champion! 🏆" : pct >= 80 ? "Excellent work! Keep going!" : "Good effort! Practice more!"}
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "24px" }}>
          <button onClick={() => { setCur(0); setScore(0); setSel(null); setDone(false); }} style={{ background: `linear-gradient(135deg,${C.green},${C.greenDim})`, border: "none", borderRadius: "12px", padding: "12px 22px", color: "#000", fontWeight: "800", cursor: "pointer" }}>
            Try Again
          </button>
          <button onClick={onBack} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "12px", padding: "12px 22px", color: C.text, cursor: "pointer" }}>
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto", padding: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: C.muted, fontSize: "13px", marginBottom: "20px" }}>
        <span>Question {cur + 1} of {signs.length}</span>
        <span style={{ color: C.green }}>Score: {score}</span>
      </div>

      {/* Progress bar */}
      <div style={{ height: "5px", background: C.border, borderRadius: "3px", marginBottom: "28px" }}>
        <div style={{ width: `${(cur / signs.length) * 100}%`, height: "100%", background: C.green, borderRadius: "3px", transition: "width 0.4s" }} />
      </div>

      {/* Sign to guess */}
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <Hand type={sign.fingers} color={sign.color} size={110} />
        <div style={{ color: C.muted, fontSize: "13px", marginTop: "8px" }}>What sign is this?</div>
      </div>

      {/* Answer buttons */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        {options.map((opt) => {
          const isCorrect = sel !== null && opt === sign.word;
          const isWrong = sel === opt && opt !== sign.word;
          return (
            <button
              key={opt}
              onClick={() => pick(opt)}
              style={{ background: isCorrect ? `${C.green}28` : isWrong ? `${C.red}28` : C.card, border: `2px solid ${isCorrect ? C.green : isWrong ? C.red : C.border}`, borderRadius: "12px", padding: "15px", color: C.text, fontSize: "15px", fontWeight: "700", cursor: "pointer", transition: "all 0.18s" }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// =============================================
// LESSON VIEW PAGE
// =============================================
function LessonView({ lesson, onBack }) {
  const [mode, setMode] = useState("learn");
  const lvlColors = { Beginner: C.green, Intermediate: C.amber, Essential: C.red };

  return (
    <div>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={onBack} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "9px", padding: "7px 13px", color: C.muted, cursor: "pointer", fontSize: "12px" }}>
            ← Back
          </button>
          <div>
            <div style={{ color: C.text, fontWeight: "900", fontSize: "20px" }}>{lesson.emoji} {lesson.title}</div>
            <div style={{ color: C.muted, fontSize: "12px" }}>{lesson.signs.length} signs · {lesson.level}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "7px" }}>
          {["learn", "quiz"].map((m) => (
            <button key={m} onClick={() => setMode(m)} style={{ background: mode === m ? `linear-gradient(135deg,${C.green},${C.greenDim})` : C.surface, border: `1px solid ${mode === m ? C.green : C.border}`, borderRadius: "9px", padding: "7px 16px", color: mode === m ? "#000" : C.muted, cursor: "pointer", fontWeight: mode === m ? "800" : "400", fontSize: "12px" }}>
              {m === "learn" ? "📖 Learn" : "🧠 Quiz"}
            </button>
          ))}
        </div>
      </div>

      {mode === "learn" ? (
        <div style={{ display: "grid", gap: "12px" }}>
          {lesson.signs.map((s, i) => <SignCard key={s.word} sign={s} index={i} />)}
        </div>
      ) : (
        <Quiz lesson={lesson} onBack={() => setMode("learn")} />
      )}
    </div>
  );
}

// =============================================
// CAMERA PRACTICE MODAL
// =============================================
function CameraModal({ onClose }) {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);

  const startCam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setActive(true);
    } catch {
      alert("Camera access denied. Please allow camera in your browser.");
    }
  };

  const stopCam = () => {
    videoRef.current?.srcObject?.getTracks()?.forEach((t) => t.stop());
    setActive(false);
  };

  useEffect(() => () => stopCam(), []);

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, backdropFilter: "blur(10px)", padding: "16px" }}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "18px", width: "100%", maxWidth: "600px", overflow: "hidden" }}>
        
        <div style={{ padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ color: C.text, fontWeight: "800", fontSize: "15px" }}>📷 Practice with Camera</div>
          <button onClick={() => { stopCam(); onClose(); }} style={{ background: "none", border: "none", color: C.muted, fontSize: "20px", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ position: "relative", background: "#000", aspectRatio: "16/9" }}>
          <video ref={videoRef} autoPlay playsInline muted style={{ width: "100%", height: "100%", objectFit: "cover", display: active ? "block" : "none", transform: "scaleX(-1)" }} />
          {!active && (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontSize: "44px" }}>📷</div>
              <div style={{ color: C.muted, fontSize: "13px" }}>Start camera to practice signs live</div>
            </div>
          )}
          {active && (
            <div style={{ position: "absolute", top: "10px", left: "10px", background: `${C.green}30`, border: `1px solid ${C.green}`, borderRadius: "7px", padding: "3px 9px", fontSize: "11px", color: C.green }}>
              ● LIVE
            </div>
          )}
        </div>

        <div style={{ padding: "18px 22px" }}>
          <p style={{ color: C.muted, fontSize: "12px", marginBottom: "14px", lineHeight: "1.6" }}>
            {active
              ? "Camera active! Open a lesson, look at the sign, and practice in front of your camera. Try to match the hand shape! 🤟"
              : "Use your webcam to practice signs in real-time. Open a lesson first, then come back here to practice what you learned."}
          </p>
          <button onClick={active ? stopCam : startCam} style={{ width: "100%", background: active ? `${C.red}22` : `linear-gradient(135deg,${C.green},${C.greenDim})`, border: `1px solid ${active ? C.red : C.green}`, borderRadius: "11px", padding: "12px", color: active ? C.red : "#000", fontWeight: "800", cursor: "pointer", fontSize: "14px" }}>
            {active ? "⏹ Stop Camera" : "▶ Start Camera"}
          </button>
          <p style={{ color: C.muted, fontSize: "11px", marginTop: "12px", textAlign: "center" }}>
            💡 Full hand-tracking (MediaPipe AI) is added in the production build for automatic sign recognition
          </p>
        </div>
      </div>
    </div>
  );
}

// =============================================
// MAIN APP
// =============================================
export default function App() {
  const [lesson, setLesson] = useState(null);
  const [showTutor, setShowTutor] = useState(false);
  const [showCam, setShowCam] = useState(false);
  const [search, setSearch] = useState("");

  const lvlColors = { Beginner: C.green, Intermediate: C.amber, Essential: C.red };

  const filtered = LESSONS.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase()) ||
    l.level.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans','Segoe UI',sans-serif", color: C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        @keyframes glow { 0%,100%{box-shadow:0 0 18px ${C.green}33} 50%{box-shadow:0 0 36px ${C.green}55} }
      `}</style>

      {/* ========== NAVBAR ========== */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: `${C.bg}ee`, backdropFilter: "blur(18px)", borderBottom: `1px solid ${C.border}`, padding: "13px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
          <div style={{ width: "34px", height: "34px", borderRadius: "9px", background: `linear-gradient(135deg,${C.green},${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", animation: "glow 3s infinite" }}>🤟</div>
          <div>
            <div style={{ fontWeight: "900", fontSize: "15px", letterSpacing: "-0.5px" }}>NaijaSign</div>
            <div style={{ color: C.muted, fontSize: "9px", letterSpacing: "1px" }}>NIGERIAN SIGN LANGUAGE AI</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "7px" }}>
          <button onClick={() => setShowCam(true)} style={{ background: `${C.blue}18`, border: `1px solid ${C.blue}33`, borderRadius: "9px", padding: "7px 13px", color: C.blue, fontSize: "12px", cursor: "pointer", fontWeight: "700" }}>
            📷 Practice
          </button>
          <button onClick={() => setShowTutor(true)} style={{ background: `${C.green}18`, border: `1px solid ${C.green}44`, borderRadius: "9px", padding: "7px 13px", color: C.green, fontSize: "12px", cursor: "pointer", fontWeight: "800", animation: "glow 3s infinite" }}>
            🤖 AI Tutor
          </button>
        </div>
      </nav>

      {/* ========== MAIN CONTENT ========== */}
      <main style={{ maxWidth: "880px", margin: "0 auto", padding: "24px 18px" }}>

        {lesson ? (
          <LessonView lesson={lesson} onBack={() => setLesson(null)} />
        ) : (
          <>
            {/* ── HERO SECTION ── */}
            <div style={{ background: `linear-gradient(135deg,${C.green}12,${C.blue}08,${C.card})`, border: `1px solid ${C.green}30`, borderRadius: "18px", padding: "32px", marginBottom: "24px", animation: "fadeUp 0.6s ease both" }}>
              <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "220px" }}>
                  <span style={{ display: "inline-block", background: `${C.green}20`, border: `1px solid ${C.green}40`, borderRadius: "20px", padding: "3px 12px", fontSize: "11px", color: C.green, fontWeight: "700", marginBottom: "12px" }}>
                    🇳🇬 MADE FOR NIGERIA
                  </span>
                  <h1 style={{ fontSize: "clamp(24px,4.5vw,36px)", fontWeight: "900", letterSpacing: "-1px", lineHeight: "1.15", marginBottom: "12px" }}>
                    Learn Nigerian<br />
                    <span style={{ color: C.green }}>Sign Language</span><br />
                    with AI 🤟
                  </h1>
                  <p style={{ color: C.muted, fontSize: "14px", lineHeight: "1.7", maxWidth: "360px" }}>
                    The first AI-powered NSL learning platform. Bridging communication for 3 million+ deaf Nigerians. Free, interactive, and built by a Nigerian for Nigeria.
                  </p>
                  <button onClick={() => setShowTutor(true)} style={{ marginTop: "18px", background: `linear-gradient(135deg,${C.green},${C.greenDim})`, border: "none", borderRadius: "11px", padding: "13px 26px", color: "#000", fontWeight: "900", fontSize: "14px", cursor: "pointer", boxShadow: `0 4px 22px ${C.green}44` }}>
                    Talk to AI Tutor →
                  </button>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
                  {[
                    { s: "all-open", l: "Hello",  color: C.green },
                    { s: "thumb",    l: "Yes!",   color: C.amber },
                    { s: "two",      l: "Peace",  color: C.blue  },
                  ].map((h) => (
                    <div key={h.l} style={{ textAlign: "center" }}>
                      <Hand type={h.s} color={h.color} size={76} />
                      <div style={{ color: h.color, fontSize: "11px", fontWeight: "800", marginTop: "3px" }}>{h.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── STATS ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "10px", marginBottom: "24px" }}>
              {[
                { label: "Signs Learned", value: "12",   icon: "🤟", color: C.green },
                { label: "Day Streak",    value: "3",    icon: "🔥", color: C.amber },
                { label: "Quiz Score",    value: "85%",  icon: "🎯", color: C.blue  },
                { label: "Hours",         value: "2.5",  icon: "⏱️", color: C.red   },
              ].map((s, i) => (
                <div key={s.label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "13px", padding: "15px 16px", animation: `fadeUp 0.5s ease ${i * 0.07}s both` }}>
                  <div style={{ fontSize: "22px", marginBottom: "7px" }}>{s.icon}</div>
                  <div style={{ color: s.color, fontSize: "24px", fontWeight: "900" }}>{s.value}</div>
                  <div style={{ color: C.muted, fontSize: "11px", marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* ── SEARCH ── */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍  Search lessons..."
              style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: "13px", padding: "13px 16px", color: C.text, fontSize: "14px", outline: "none", marginBottom: "18px" }}
            />

            {/* ── LESSON CARDS ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: "12px" }}>
              {filtered.map((ls, i) => (
                <div
                  key={ls.id}
                  onClick={() => setLesson(ls)}
                  style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "15px", padding: "20px", cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.5s ease ${i * 0.07}s both` }}
                  onMouseEnter={(e) => { e.currentTarget.style.border = `1px solid ${lvlColors[ls.level]}55`; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.border = `1px solid ${C.border}`; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontSize: "30px", marginBottom: "9px" }}>{ls.emoji}</div>
                  <div style={{ fontWeight: "900", fontSize: "15px", marginBottom: "6px" }}>{ls.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ background: `${lvlColors[ls.level]}18`, border: `1px solid ${lvlColors[ls.level]}33`, borderRadius: "11px", padding: "2px 9px", fontSize: "10px", color: lvlColors[ls.level], fontWeight: "700" }}>
                      {ls.level}
                    </div>
                    <div style={{ color: C.muted, fontSize: "11px" }}>{ls.signs.length} signs</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── IMPACT BAR ── */}
            <div style={{ marginTop: "28px", background: C.card, border: `1px solid ${C.border}`, borderRadius: "18px", padding: "26px", textAlign: "center" }}>
              <div style={{ color: C.muted, fontSize: "11px", marginBottom: "14px", letterSpacing: "2px", fontWeight: "700" }}>IMPACT</div>
              <div style={{ display: "flex", justifyContent: "center", gap: "36px", flexWrap: "wrap" }}>
                {[
                  { num: "3M+",  label: "Deaf Nigerians" },
                  { num: "500+", label: "NSL Signs"      },
                  { num: "36",   label: "States"         },
                ].map((s) => (
                  <div key={s.label}>
                    <div style={{ color: C.green, fontSize: "26px", fontWeight: "900" }}>{s.num}</div>
                    <div style={{ color: C.muted, fontSize: "11px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      {/* ========== MODALS ========== */}
      {showTutor && <AITutor onClose={() => setShowTutor(false)} />}
      {showCam   && <CameraModal onClose={() => setShowCam(false)} />}
    </div>
  );
}

