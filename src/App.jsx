import { useState } from "react";
import { CALC_MODE, evaluateCommand } from "./calculator";

export default function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "info", text: `CLI Calculator v1.0 [Mode: ${CALC_MODE}] — type "help" for commands` },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    if (cmd.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = evaluateCommand(cmd);
    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: `> ${cmd}` },
      { type: "res", text: output },
    ]);
    setInput("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0d1117",
      color: "#c9d1d9",
      fontFamily: "monospace",
      padding: "2rem",
    }}>
      <div style={{
        maxWidth: "700px",
        margin: "0 auto",
        backgroundColor: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "8px",
        padding: "1.5rem",
      }}>
        <div style={{ marginBottom: "1rem", color: "#58a6ff", fontWeight: "bold" }}>
          cli-calculator ({CALC_MODE})
        </div>

        <div style={{ minHeight: "260px", marginBottom: "1rem", lineHeight: "1.6" }}>
          {history.map((item, idx) => (
            <div
              key={idx}
              style={{
                color:
                  item.type === "cmd" ? "#79c0ff" :
                  item.type === "res" ? "#7ee787" : "#8b949e",
              }}
            >
              {item.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
          <span style={{ color: "#7ee787" }}>$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter expression (e.g. 22 / 7)..."
            autoFocus
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#f0f6fc",
              fontFamily: "monospace",
              fontSize: "1rem",
            }}
          />
        </form>
      </div>
    </div>
  );
}
