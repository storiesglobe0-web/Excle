import { useState } from "react";

const lessons = [
  {
    id: 1,
    emoji: "🖥️",
    title: "Excel Ka Interface",
    subtitle: "Pehle samjho — Excel dikhta kaisa hai",
    color: "#1a6b3c",
    content: [
      {
        type: "explain",
        text: "Excel ek grid hota hai — bilkul ek notebook ki tarah, lekin digital. Is grid mein rows aur columns hote hain.",
      },
      {
        type: "visual",
        component: "grid-intro",
      },
      {
        type: "points",
        items: [
          "📌 **Column** — upar se neeche jaane wali line. Inhe A, B, C... se naam milta hai.",
          "📌 **Row** — left se right jaane wali line. Inhe 1, 2, 3... se naam milta hai.",
          "📌 **Cell** — jahan column aur row milte hain woh box. Jaise A1, B3, C5.",
          "📌 **Formula Bar** — jahan aap formula ya text type karte ho.",
          "📌 **Sheet Tab** — neeche Sheet1, Sheet2 dikhta hai — alag pages hain.",
        ],
      },
    ],
    quiz: {
      question: "Agar Column B aur Row 4 mile, toh cell ka naam kya hoga?",
      options: ["A4", "B4", "4B", "BA"],
      answer: 1,
      explanation: "Column pehle aata hai (B), phir Row (4) — isliye B4 sahi hai!",
    },
  },
  {
    id: 2,
    emoji: "✍️",
    title: "Data Entry",
    subtitle: "Cell mein data kaise daalen",
    color: "#1a4a8a",
    content: [
      {
        type: "explain",
        text: "Excel mein 3 tarah ka data hota hai — Text, Number, aur Date. Har ek alag tarah dikhta hai.",
      },
      {
        type: "table",
        headers: ["Data Type", "Example", "Automatically Align"],
        rows: [
          ["Text (Naam)", "Rahul, Delhi", "Left ←"],
          ["Number (Sankhya)", "100, 3.14", "Right →"],
          ["Date (Tarikh)", "15-Aug-2024", "Right →"],
        ],
      },
      {
        type: "steps",
        title: "Data kaise daalen:",
        items: [
          "Kisi cell par click karo (jaise A1)",
          "Keyboard se type karo",
          "Enter dabao — cursor neeche jayega",
          "Tab dabao — cursor daayein jayega",
        ],
      },
      {
        type: "tip",
        text: "💡 Galti ho gayi? Koi baat nahi! Cell pe dubara click karo aur naya type karo. Ya Ctrl+Z se undo karo.",
      },
    ],
    quiz: {
      question: "Excel mein number type karne ke baad woh cell mein kidhar align hota hai?",
      options: ["Left", "Center", "Right", "Kuch nahi hota"],
      answer: 2,
      explanation: "Numbers automatically right-aligned hote hain Excel mein. Text left-aligned hoti hai.",
    },
  },
  {
    id: 3,
    emoji: "➕",
    title: "Basic Formulas",
    subtitle: "Calculation karo Excel se",
    color: "#7a1a8a",
    content: [
      {
        type: "explain",
        text: "Excel ka sabse bada kaam hai — calculation karna. Formula hamesha = (equal sign) se shuru hota hai.",
      },
      {
        type: "formula-cards",
        items: [
          { symbol: "=A1+B1", name: "Jod (Addition)", example: "=10+5 → 15" },
          { symbol: "=A1-B1", name: "Ghatao (Subtraction)", example: "=10-3 → 7" },
          { symbol: "=A1*B1", name: "Gunaa (Multiply)", example: "=4*5 → 20" },
          { symbol: "=A1/B1", name: "Bhag (Divide)", example: "=20/4 → 5" },
        ],
      },
      {
        type: "steps",
        title: "Formula kaise likhen:",
        items: [
          "Jis cell mein answer chahiye, wahan click karo",
          "= (equal sign) type karo",
          "Cell ka naam type karo jaise A1+B1",
          "Enter dabao — answer aa jayega!",
        ],
      },
      {
        type: "tip",
        text: "💡 Direct number likhne se better hai cell ka naam likhna. Jaise =A1+B1. Kyunki baad mein number change karo toh answer automatic update hoga!",
      },
    ],
    quiz: {
      question: "A1 mein 25 hai aur B1 mein 15 hai. =A1-B1 ka answer kya hoga?",
      options: ["40", "10", "375", "25"],
      answer: 1,
      explanation: "25 - 15 = 10. Subtraction formula =A1-B1 dono cells ka difference deta hai.",
    },
  },
  {
    id: 4,
    emoji: "🔢",
    title: "SUM, AVERAGE, COUNT",
    subtitle: "Ek saath bahut saare numbers ka kaam",
    color: "#8a4a1a",
    content: [
      {
        type: "explain",
        text: "Agar 100 students ke marks jodne hon, toh ek ek cell likhna mushkil hai. Isliye Excel mein special functions hote hain!",
      },
      {
        type: "function-showcase",
        items: [
          {
            func: "=SUM(A1:A10)",
            desc: "A1 se A10 tak ke sabhi numbers jodo",
            icon: "Σ",
          },
          {
            func: "=AVERAGE(A1:A10)",
            desc: "A1 se A10 ka average (mean) nikalo",
            icon: "x̄",
          },
          {
            func: "=COUNT(A1:A10)",
            desc: "Kitne numbers hain — gin lo",
            icon: "#",
          },
          {
            func: "=MAX(A1:A10)",
            desc: "Sabse bada number dhundho",
            icon: "↑",
          },
          {
            func: "=MIN(A1:A10)",
            desc: "Sabse chhota number dhundho",
            icon: "↓",
          },
        ],
      },
      {
        type: "tip",
        text: "💡 A1:A10 ka matlab hai A1 se lekar A10 tak — yeh ek range hai. Colon (:) ka matlab 'se lekar' hota hai.",
      },
    ],
    quiz: {
      question: "=SUM(B1:B5) mein kitni cells ka total add hoga?",
      options: ["1 cell", "3 cells", "5 cells", "10 cells"],
      answer: 2,
      explanation: "B1, B2, B3, B4, B5 — yani 5 cells ka total! B1:B5 matlab B1 se B5 tak.",
    },
  },
  {
    id: 5,
    emoji: "🎨",
    title: "Formatting",
    subtitle: "Excel ko sundar aur clear banao",
    color: "#1a6b6b",
    content: [
      {
        type: "explain",
        text: "Sirf data daalna kaafi nahi — usse sundar aur samajhne mein aasaan banana bhi zaroori hai!",
      },
      {
        type: "shortcut-grid",
        items: [
          { keys: "Ctrl + B", action: "Bold karo", icon: "B" },
          { keys: "Ctrl + I", action: "Italic karo", icon: "I" },
          { keys: "Ctrl + U", action: "Underline karo", icon: "U" },
          { keys: "Ctrl + C", action: "Copy karo", icon: "⎘" },
          { keys: "Ctrl + V", action: "Paste karo", icon: "📋" },
          { keys: "Ctrl + Z", action: "Undo karo", icon: "↩" },
          { keys: "Ctrl + S", action: "Save karo", icon: "💾" },
          { keys: "Ctrl + A", action: "Sab select karo", icon: "☐" },
        ],
      },
      {
        type: "tip",
        text: "💡 Pehle text/cells select karo, phir shortcut dabao. Ctrl+S toh roz roz use karo — file kabhi bhi band ho sakti hai!",
      },
    ],
    quiz: {
      question: "Excel mein kisi text ko Bold karne ka shortcut kya hai?",
      options: ["Ctrl+U", "Ctrl+B", "Ctrl+I", "Ctrl+S"],
      answer: 1,
      explanation: "Ctrl+B se Bold hota hai! B for Bold. Ctrl+I for Italic, Ctrl+U for Underline.",
    },
  },
];

