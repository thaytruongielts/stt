import React from 'react';
import { Question } from '../types';
import { QUESTIONS } from '../constants';

interface ResultScreenProps {
  score: number;
  answers: { [questionId: number]: boolean };
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, answers, onRestart }) => {
  const totalQuestions = QUESTIONS.length;
  const percentage = Math.round((score / totalQuestions) * 100);
  
  let message = '';
  let colorClass = '';

  if (percentage >= 80) {
    message = "Excellent Job!";
    colorClass = "text-green-600";
  } else if (percentage >= 50) {
    message = "Good Effort!";
    colorClass = "text-yellow-600";
  } else {
    message = "Keep Practicing!";
    colorClass = "text-red-600";
  }

  // Find incorrect questions to review
  const incorrectQuestionIds = Object.keys(answers)
    .map(Number)
    .filter((id) => !answers[id]);

  return (
    <div className="max-w-3xl mx-auto p-6 pb-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <div className="text-indigo-100">Here is how you performed</div>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="w-32 h-32 rounded-full border-8 border-indigo-100 flex items-center justify-center bg-indigo-50 mb-4">
              <span className={`text-4xl font-bold ${colorClass}`}>{percentage}%</span>
            </div>
            <h3 className={`text-2xl font-bold ${colorClass} mb-1`}>{message}</h3>
            <p className="text-gray-500">You scored {score} out of {totalQuestions}</p>
          </div>

          <div className="flex justify-center mb-10">
            <button
              onClick={onRestart}
              className="flex items-center py-3 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Play Again
            </button>
          </div>

          {incorrectQuestionIds.length > 0 && (
            <div className="border-t border-gray-200 pt-8">
              <h4 className="text-xl font-bold text-gray-800 mb-6">Questions to Review</h4>
              <div className="space-y-6">
                {incorrectQuestionIds.map((id) => {
                  const question = QUESTIONS.find(q => q.id === id);
                  if (!question) return null;
                  return (
                    <div key={id} className="bg-red-50 p-4 rounded-lg border border-red-100">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold uppercase text-red-500 bg-red-100 px-2 py-1 rounded">Question {id}</span>
                      </div>
                      <p className="font-medium text-gray-800 mb-2">{question.text}</p>
                      <div className="text-sm text-green-700 font-medium">
                        Correct Answer: {question.options[question.correctAnswer]} ({question.correctAnswer})
                      </div>
                      <div className="text-sm text-gray-600 mt-1 italic">
                        Explanation: {question.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;