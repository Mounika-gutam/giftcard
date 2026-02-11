import React, { useState, useRef } from "react";
import "./index.css";
// `romantic.mp3` is placed in the `public/` folder — reference it by absolute path
const SONG_PATH = "/romantic.mp3";

function App() {
  const [step, setStep] = useState(1);
  const audioRef = useRef(null);

  const openFirstCard = () => {
    setStep(2);
  };

  const openSecondCard = () => {
    setStep(3);
    audioRef.current.play();
  };

  return (
    <div className={`container ${step === 3 ? "celebration" : ""}`}>
      <audio ref={audioRef} src={SONG_PATH} loop />

      {step === 1 && (
        <div className="card" onClick={openFirstCard}>
          💌 Click to Open
        </div>
      )}

      {step === 2 && (
        <div className="card message-card" onClick={openSecondCard}>
          <h2>Happy Valentine's Day ❤️</h2>
          <p>
            You are the most beautiful part of my life.  
            Thank you for being mine forever 💖
          </p>
          <small>(Click again for surprise ✨)</small>
        </div>
      )}

      {step === 3 && (
        <div className="final-message">
          <h1>💖 I Love You Forever 💖</h1>
        </div>
      )}
    </div>
  );
}

export default App;