const GridIntro = () => {
  const [activeCell, setActiveCell] = useState(null);
  const cols = ["", "A", "B", "C", "D"];
  const rows = [1, 2, 3, 4];
  return (
    <div style={{ overflowX: "auto", margin: "12px 0" }}>
      <div style={{ display: "inline-block", border: "2px solid #555", borderRadius: 6, overflow: "hidden" }}>
        {[0, ...rows].map((row) => (
          <div key={row} style={{ display: "flex" }}>
            {cols.map((col, ci) => {
              const cellId = col && row ? `${col}${row}` : null;
              const isHeader = !col || !row;
              const isActive = activeCell === cellId;
              return (
                <div
                  key={ci}
                  onClick={() => cellId && setActiveCell(cellId)}
                  style={{
                    width: ci === 0 ? 36 : 60,
                    height: row === 0 ? 28 : 36,
                    background: isActive ? "#ffd700" : isHeader ? "#2a2a3a" : "#1a1a2e",
                    color: isActive ? "#000" : isHeader ? "#aaa" : "#eee",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: isHeader ? 600 : 400,
                    border: "1px solid #333",
                    cursor: cellId ? "pointer" : "default",
                    transition: "background 0.15s",
                    fontFamily: "monospace",
                  }}
                >
                  {isHeader ? (col || row) : (isActive ? cellId : "")}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {activeCell && (
        <div style={{ marginTop: 8, color: "#ffd700", fontSize: 13 }}>
          ✅ Cell <strong>{activeCell}</strong> select ki! Column {activeCell[0]}, Row {activeCell.slice(1)}
        </div>
      )}
      {!activeCell && <div style={{ marginTop: 8, color: "#aaa", fontSize: 12 }}>👆 Kisi cell par click karo naam jaanne ke liye</div>}
    </div>
  );
};

const FormulaCards = ({ items }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "12px 0" }}>
    {items.map((item, i) => (
      <div key={i} style={{ background: "#1a1a2e", border: "1px solid #333", borderRadius: 8, padding: "12px" }}>
        <div style={{ fontFamily: "monospace", fontSize: 14, color: "#7dd3fc", marginBottom: 4 }}>{item.symbol}</div>
        <div style={{ fontSize: 13, color: "#e5e7eb", marginBottom: 4 }}>{item.name}</div>
        <div style={{ fontSize: 12, color: "#9ca3af" }}>{item.example}</div>
      </div>
    ))}
  </div>
);

const FunctionShowcase = ({ items }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "12px 0" }}>
    {items.map((item, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 8, padding: "10px 14px" }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{item.icon}</div>
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 13, color: "#7dd3fc" }}>{item.func}</div>
          <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{item.desc}</div>
        </div>
      </div>
    ))}
  </div>
);

