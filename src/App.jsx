import { useRef, useState } from "react";
import DesktopScene from "./components/DesktopScene";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#050505" }}>
      {showTerminal ? (
        <TerminalView onBack={() => setShowTerminal(false)} />
      ) : (
        <DesktopScene onMonitorClick={() => setShowTerminal(true)} />
      )}
    </div>
  );
}

function TerminalView({ onBack }) {
  const inputRef = useRef(null);
  const [command, setCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [history, setHistory] = useState([
    "stiffen@linux:~$ NAME",
    "STIFFEN",
    "",
    "Type HELP to see available commands.",
  ]);

  const runCommand = () => {
    const typedCommand = command.trim();
    if (!typedCommand) return;

    const normalizedCommand = typedCommand.toUpperCase();
    const responses = {
      NAME: ["Stiffen Khrystoffer Vincent De Castro"],
      ABOUT: [
        "I'm Stiffen Khrystoffer Vincent De Castro, an Information Technology graduate",
        "with a passion for web development and IT support.",
        "I build reliable, user-friendly solutions and enjoy learning new technologies.",
      ],
      SKILLS: [
        "Web Development: Laravel, PHP, React, JavaScript, HTML, CSS",
        "Database: MySQL",
        "IT Support: Hardware and software troubleshooting",
        "Computer setup, network configuration, and technical support",
      ],
      PROJECTS: [
        "Selected work coming soon...",
      ],
      STACK: [
        "Laravel | PHP | React | JavaScript",
        "HTML | CSS | MySQL",
      ],
      SOCIAL: ["GitHub: github.com/722stiffen"],
      LOCATION: ["Philippines"],
      INTERESTS: ["Web development and IT support"],
      CONTACT: ["Contact details coming soon."],
      HELP: [
        "Available commands:",
        "  NAME     Who is this?",
        "  ABOUT    A short introduction",
        "  SKILLS   Technical toolkit",
        "  PROJECTS Selected work",
        "  STACK    Technologies I use",
        "  SOCIAL   GitHub and social links",
        "  LOCATION Where I am based",
        "  INTERESTS What I enjoy",
        "  CONTACT  Start a conversation",
        "  CLEAR    Clear the terminal",
      ],
    };

    if (normalizedCommand === "CLEAR") {
      setHistory([]);
    } else {
      const response = Object.prototype.hasOwnProperty.call(responses, normalizedCommand)
        ? responses[normalizedCommand]
        : [`command not found: ${typedCommand}`, "Type HELP to see available commands."];

      setHistory((currentHistory) => [
        ...currentHistory,
        `stiffen@linux:~$ ${typedCommand}`,
        ...response,
        "",
      ]);
    }

    setCommandHistory((currentHistory) => [...currentHistory, typedCommand]);
    setHistoryIndex(-1);
    setCommand("");
    inputRef.current?.focus();
  };

  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        boxSizing: "border-box",
        padding: "clamp(1rem, 5vw, 4rem)",
        background: "#071018",
        color: "#d8f3dc",
        fontFamily: '"Courier New", monospace',
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "960px",
          height: "100%",
          margin: "0 auto",
          boxSizing: "border-box",
          border: "1px solid #28506b",
          borderRadius: "8px",
          overflow: "hidden",
          background: "#0b1620",
          boxShadow: "0 0 40px rgba(34, 211, 238, 0.12)",
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.75rem 1rem",
            borderBottom: "1px solid #28506b",
            color: "#7dd3fc",
            fontSize: "0.85rem",
          }}
        >
          <span>stiffen@linux: ~</span>
          <button
            type="button"
            onClick={onBack}
            style={{
              border: "1px solid #38bdf8",
              borderRadius: "4px",
              padding: "0.35rem 0.65rem",
              background: "transparent",
              color: "#7dd3fc",
              cursor: "pointer",
              font: "inherit",
            }}
          >
            back
          </button>
        </header>
        <div
          style={{
            height: "calc(100% - 52px)",
            boxSizing: "border-box",
            padding: "1.5rem",
            color: "#86efac",
            fontSize: "clamp(0.8rem, 2vw, 1rem)",
            lineHeight: 1.8,
            overflowY: "auto",
          }}
        >
          {history.map((line, index) => (
            <div key={`${line}-${index}`}>{line || "\u00a0"}</div>
          ))}
          <div style={{ display: "flex", alignItems: "center" }}>
            <span>stiffen@linux:~$&nbsp;</span>
            <input
              ref={inputRef}
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              onKeyDown={(event) => {
                if (event.ctrlKey && ["c", "l"].includes(event.key.toLowerCase())) {
                  event.preventDefault();
                  setHistory([]);
                  setCommand("");
                  setHistoryIndex(-1);
                  return;
                }

                if (event.key === "Escape") {
                  event.preventDefault();
                  setCommand("");
                  setHistoryIndex(-1);
                  return;
                }

                if (event.key === "ArrowUp") {
                  event.preventDefault();
                  if (commandHistory.length > 0) {
                    const nextIndex = historyIndex < 0
                      ? commandHistory.length - 1
                      : Math.max(0, historyIndex - 1);
                    setHistoryIndex(nextIndex);
                    setCommand(commandHistory[nextIndex]);
                  }
                  return;
                }

                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  if (historyIndex >= 0 && historyIndex < commandHistory.length - 1) {
                    const nextIndex = historyIndex + 1;
                    setHistoryIndex(nextIndex);
                    setCommand(commandHistory[nextIndex]);
                  } else {
                    setHistoryIndex(-1);
                    setCommand("");
                  }
                  return;
                }

                if (event.key === "Enter") runCommand();
              }}
              autoFocus
              spellCheck="false"
              aria-label="Terminal command"
              style={{
                flex: 1,
                minWidth: 0,
                border: 0,
                outline: 0,
                background: "transparent",
                color: "#d8f3dc",
                font: "inherit",
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;