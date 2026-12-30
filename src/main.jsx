
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import "./style.css";

const reasons = [
  ["Your kindness", "You have a way of making people feel seen, valued and cared for."],
  ["Your smile", "Your smile can make an ordinary moment feel a little brighter."],
  ["Your laughter", "Your laughter is the kind of sound that makes happy memories."],
  ["Your honesty", "You bring sincerity into the little things, and that matters."],
  ["Your big heart", "The care you show others says so much about the person you are."],
  ["Your energy", "You bring your own special spark wherever you go."],
  ["The little things", "Even the smallest things about you can make someone's day."],
  ["Your strength", "You keep going, even when things aren't always easy."],
  ["Being yourself", "You don't need to be anyone else to be wonderful."],
  ["Your sense of humour", "You know how to make a moment lighter and more fun."],
  ["Your thoughtfulness", "You remember that small gestures can mean a lot."],
  ["Your courage", "There is something admirable about the way you face new things."],
  ["Your friendship", "Having you around makes life feel a little less ordinary."],
  ["Your dreams", "The things you hope for and work towards are worth celebrating."],
  ["Your uniqueness", "There is nobody else quite like you, and that's a lovely thing."],
  ["Your positive side", "You remind people that there is still good to find in a day."],
  ["The memories", "The moments shared with you deserve a special place in the scrapbook."],
  ["Unmatched", "The best thing about today is celebrating the one person who gets me without me even having to say a word."],
  ["Simply you ", "The biggest reason is the simplest: you re you, and that s special." ]
];

function App() {
  const [selected, setSelected] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [opened, setOpened] = useState([]);
  const [musicOn, setMusicOn] = useState(false);

  const audioRef = useRef(null);
  const hasStarted = useRef(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        if (!hasStarted.current) {
          audio.currentTime = 15;
          hasStarted.current = true;
        }
        await audio.play();
        setMusicOn(true);
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  const openLetter = (index) => {
    setSelected(index);
    setFlipped(false);

    if (!opened.includes(index)) {
      setOpened(previous => [...previous, index]);
    }
  };

  const closeLetter = () => {
    setSelected(null);
    setFlipped(false);
  };

  return (
    <main className="app">
      <audio ref={audioRef} loop>
        <source src="/music/music.mp3" type="audio/mpeg" />
      </audio>

      <button className="music-button" onClick={toggleMusic}>
        {musicOn ? "🔇 Music Off" : "🎵 Play Music"}
      </button>

      <div className="floating-hearts" aria-hidden="true">
        {["♡", "♥", "♡", "♥", "♡", "♥","♡", "♥", "♡", "♥", "♡", "♥"].map((heart, i) => (
          <span key={i}>{heart}</span>
        ))}
      </div>

      <header className="hero">
        <div className="heart">💗</div>
        <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
        <h1>18 Reasons Why You're Special to Me ❤️</h1>
        <h2>Hey Komal!</h2>
        <p>There are so many reasons to appreciate you. Here are 18 little reminders.</p>
      </header>

      <section className="progress-section">
        <p>{opened.length} / 19 opened</p>
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            animate={{ width: `${(opened.length / 19) * 100}%` }}
          />
        </div>
      </section>

      <section className="scrapbook">
        {reasons.map(([title], index) => (
          <motion.button
            key={index}
            className={`envelope ${opened.includes(index) ? "opened" : ""}`}
            onClick={() => openLetter(index)}
            whileHover={{ y: -7, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <span className="number">{String(index + 1).padStart(2, "0")}</span>
            <span className="seal">♥</span>
            <span className="label">
              {opened.includes(index) ? "Opened with love" : "Open your note"}
            </span>
          </motion.button>
        ))}
      </section>

      {opened.length === 19 && (
        <motion.section
          className="final-note"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>You've opened all 18 letters! 💗</h2>
          <p>And still, there are a million more reasons to appreciate you.</p>
        </motion.section>
      )}

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLetter}
          >
            <div className="letter-modal" onClick={e => e.stopPropagation()}>
              <button
                className="close-letter"
                onClick={closeLetter}
                aria-label="Close letter"
              >
                ×
              </button>

              <motion.div
                className="flip-card"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {/* FRONT: PHOTO */}
                <div className="flip-face photo-face">
                  <p className="photo-caption">
                   Wishing from 💗
                  </p>

                  <div className="photo-frame">
                    <img
                      src={`/photos/${selected + 1}.jpeg`}
                      alt={`Memory ${selected + 1}`}
                    />
                  </div>

                  <h2>{reasons[selected][0]}</h2>

                  <button
                    className="flip-action"
                    onClick={() => setFlipped(true)}
                  >
                    Turn Over ❤️
                  </button>
                </div>

                {/* BACK: MESSAGE */}
                <div className="flip-face message-face">
                  <span className="letter-heart">💌</span>

                  <p className="reason-number">
                    Reason {selected + 1} of 19
                  </p>

                  <h2>{reasons[selected][0]}</h2>

                  <p className="message-text">
                    {reasons[selected][1]}
                  </p>

                  <div className="letter-decoration">
                    With love ♡
                  </div>

                  <button
                    className="flip-action"
                    onClick={() => setFlipped(false)}
                  >
                    ❤️ See Photo Again
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer>Made with love, just for you 💗</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