const ShortcutGrid = ({ items }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, margin: "12px 0" }}>
    {items.map((item, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 7, padding: "8px 12px" }}>
        <span style={{ width: 28, height: 28, background: "#374151", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
        <div>
          <div style={{ fontSize: 11, fontFamily: "monospace", color: "#fbbf24", fontWeight: 700 }}>{item.keys}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>{item.action}</div>
        </div>
      </div>
    ))}
  </div>
);

const renderContent = (block, i) => {
  if (block.type === "explain") return (
    <p key={i} style={{ color: "#d1d5db", fontSize: 14, lineHeight: 1.7, margin: "8px 0 12px" }}>{block.text}</p>
  );
  if (block.type === "visual" && block.component === "grid-intro") return <GridIntro key={i} />;
  if (block.type === "formula-cards") return <FormulaCards key={i} items={block.items} />;
  if (block.type === "function-showcase") return <FunctionShowcase key={i} items={block.items} />;
  if (block.type === "shortcut-grid") return <ShortcutGrid key={i} items={block.items} />;
  if (block.type === "points") return (
    <ul key={i} style={{ margin: "8px 0", paddingLeft: 0, listStyle: "none" }}>
      {block.items.map((pt, j) => (
        <li key={j} style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.7, marginBottom: 6, display: "flex", gap: 8 }}>
          <span style={{ flexShrink: 0 }}>{pt.split(" ")[0]}</span>
          <span dangerouslySetInnerHTML={{ __html: pt.slice(pt.indexOf(" ") + 1).replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e5e7eb">$1</strong>') }} />
        </li>
      ))}
    </ul>
  );
  if (block.type === "steps") return (
    <div key={i} style={{ margin: "10px 0" }}>
      <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>{block.title}</div>
      {block.items.map((step, j) => (
        <div key={j} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0, marginTop: 1 }}>{j + 1}</span>
          <span style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.6 }}>{step}</span>
        </div>
      ))}
    </div>
  );
  if (block.type === "tip") return (
    <div key={i} style={{ background: "#1c2a1c", border: "1px solid #2d4a2d", borderRadius: 8, padding: "10px 14px", margin: "10px 0" }}>
      <p style={{ color: "#86efac", fontSize: 13, margin: 0, lineHeight: 1.6 }}>{block.text}</p>
    </div>
  );
  if (block.type === "table") return (
    <div key={i} style={{ overflowX: "auto", margin: "12px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>{block.headers.map((h, j) => <th key={j} style={{ background: "#2a2a4a", color: "#a5b4fc", padding: "8px 12px", textAlign: "left", border: "1px solid #333" }}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k} style={{ padding: "8px 12px", border: "1px solid #2a2a3a", color: "#d1d5db", background: j % 2 === 0 ? "#111827" : "#0f172a" }}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
  return null;
};

export default function ExcelCourse() {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [tab, setTab] = useState("learn");
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState([]);

  const lesson = lessons[currentLesson];

  const handleSubmitQuiz = () => {
    if (selectedOption === null) return;
    setSubmitted(true);
    if (selectedOption === lesson.quiz.answer && !completed.includes(currentLesson)) {
      setCompleted([...completed, currentLesson]);
    }
  };

  const goNext = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setTab("learn");
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  const goPrev = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
      setTab("learn");
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a14", color: "#f3f4f6", fontFamily: "'Segoe UI', sans-serif", padding: "0 0 40px" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #0d1b2a 100%)", padding: "20px 20px 16px", borderBottom: "1px solid #1e3a5f" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 22 }}>📊</span>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#7dd3fc", letterSpacing: -0.5 }}>Excel Sikho — Bilkul Scratch Se</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>Step-by-step, Hindi mein</div>
            </div>
          </div>
          {/* Progress */}
          <div style={{ display: "flex", gap: 6 }}>
            {lessons.map((l, i) => (
              <div
                key={i}
                onClick={() => { setCurrentLesson(i); setTab("learn"); setSelectedOption(null); setSubmitted(false); }}
                style={{
                  flex: 1, height: 6, borderRadius: 3, cursor: "pointer",
                  background: completed.includes(i) ? "#22c55e" : i === currentLesson ? "#7dd3fc" : "#1e3a5f",
                  transition: "background 0.3s"
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 6 }}>
            {completed.length}/{lessons.length} lessons complete ✅
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 16px" }}>
        {/* Lesson Nav */}
        <div style={{ display: "flex", gap: 8, marginTop: 16, overflowX: "auto", paddingBottom: 4 }}>
          {lessons.map((l, i) => (
            <button
              key={i}
              onClick={() => { setCurrentLesson(i); setTab("learn"); setSelectedOption(null); setSubmitted(false); }}
              style={{
                flexShrink: 0, padding: "6px 12px", borderRadius: 20, border: "1px solid",
                borderColor: i === currentLesson ? lesson.color : "#2a2a4a",
                background: i === currentLesson ? lesson.color + "22" : "transparent",
                color: i === currentLesson ? "#f3f4f6" : "#6b7280",
                fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                transition: "all 0.2s"
              }}
            >
              {completed.includes(i) ? "✅" : l.emoji} {l.title}
            </button>
          ))}
        </div>

        {/* Lesson Card */}
        <div style={{ marginTop: 16, background: "#111827", border: `1px solid ${lesson.color}44`, borderRadius: 14, overflow: "hidden" }}>
          {/* Lesson Header */}
          <div style={{ background: `linear-gradient(135deg, ${lesson.color}88, ${lesson.color}44)`, padding: "18px 20px" }}>
            <div style={{ fontSize: 32, marginBottom: 6 }}>{lesson.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f9fafb" }}>Lesson {lesson.id}: {lesson.title}</div>
            <div style={{ fontSize: 13, color: "#d1d5db", marginTop: 3 }}>{lesson.subtitle}</div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid #1f2937" }}>
            {["learn", "quiz"].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1, padding: "10px", border: "none", cursor: "pointer",
                  background: tab === t ? "#1f2937" : "transparent",
                  color: tab === t ? "#f3f4f6" : "#6b7280",
                  fontWeight: tab === t ? 600 : 400, fontSize: 13,
                  borderBottom: tab === t ? `2px solid ${lesson.color}` : "2px solid transparent",
                  transition: "all 0.2s"
                }}
              >
                {t === "learn" ? "📖 Lesson Padho" : "🧠 Quiz Do"}
              </button>
            ))}
          </div>

          <div style={{ padding: "16px 20px" }}>
            {tab === "learn" ? (
              <div>
                {lesson.content.map((block, i) => renderContent(block, i))}
                <button
                  onClick={() => setTab("quiz")}
                  style={{
                    width: "100%", marginTop: 16, padding: "12px", borderRadius: 8,
                    background: lesson.color, border: "none", color: "#fff", fontSize: 14,
                    fontWeight: 600, cursor: "pointer"
                  }}
                >
                  Quiz Do → 🧠
                </button>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#f3f4f6", marginBottom: 16 }}>
                  ❓ {lesson.quiz.question}
                </div>
                <div style={{ display: "fl
