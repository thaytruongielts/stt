import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { GameState } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [finalScore, setFinalScore] = useState(0);
  const [finalAnswers, setFinalAnswers] = useState<{ [id: number]: boolean }>({});

  const startGame = () => {
    setGameState('playing');
    setFinalScore(0);
    setFinalAnswers({});
  };

  const finishGame = (score: number, answers: { [id: number]: boolean }) => {
    setFinalScore(score);
    setFinalAnswers(answers);
    setGameState('results');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100">
      {/* Navigation Bar */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
             </div>
             <span className="font-bold text-xl text-gray-800 tracking-tight">EngQuiz</span>
          </div>
          {gameState === 'playing' && (
            <button 
              onClick={() => setGameState('welcome')}
              className="text-sm text-gray-500 hover:text-red-600 font-medium transition-colors"
            >
              Quit
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-8 px-4 sm:px-6">
        {gameState === 'welcome' && <WelcomeScreen onStart={startGame} />}
        {gameState === 'playing' && <QuizScreen onFinish={finishGame} />}
        {gameState === 'results' && (
          <ResultScreen 
            score={finalScore} 
            answers={finalAnswers} 
            onRestart={startGame} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} English Grammar Mastery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;