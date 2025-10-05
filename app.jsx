import React, { useState, useEffect } from "react";

const sounds = {
  0: new Audio("https://cdn.freecodecamp.org/curriculum/take-home-projects/memory-light-game/sound-1.mp3"),
  1: new Audio("https://cdn.freecodecamp.org/curriculum/take-home-projects/memory-light-game/sound-2.mp3"),
  2: new Audio("https://cdn.freecodecamp.org/curriculum/take-home-projects/memory-light-game/sound-3.mp3"),
  3: new Audio("https://cdn.freecodecamp.org/curriculum/take-home-projects/memory-light-game/sound-4.mp3"),
};

const colors = ["green", "red", "yellow", "blue"];

export default function SimonGame() {
  const [sequence, setSequence] = useState([]);
  const [userSeq, setUserSeq] = useState([]);
  const [count, setCount] = useState(0);
  const [strict, setStrict] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBtn, setActiveBtn] = useState(null);
  const [message, setMessage] = useState("Press Start");

  // Add a new random step
  const nextRound = () => {
    const next = Math.floor(Math.random() * 4);
    setSequence((prev) => [...prev, next]);
    setUserSeq([]);
    setCount((prev) => prev + 1);
    setMessage(`Round ${count + 1}`);
    playSequence([...sequence, next]);
  };

  // Play sequence automatically
  const playSequence = async (seq) => {
    setIsPlaying(true);
    for (let i = 0; i < seq.length; i++) {
      await new Promise((resolve) => {
        setTimeout(() => {
          playSound(seq[i]);
          resolve();
        }, 700);
      });
    }
    setIsPlaying(false);
  };

  // Play sound + highlight
  const playSound = (idx) => {
    setActiveBtn(idx);
    sounds[idx].currentTime = 0;
    sounds[idx].play();
    setTimeout(() => setActiveBtn(null), 300);
  };

  // Handle user click
  const handleClick = (idx) => {
    if (isPlaying || !sequence.length) return;
    playSound(idx);
    const newUserSeq = [...userSeq, idx];
    setUserSeq(newUserSeq);

    // Check correctness
    if (newUserSeq[newUserSeq.length - 1] !== sequence[newUserSeq.length - 1]) {
      setMessage("Wrong!");
      if (strict) {
        resetGame();
      } else {
        setTimeout(() => playSequence(sequence), 1000);
        setUserSeq([]);
      }
      return;
    }

    // If correct so far
    if (newUserSeq.length === sequence.length) {
      if (sequence.length === 20) {
        setMessage("🎉 You Win!");
        setTimeout(resetGame, 2000);
      } else {
        setTimeout(nextRound, 1000);
      }
    }
  };

  const resetGame = () => {
    setSequence([]);
    setUserSeq([]);
    setCount(0);
    setMessage("Game reset! Press Start");
  };

  const startGame = () => {
    resetGame();
    setTimeout(nextRound, 500);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-4">💡 Memory Light Game</h1>
      <p className="mb-4">{message}</p>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {colors.map((color, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className={`w-32 h-32 rounded-lg ${activeBtn === idx ? "opacity-70" : "opacity-100"}`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <div className="space-x-4">
        <button onClick={startGame} className="px-4 py-2 bg-blue-600 rounded">
          Start
        </button>
        <button onClick={() => setStrict(!strict)} className={`px-4 py-2 rounded ${strict ? "bg-red-600" : "bg-gray-600"}`}>
          {strict ? "Strict ON" : "Strict OFF"}
        </button>
        <span className="ml-4">Step: {count}</span>
      </div>
    </div>
  );
}
