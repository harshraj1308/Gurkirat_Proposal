import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: 60, left: 60 });
  const [hearts, setHearts] = useState<{ id: number; left: number }[]>([]);

  useEffect(() => {
    const generatedHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
    }));
    setHearts(generatedHearts);
  }, []);

  const handleYes = () => {
    setAccepted(true);
    confetti({
      particleCount: 250,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  const moveNoButton = () => {
    const randomTop = Math.random() * 90;
    const randomLeft = Math.random() * 90;

    setNoPosition({
      top: randomTop,
      left: randomLeft,
    });
  };

if (accepted) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-500 via-pink-500 to-red-500 text-white relative overflow-hidden">

      {/* Soft glowing background hearts */}
      <div className="absolute inset-0 flex justify-center items-center opacity-20 text-9xl animate-pulse">
        💖
      </div>

      <div className="bg-white/10 backdrop-blur-lg p-12 rounded-3xl shadow-2xl text-center max-w-2xl z-10 border border-white/20">

        <h1
          className="text-6xl mb-6 drop-shadow-xl"
          style={{ fontFamily: "Pacifico, cursive" }}
        >
          I knew you'd say YES, Gurkirat! 💕
        </h1>

        <p className="text-2xl mb-6 font-light">
          You make my world brighter every single day ✨
        </p>

        <div className="space-y-4 text-lg leading-relaxed font-light">
          <p>
            From the moment you walked into my life, everything changed.
          </p>

          <p>
            Your smile feels like sunshine, your laugh is my favorite sound,
            and your presence makes even ordinary days magical. 🌸
          </p>

          <p>
            I promise to cherish you, support you, annoy you a little,
            and love you endlessly — today, tomorrow, and always. 💖
          </p>

          <p className="mt-6 text-pink-200 font-semibold text-xl">
             🌹
          </p>
        </div>

        <div className="mt-8 text-4xl animate-bounce">
          💕 🌹 🧸 💍 ✨
        </div>
      </div>
    </div>
  );
}


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-pink-300 to-rose-400 text-gray-800 relative overflow-hidden">
      
      {/* Floating Hearts Background */}
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute text-2xl opacity-60 animate-pulse"
          style={{ left: `${heart.left}%`, top: `${Math.random() * 100}%` }}
        >
          💕
        </span>
      ))}

      <h1
        className="text-6xl text-center mb-4 drop-shadow-lg"
        style={{ fontFamily: "Pacifico, cursive" }}
      >
        Gurkirat, will you be my Valentine? 💖
      </h1>

      <p className="text-xl mb-10 font-light">
        I've got a very important question for you... 🥺
      </p>

      {/* YES BUTTON */}
      <button
        onClick={handleYes}
        className="px-12 py-4 rounded-full text-xl font-semibold bg-pink-500 text-white shadow-xl hover:scale-110 hover:bg-pink-600 transition-all duration-300 animate-pulse"
      >
        YES 💖
      </button>

      {/* NO BUTTON */}
      <button
        onMouseEnter={moveNoButton}
        className="fixed px-10 py-4 rounded-full text-xl font-semibold bg-red-500 text-white shadow-lg transition-all duration-300"
        style={{
          top: `${noPosition.top}%`,
          left: `${noPosition.left}%`,
        }}
      >
        NO 😢
      </button>

      <p className="mt-12 italic text-sm opacity-70">
        Choose wisely... or maybe you can't 😏
      </p>
    </div>
  );
}

export default App;
