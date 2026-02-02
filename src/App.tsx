import { useState } from 'react';
import { ComputerDiagnostic } from './components/ComputerDiagnostic';
import { ComponentInfo } from './components/ComponentInfo';
import { GameResults } from './components/GameResults';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleStartGame = () => {
    setGameStarted(true);
    setShowResults(false);
    setScore(0);
  };

  const handleGameComplete = (finalScore: number) => {
    setScore(finalScore);
    setShowResults(true);
    setGameStarted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950 text-white">
      <div className="container mx-auto px-4 py-8">
        {!gameStarted && !showResults && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                PC Diagnóstico Master
              </h1>
              <p className="text-xl text-gray-300">
                Aprenda a diagnosticar problemas em computadores
              </p>
            </div>

            <ComponentInfo />

            <div className="text-center mt-12">
              <button
                onClick={handleStartGame}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                Iniciar Jogo
              </button>
            </div>
          </div>
        )}

        {gameStarted && (
          <ComputerDiagnostic onGameComplete={handleGameComplete} />
        )}

        {showResults && (
          <GameResults score={score} onRestart={handleStartGame} />
        )}
      </div>
    </div>
  );
}
