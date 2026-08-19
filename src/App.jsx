import { useEffect, useRef, useState } from "react";
import DesktopScene from "./components/DesktopScene";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const musicRef = useRef(null);
  const musicEnabledRef = useRef(false);
  const audioContextRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const getAudioContext = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    if (!audioContextRef.current || audioContextRef.current.state === "closed") {
      audioContextRef.current = new AudioContext();
    }

    return audioContextRef.current;
  };

  const startMusic = async () => {
    musicEnabledRef.current = true;
    if (musicRef.current) {
      try {
        await musicRef.current.context.resume();
        setIsMusicOn(true);
      } catch {
        setIsMusicOn(false);
      }
      return;
    }

    const context = getAudioContext();
    if (!context) return;

    try {
      await context.resume();
    } catch {
      musicEnabledRef.current = false;
      return;
    }

    if (!musicEnabledRef.current || musicRef.current) return;

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.Q.value = 1.1;
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 18;
    compressor.ratio.value = 8;
    compressor.attack.value = 0.01;
    compressor.release.value = 0.25;
    const gain = context.createGain();
    gain.gain.value = 0.0001;
    gain.gain.exponentialRampToValueAtTime(1.15, context.currentTime + 1.2);
    gain.connect(filter).connect(compressor).connect(context.destination);

    const wobble = context.createOscillator();
    const wobbleDepth = context.createGain();
    wobble.frequency.value = 0.18;
    wobbleDepth.gain.value = 3;
    wobble.connect(wobbleDepth);

    const voices = [130.81, 196, 261.63].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const noteGain = context.createGain();
      oscillator.type = index === 0 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 4;
      noteGain.gain.value = index === 0 ? 0.58 : 0.38;
      wobbleDepth.connect(oscillator.detune);
      oscillator.connect(noteGain).connect(gain);
      oscillator.start();
      return oscillator;
    });

    const melodyNotes = [392, 329.63, 293.66, 329.63, 440, 392];
    let melodyIndex = 0;
    const playMelodyNote = () => {
      const oscillator = context.createOscillator();
      const noteGain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = melodyNotes[melodyIndex % melodyNotes.length];
      noteGain.gain.setValueAtTime(0.0001, context.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.34, context.currentTime + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.4);
      oscillator.connect(noteGain).connect(gain);
      oscillator.start();
      oscillator.stop(context.currentTime + 1.5);
      melodyIndex += 1;
    };

    wobble.start();
    playMelodyNote();
    const timer = window.setInterval(playMelodyNote, 1500);
    musicRef.current = { context, gain, filter, voices, wobble, timer };
    setIsMusicOn(true);
  };

  const stopMusic = () => {
    musicEnabledRef.current = false;
    if (!musicRef.current) return;

    window.clearInterval(musicRef.current.timer);
    musicRef.current.voices.forEach((voice) => voice.stop());
    musicRef.current.wobble.stop();
    musicRef.current.gain.gain.exponentialRampToValueAtTime(
      0.0001,
      musicRef.current.context.currentTime + 0.4,
    );
    musicRef.current = null;
    setIsMusicOn(false);
  };

  const toggleMusic = () => {
    if (musicRef.current?.context.state === "suspended") {
      startMusic();
      return;
    }

    if (musicRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  const playTypingSound = async () => {
    const context = getAudioContext();
    if (!context) return;

    try {
      await context.resume();
    } catch {
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = 760 + Math.random() * 180;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, context.currentTime + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.09);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.05);
  };

  useEffect(() => {
  const progressTimer = window.setInterval(() => {
      setLoadProgress((currentProgress) => Math.min(currentProgress + 4, 100));
    }, 55);
    const finishTimer = window.setTimeout(() => setIsLoading(false), 1550);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#050505" }}>
      {showTerminal ? (
        <TerminalView onBack={() => setShowTerminal(false)} onTypingSound={playTypingSound} />
      ) : (
        <>
          <DesktopScene onMonitorClick={() => setShowTerminal(true)} />
          <div
            style={{
              position: "fixed",
              top: "clamp(1rem, 3vw, 2rem)",
              right: "clamp(1rem, 3vw, 2rem)",
              zIndex: 30,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "0.4rem",
              fontFamily: '"Courier New", monospace',
            }}
          >
            <button
              type="button"
              title="Toggle relaxing ambient music"
              aria-label="Toggle relaxing ambient music"
              onClick={toggleMusic}
              style={{
                border: "1px solid #a855f7",
                borderRadius: "6px",
                padding: "0.55rem 0.8rem",
                background: "rgba(7, 16, 24, 0.9)",
                color: "#e9d5ff",
                cursor: "pointer",
                font: "inherit",
                letterSpacing: "0.06em",
              }}
            >
              {isMusicOn ? "MUSIC ON" : "MUSIC OFF"}
            </button>
            <button
              type="button"
              title="Enter the interactive PC terminal"
              aria-label="Enter the interactive PC terminal"
              onClick={() => setShowTerminal(true)}
              style={{
                border: "1px solid #38bdf8",
                borderRadius: "6px",
                padding: "0.7rem 1rem",
                background: "rgba(7, 16, 24, 0.9)",
                color: "#a5f3fc",
                boxShadow: "0 0 18px rgba(34, 211, 238, 0.25)",
                cursor: "pointer",
                font: "inherit",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              ENTER PC
            </button>
            <span
              style={{
                padding: "0.3rem 0.5rem",
                borderRadius: "4px",
                background: "rgba(7, 16, 24, 0.72)",
                color: "#d1d5db",
                fontSize: "0.7rem",
              }}
            >
              Click the monitor to explore
            </span>
          </div>
        </>
      )}
      {isLoading && <LoadingScreen progress={loadProgress} />}
    </div>
  );
}

function LoadingScreen({ progress }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#071018",
        color: "#86efac",
        fontFamily: '"Courier New", monospace',
      }}
    >
      <div style={{ width: "min(460px, 78vw)" }}>
        <div style={{ color: "#7dd3fc", marginBottom: "0.6rem" }}>
          stiffen@linux:~$ boot portfolio
        </div>
        <div style={{ color: "#d8f3dc", marginBottom: "1.5rem" }}>
          INITIALIZING PORTFOLIO
        </div>
        <div
          style={{
            height: "8px",
            overflow: "hidden",
            border: "1px solid #28506b",
            background: "#0b1620",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "linear-gradient(90deg, #22d3ee, #a855f7)",
              transition: "width 55ms linear",
            }}
          />
        </div>
        <div style={{ marginTop: "0.6rem", color: "#67e8f9" }}>
          [{String(progress).padStart(3, "0")}%] loading workspace...
        </div>
      </div>
    </div>
  );
}

function TerminalView({ onBack, onTypingSound }) {
  const inputRef = useRef(null);
  const [command, setCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [history, setHistory] = useState([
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
              onInput={onTypingSound}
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