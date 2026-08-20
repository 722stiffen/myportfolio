import { useEffect, useRef, useState } from "react";
import DesktopScene from "./components/DesktopScene";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(true);

  const youtubePlayerRef = useRef(null);
  const audioContextRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // ---------------------------------------
  // AUDIO CONTEXT
  // ---------------------------------------

  const getAudioContext = () => {
    const AudioContext =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return null;

    if (
      !audioContextRef.current ||
      audioContextRef.current.state === "closed"
    ) {
      audioContextRef.current = new AudioContext();
    }

    return audioContextRef.current;
  };

  // ---------------------------------------
  // START MUSIC
  // ---------------------------------------

  const startMusic = () => {
    setIsMusicOn(true);

    setTimeout(() => {
      if (youtubePlayerRef.current?.contentWindow) {
        youtubePlayerRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "playVideo",
            args: [],
          }),
          "*"
        );
      }
    }, 100);
  };

  // ---------------------------------------
  // STOP MUSIC
  // ---------------------------------------

  const stopMusic = () => {
    if (youtubePlayerRef.current?.contentWindow) {
      youtubePlayerRef.current.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: "stopVideo",
          args: [],
        }),
        "*"
      );
    }

    setIsMusicOn(false);
  };

  // ---------------------------------------
  // TOGGLE MUSIC
  // ---------------------------------------

  const toggleMusic = () => {
    if (isMusicOn) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  // ---------------------------------------
  // TYPING SOUND
  // ---------------------------------------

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

    oscillator.frequency.value =
      760 + Math.random() * 180;

    gain.gain.setValueAtTime(
      0.0001,
      context.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
      0.22,
      context.currentTime + 0.003
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      context.currentTime + 0.09
    );

    oscillator.connect(gain).connect(context.destination);

    oscillator.start();

    oscillator.stop(
      context.currentTime + 0.05
    );
  };

  // ---------------------------------------
  // LOADING SCREEN
  // ---------------------------------------

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setLoadProgress((currentProgress) =>
        Math.min(currentProgress + 4, 100)
      );
    }, 55);

    const finishTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1550);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  // ---------------------------------------
  // START MUSIC AFTER FIRST USER INTERACTION
  // MOBILE AUTOPLAY FIX
  // ---------------------------------------

  useEffect(() => {
    if (!isMusicOn) return;

    const startAfterInteraction = () => {
      if (youtubePlayerRef.current?.contentWindow) {
        youtubePlayerRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "playVideo",
            args: [],
          }),
          "*"
        );
      }

      document.removeEventListener(
        "click",
        startAfterInteraction
      );

      document.removeEventListener(
        "touchstart",
        startAfterInteraction
      );
    };

    document.addEventListener(
      "click",
      startAfterInteraction,
      { once: true }
    );

    document.addEventListener(
      "touchstart",
      startAfterInteraction,
      { once: true }
    );

    return () => {
      document.removeEventListener(
        "click",
        startAfterInteraction
      );

      document.removeEventListener(
        "touchstart",
        startAfterInteraction
      );
    };
  }, [isMusicOn]);

  return (
    <div
      style={{
        width: "100%",
        height: "100dvh",
        minHeight: "100dvh",
        background: "#050505",
        overflow: "hidden",
      }}
    >
      {/* ---------------------------------------
          YOUTUBE BACKGROUND MUSIC
      --------------------------------------- */}

      {isMusicOn && (
        <iframe
          ref={youtubePlayerRef}
          title="Stiffen background music"
          src="https://www.youtube-nocookie.com/embed/sF80I-TQiW0?autoplay=1&controls=0&enablejsapi=1&playsinline=1"
          allow="autoplay; encrypted-media"
          style={{
            position: "fixed",
            width: "1px",
            height: "1px",
            border: 0,
            opacity: 0,
            pointerEvents: "none",
            left: "-10px",
            top: "-10px",
          }}
        />
      )}

      {/* ---------------------------------------
          TERMINAL / DESKTOP
      --------------------------------------- */}

      {showTerminal ? (
        <TerminalView
          onBack={() => setShowTerminal(false)}
          onTypingSound={playTypingSound}
        />
      ) : (
        <>
          <DesktopScene
            onMonitorClick={() => {
              startMusic();
              setShowTerminal(true);
            }}
          />

          {/* ---------------------------------------
              TOP RIGHT CONTROLS
          --------------------------------------- */}

          <div
            style={{
              position: "fixed",
              top: "clamp(1rem, 3vw, 2rem)",
              right: "clamp(1rem, 3vw, 2rem)",
              zIndex: 30,

              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "0.5rem",

              fontFamily:
                '"Courier New", monospace',
            }}
          >
            {/* MUSIC BUTTON */}

            <button
              type="button"
              title="Toggle relaxing ambient music"
              aria-label="Toggle relaxing ambient music"
              onClick={toggleMusic}
              style={{
                border: "1px solid #a855f7",
                borderRadius: "6px",

                padding:
                  "0.55rem 0.8rem",

                background:
                  "rgba(7, 16, 24, 0.9)",

                color: "#e9d5ff",

                cursor: "pointer",

                font: "inherit",

                letterSpacing: "0.06em",

                boxShadow: isMusicOn
                  ? "0 0 15px rgba(168, 85, 247, 0.25)"
                  : "none",
              }}
            >
              {isMusicOn
                ? "MUSIC ON"
                : "MUSIC OFF"}
            </button>

            {/* ENTER PC */}

            <button
              type="button"
              title="Enter the interactive PC terminal"
              aria-label="Enter the interactive PC terminal"
              onClick={() => {
                startMusic();
                setShowTerminal(true);
              }}
              style={{
                border: "1px solid #38bdf8",
                borderRadius: "6px",

                padding:
                  "0.7rem 1rem",

                background:
                  "rgba(7, 16, 24, 0.9)",

                color: "#a5f3fc",

                boxShadow:
                  "0 0 18px rgba(34, 211, 238, 0.25)",

                cursor: "pointer",

                font: "inherit",

                fontWeight: 700,

                letterSpacing: "0.08em",
              }}
            >
              ENTER PC
            </button>

            {/* DESCRIPTION */}

            <span
              style={{
                padding:
                  "0.3rem 0.5rem",

                borderRadius: "4px",

                background:
                  "rgba(7, 16, 24, 0.72)",

                color: "#d1d5db",

                fontSize: "0.7rem",

                textAlign: "right",
              }}
            >
              Click the monitor to explore
            </span>
          </div>
        </>
      )}

      {/* ---------------------------------------
          LOADING SCREEN
      --------------------------------------- */}

      {isLoading && (
        <LoadingScreen
          progress={loadProgress}
        />
      )}
    </div>
  );
}

