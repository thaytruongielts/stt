import React, { useState } from 'react';
import { Question } from '../types';
import { QUESTIONS } from '../constants';

interface QuizScreenProps {
  onFinish: (score: number, answers: { [id: number]: boolean }) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<{ [id: number]: boolean }>({});

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleOptionSelect = (optionKey: string) => {
    if (isAnswered) return;

    setSelectedOption(optionKey);
    setIsAnswered(true);

    const isCorrect = optionKey === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: isCorrect
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onFinish(score, answers);
    }
  };

  const getOptionStyle = (key: string) => {
    const baseStyle = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 relative ";
    
    if (!isAnswered) {
      return baseStyle + "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 bg-white text-gray-700";
    }

    // Only highlight the selected option
    if (key === selectedOption) {
      if (key === currentQuestion.correctAnswer) {
        return baseStyle + "border-green-500 bg-green-50 text-green-800";
      } else {
        return baseStyle + "border-red-500 bg-red-50 text-red-800";
      }
    }

    // Other options are grayed out, NOT revealing the correct one
    return baseStyle + "border-gray-100 text-gray-400 bg-gray-50 opacity-60";
  };

  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  return (
    <div className="max-w-2xl mx-auto w-full p-4">
      {/* Header & Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Question {currentIndex + 1} / {QUESTIONS.length}</span>
          <span className="text-sm font-bold text-indigo-600">{score} Score</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
        <div className="p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
            {currentQuestion.text}
          </h2>

          <div className="space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map((key) => (
              <button
                key={key}
                onClick={() => handleOptionSelect(key)}
                disabled={isAnswered}
                className={getOptionStyle(key)}
              >
                <div className="flex items-center">
                  <span className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full text-sm font-bold mr-3 ${
                     isAnswered && key === selectedOption 
                        ? (key === currentQuestion.correctAnswer ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800')
                        : 'bg-gray-100 text-gray-600'
                  }`}>
                    {key}
                  </span>
                  <span className="font-medium">{currentQuestion.options[key]}</span>
                  
                  {/* Icons for correct/wrong - ONLY for selected option */}
                  {isAnswered && key === selectedOption && key === currentQuestion.correctAnswer && (
                    <svg className="w-6 h-6 ml-auto text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {isAnswered && key === selectedOption && key !== currentQuestion.correctAnswer && (
                    <svg className="w-6 h-6 ml-auto text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback & Next Button */}
        {isAnswered && (
          <div className={`p-6 border-t animate-fade-in ${
            isCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'
          }`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex-1 text-center md:text-left">
                <p className={`text-lg font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {isCorrect ? 'Correct!' : 'Incorrect!'}
                </p>
                {!isCorrect && (
                    <p className="text-sm text-red-600 mt-1">
                        The correct answer will be revealed at the end.
                    </p>
                )}
              </div>
              <button
                onClick={handleNext}
                className={`w-full md:w-auto whitespace-nowrap px-8 py-3 text-white font-bold rounded-lg shadow transition-transform transform active:scale-95 ${
                    isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {currentIndex === QUESTIONS.length - 1 ? "Finish Quiz" : "Next Question"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;