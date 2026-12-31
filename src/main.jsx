
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import "./style.css";
// Preload scrapbook photos in the background
const preloadPhotos = () => {
  for (let i = 1; i <= 19; i++) {
    const img = new Image();
    img.src = `/photos/${i}.jpeg`;
  }
};

if (typeof window !== "undefined") {
  window.addEventListener("load", preloadPhotos);
}
const reasons = [
  ["Your kindness", "You have a gentle way of making everyone around you feel truly cared for and safe."],
  ["Your smile", "Just seeing you smile brings a quiet warmth that makes everything feel a little softer."],
  ["Your laughter", "Your laugh is my favorite sound—it effortlessly turns simple moments into the best memories."],
  ["Your honesty", "I deeply appreciate how genuine and real you are in everything you say and do."],
  ["Your big heart", "The endless warmth and care you give so freely says everything about how wonderful you are."],
  ["Your energy", "You bring a comforting, uplifting light into every room you walk into."],
  ["The little things", "It's the quiet, subtle things you do without even realizing it that mean the most."],
  ["Your strength", "I admire how gracefully you carry yourself and keep going, even through tough days."],
  ["Being yourself", "You never try to be anyone else, and that effortless authenticity is so rare and beautiful."],
  ["Your sense of humour", "Thank you for always knowing how to bring a gentle laugh when it's needed most."],
  ["Your thoughtfulness", "The way you remember the smallest details shows just how deeply you care."],
  ["Your courage", "Watching you step forward into new things with such quiet bravery is truly inspiring."],
  ["Your friendship", "Having you in my life makes every ordinary day feel warmer, lighter, and so much better."],
  ["Your dreams", "Seeing the passion and heart you put into the things you hope for is a joy to witness."],
  ["Your uniqueness", "There is truly no one else like you, and I'm so grateful for everything that makes you, you."],
  ["Your positive side", "Even on cloudy days, you have a gentle way of reminding people that there is still good to hold onto."],
  ["The memories", "Every moment spent with you is something I hold onto closely and appreciate more than you know."],
  ["Unmatched", "Nothing compares to the comfort of having someone who understands you without needing a single word."],
  ["Simply you", "Above everything else, I'm just endlessly grateful that you exist exactly as you are."]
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