// ======================================================
// LOADING SCREEN
// ======================================================

export function LoadingScreen({ progress }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        background: "#071018",

        color: "#86efac",

        fontFamily:
          '"Courier New", monospace',

        padding: "1rem",

        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "min(460px, 78vw)",
        }}
      >
        <div
          style={{
            color: "#7dd3fc",
            marginBottom: "0.6rem",
          }}
        >
          stiffen@linux:~$ boot portfolio
        </div>

        <div
          style={{
            color: "#d8f3dc",
            marginBottom: "1.5rem",
          }}
        >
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

              background:
                "linear-gradient(90deg, #22d3ee, #a855f7)",

              transition:
                "width 55ms linear",
            }}
          />
        </div>

        <div
          style={{
            marginTop: "0.6rem",
            color: "#67e8f9",
          }}
        >
          [{String(progress).padStart(3, "0")}%]
          {" "}
          loading workspace...
        </div>
      </div>
    </div>
  );
}

// ======================================================
// TERMINAL
// ======================================================

function TerminalView({
  onBack,
  onTypingSound,
}) {
  const [command, setCommand] = useState("");

  const [commandHistory, setCommandHistory] =
    useState([]);

  const [historyIndex, setHistoryIndex] =
    useState(-1);

  // IMPORTANT:
  // This was missing in your original code.
  const inputRef = useRef(null);

  const [history, setHistory] =
    useState([
      "Type HELP to see available commands.",
    ]);

  // ---------------------------------------
  // COMMAND EXECUTION
  // ---------------------------------------

  const runCommand = () => {
    const typedCommand = command.trim();

    if (!typedCommand) return;

    const normalizedCommand =
      typedCommand.toUpperCase();

    const responses = {
      NAME: [
        "┌─────────────────────────────────────────────┐",
        "│  $ echo $USER                               │",
        "└─────────────────────────────────────────────┘",
        "",
        "  Stiffen Khrystoffer Vincent De Castro",
        "",
        "  ● uid=1000  role=developer  shell=/bin/bash",
      ],

      ABOUT: [
        "┌─────────────────────────────────────────────┐",
        "│  $ whoami                                   │",
        "└─────────────────────────────────────────────┘",
        "",
        "  Information Technology graduate",
        "",
        "  > Passionate about web development and IT support.",
        "  > I build reliable, user-friendly solutions.",
        "  > Always learning new technologies.",
      ],

      SKILLS: [
        "Web Development: Laravel, PHP, React, JavaScript, HTML, CSS",
        "Database: MySQL",
        "IT Support: Hardware and software troubleshooting",
        "Computer setup, network configuration, and technical support",
      ],

      EXPERIENCE: [
        "IT SUPPORT INTERN",
        "Christ the Saviour Medical Center, Inc.",
        "Feb 2026 - May 2026",
      ],

      STACK: [
        "┌─────────────────────────────────────────────┐",
        "│  $ cat tech_stack.cfg                       │",
        "└─────────────────────────────────────────────┘",
        "",
        "  [ languages   ]  PHP · JavaScript · HTML · CSS",
        "  [ frameworks  ]  Laravel · React",
        "  [ database    ]  MySQL",
        "",
        "  ● all systems operational",
      ],

      SERVICES: [
        "WEB DEVELOPMENT",
        "• Responsive websites",
        "• Frontend development",
        "• Backend web development",
        "• Laravel / PHP development",
        "• MySQL database integration",
        "• React web applications",
        "• Website maintenance and improvements",
      ],

      SOCIAL: [
        "GitHub    → github.com/722stiffen",
        "LinkedIn  → linkedin.com/in/stiffen-khrystoffer-vincent-de-castro-4b2a42303/",
      ],

      RESUME: [
        "Opening resume.pdf...",
        "✓ Resume ready and downloadable",
      ],

      LOCATION: [
        "  ⌖ country   : Philippines",
        "  ◷ timezone  : GMT+8 (Asia/Manila)",
        "  ● remote    : available worldwide",
      ],

      INTERESTS: [
        "  ▸ web development",
        "  ▸ IT support & troubleshooting",
        "  ▸ learning new technologies",
      ],

      CONTACT: [
        "  ● status    : available for work",
        "  ✉ email     : decastrostiffen@gmail.com",
        "  ⚡ response  : usually within 24h",
        "",
        "  Connection established. Let's build something.",
      ],

      HELP: [
        "Available commands:",
        "",
        "  NAME      Who is this?",
        "  ABOUT     A short introduction",
        "  SKILLS    Technical toolkit",
        "  EXPERIENCE  Work experience",
        "  STACK     Technologies I use",
        "  SERVICES  What I can build for you",
        "  SOCIAL    GitHub and social links",
        "  LOCATION  Where I am based",
        "  INTERESTS What I enjoy",
        "  CONTACT   Start a conversation",
        "  RESUME    Download my resume",
        "  CLEAR     Clear the terminal",
      ],
    };

    // ---------------------------------------
    // CLEAR
    // ---------------------------------------

    if (normalizedCommand === "CLEAR") {
      setHistory([]);
    } else {
      const response =
        Object.prototype.hasOwnProperty.call(
          responses,
          normalizedCommand
        )
          ? responses[normalizedCommand]
          : [
              `command not found: ${typedCommand}`,
              "Type HELP to see available commands.",
            ];

      // Trigger the actual PDF download when RESUME runs.
      if (normalizedCommand === "RESUME") {
        const link = document.createElement("a");
        link.href = "/resume.pdf";
        link.download = "Stiffen-De-Castro-Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      setHistory(
        (currentHistory) => [
          ...currentHistory,

          `stiffen@linux:~$ ${typedCommand}`,

          ...response,

          "",
        ]
      );
    }

    setCommandHistory(
      (currentHistory) => [
        ...currentHistory,
        typedCommand,
      ]
    );

    setHistoryIndex(-1);

    setCommand("");

    // Focus input after command
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  // ---------------------------------------
  // TERMINAL
  // ---------------------------------------

  return (
    <main
      style={{
        width: "100%",
        height: "100dvh",
        minHeight: "100dvh",

        boxSizing: "border-box",

        padding:
          "clamp(0.5rem, 3vw, 4rem)",

        background: "#071018",

        color: "#d8f3dc",

        fontFamily:
          '"Courier New", monospace',

        overflow: "hidden",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "960px",

          height: "100%",
          minHeight: 0,

          margin: "0 auto",

          boxSizing: "border-box",

          border: "1px solid #28506b",

          borderRadius: "8px",

          overflow: "hidden",

          background: "#0b1620",

          boxShadow:
            "0 0 40px rgba(34, 211, 238, 0.12)",

          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* ---------------------------------------
            TERMINAL HEADER
        --------------------------------------- */}

        <header
          style={{
            flexShrink: 0,

            display: "flex",

            alignItems: "center",

            justifyContent:
              "space-between",

            padding:
              "0.75rem 1rem",

            borderBottom:
              "1px solid #28506b",

            color: "#7dd3fc",

            fontSize: "0.85rem",
          }}
        >
          <span>
            stiffen@linux: ~
          </span>

          <button
            type="button"
            onClick={onBack}
            style={{
              border:
                "1px solid #38bdf8",

              borderRadius: "4px",

              padding:
                "0.35rem 0.65rem",

              background:
                "transparent",

              color: "#7dd3fc",

              cursor: "pointer",

              font: "inherit",
            }}
          >
            back
          </button>
        </header>

        {/* ---------------------------------------
            TERMINAL BODY
        --------------------------------------- */}

        <div
          style={{
            flex: 1,

            minHeight: 0,

            boxSizing: "border-box",

            padding:
              "clamp(0.75rem, 3vw, 1.5rem)",

            color: "#86efac",

            fontSize:
              "clamp(0.75rem, 2vw, 1rem)",

            lineHeight: 1.8,

            overflowY: "auto",

            overflowX: "hidden",

            WebkitOverflowScrolling:
              "touch",
          }}
        >
          {/* HISTORY */}

          {history.map(
            (line, index) => (
              <div
                key={`${line}-${index}`}
                style={{
                  whiteSpace:
                    "pre-wrap",

                  wordBreak:
                    "break-word",
                }}
              >
                {line ||
                  "\u00a0"}
              </div>
            )
          )}

          {/* INPUT */}

          <div
            style={{
              display: "flex",

              alignItems:
                "flex-start",

              width: "100%",

              minWidth: 0,
            }}
          >
            <span
              style={{
                flexShrink: 0,
                whiteSpace: "nowrap",
              }}
            >
              stiffen@linux:~$&nbsp;
            </span>

            <input
              ref={inputRef}
              value={command}
              onChange={(event) =>
                setCommand(
                  event.target.value
                )
              }
              onInput={onTypingSound}
              onKeyDown={(event) => {
                // ---------------------------------------
                // CTRL+C / CTRL+L
                // ---------------------------------------

                if (
                  event.ctrlKey &&
                  ["c", "l"].includes(
                    event.key.toLowerCase()
                  )
                ) {
                  event.preventDefault();

                  setHistory([]);

                  setCommand("");

                  setHistoryIndex(-1);

                  return;
                }

                // ---------------------------------------
                // ESC
                // ---------------------------------------

                if (
                  event.key ===
                  "Escape"
                ) {
                  event.preventDefault();

                  setCommand("");

                  setHistoryIndex(-1);

                  return;
                }

                // ---------------------------------------
                // ARROW UP
                // ---------------------------------------

                if (
                  event.key ===
                  "ArrowUp"
                ) {
                  event.preventDefault();

                  if (
                    commandHistory.length >
                    0
                  ) {
                    const nextIndex =
                      historyIndex < 0
                        ? commandHistory.length -
                          1
                        : Math.max(
                            0,
                            historyIndex -
                              1
                          );

                    setHistoryIndex(
                      nextIndex
                    );

                    setCommand(
                      commandHistory[
                        nextIndex
                      ]
                    );
                  }

                  return;
                }

                // ---------------------------------------
                // ARROW DOWN
                // ---------------------------------------

                if (
                  event.key ===
                  "ArrowDown"
                ) {
                  event.preventDefault();

                  if (
                    historyIndex >=
                      0 &&
                    historyIndex <
                      commandHistory.length -
                        1
                  ) {
                    const nextIndex =
                      historyIndex + 1;

                    setHistoryIndex(
                      nextIndex
                    );

                    setCommand(
                      commandHistory[
                        nextIndex
                      ]
                    );
                  } else {
                    setHistoryIndex(-1);

                    setCommand("");
                  }

                  return;
                }

                // ---------------------------------------
                // ENTER
                // ---------------------------------------

                if (
                  event.key ===
                  "Enter"
                ) {
                  event.preventDefault();

                  runCommand();
                }
              }}
              autoFocus
              spellCheck="false"
              autoCapitalize="none"
              autoCorrect="off"
              aria-label="Terminal command"
              style={{
                flex: 1,

                minWidth: 0,

                width: "100%",

                border: 0,

                outline: 0,

                background:
                  "transparent",

                color: "#d8f3dc",

                font: "inherit",

                padding: 0,

                margin: 0,
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;