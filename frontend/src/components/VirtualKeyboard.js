import React from 'react';
import { Button } from './ui/button';

const VirtualKeyboard = ({ onLetterClick, guessedLetters, wrongLetters }) => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  const getLetterStatus = (letter) => {
    const lowerLetter = letter.toLowerCase();
    if (wrongLetters.includes(lowerLetter)) return 'wrong';
    if (guessedLetters.includes(lowerLetter)) return 'correct';
    return 'available';
  };

  const getButtonStyle = (status) => {
    switch (status) {
      case 'wrong':
        return 'bg-red-500 text-white cursor-not-allowed opacity-50';
      case 'correct':
        return 'bg-green-500 text-white cursor-not-allowed opacity-75';
      default:
        return 'bg-white border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200';
    }
  };

  return (
    <div className="virtual-keyboard">
      <h3 className="text-lg font-semibold text-center mb-4 text-gray-700">
        Clique nas letras
      </h3>
      <div className="grid grid-cols-6 md:grid-cols-9 gap-2 max-w-2xl mx-auto">
        {letters.map(letter => {
          const status = getLetterStatus(letter);
          const isDisabled = status !== 'available';
          
          return (
            <Button
              key={letter}
              onClick={() => !isDisabled && onLetterClick(letter.toLowerCase())}
              disabled={isDisabled}
              className={`h-12 w-12 text-lg font-bold ${getButtonStyle(status)}`}
              variant="outline"
            >
              {letter}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default VirtualKeyboard;