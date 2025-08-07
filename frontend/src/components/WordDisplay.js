import React from 'react';

const WordDisplay = ({ word, guessedLetters, isComplete }) => {
  const displayWord = word
    .split('')
    .map(letter => guessedLetters.includes(letter.toLowerCase()) ? letter : '_')
    .join(' ');

  return (
    <div className="word-display">
      <div className={`text-4xl md:text-6xl font-bold tracking-wider text-center py-8 ${
        isComplete ? 'text-green-600 animate-pulse' : 'text-gray-800'
      }`}>
        {displayWord}
      </div>
      <div className="text-center text-sm text-gray-500 mt-2">
        {word.length} {word.length === 1 ? 'letra' : 'letras'}
      </div>
    </div>
  );
};

export default WordDisplay;