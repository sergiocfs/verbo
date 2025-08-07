import React, { useState, useEffect } from 'react';
import WordDisplay from './WordDisplay';
import VirtualKeyboard from './VirtualKeyboard';
import GameStats from './GameStats';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { mockWords } from '../data/mockWords';
import { Play, RotateCcw } from 'lucide-react';

const GameBoard = () => {
  const [currentWord, setCurrentWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [gameState, setGameState] = useState('waiting'); // waiting, playing, won, lost
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(6);
  const [maxLives] = useState(6);
  const [streak, setStreak] = useState(0);

  const startNewGame = () => {
    const randomWord = mockWords[Math.floor(Math.random() * mockWords.length)];
    setCurrentWord(randomWord.toUpperCase());
    setGuessedLetters([]);
    setWrongLetters([]);
    setGameState('playing');
  };

  const resetGame = () => {
    setLevel(1);
    setScore(0);
    setLives(maxLives);
    setStreak(0);
    setGameState('waiting');
  };

  const handleLetterClick = (letter) => {
    if (gameState !== 'playing') return;
    
    const upperLetter = letter.toUpperCase();
    
    if (currentWord.includes(upperLetter)) {
      const newGuessedLetters = [...guessedLetters, letter];
      setGuessedLetters(newGuessedLetters);
      
      // Check if word is complete
      const isComplete = currentWord.split('').every(char => 
        newGuessedLetters.includes(char.toLowerCase())
      );
      
      if (isComplete) {
        setGameState('won');
        const wordBonus = currentWord.length * 10;
        const levelBonus = level * 5;
        const streakBonus = streak * 2;
        setScore(prev => prev + wordBonus + levelBonus + streakBonus);
        setStreak(prev => prev + 1);
        
        // Level up every 3 wins
        if ((streak + 1) % 3 === 0) {
          setLevel(prev => prev + 1);
        }
      }
    } else {
      setWrongLetters(prev => [...prev, letter]);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setGameState('lost');
          setStreak(0);
        }
        return newLives;
      });
    }
  };

  const isWordComplete = currentWord.split('').every(char => 
    guessedLetters.includes(char.toLowerCase())
  );

  return (
    <div className="game-board min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Jogo de Forca
        </h1>

        <GameStats 
          level={level}
          score={score}
          lives={lives}
          maxLives={maxLives}
          streak={streak}
        />

        {gameState === 'waiting' && (
          <Card className="max-w-md mx-auto text-center">
            <CardHeader>
              <CardTitle>Pronto para jogar?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Adivinhe a palavra letra por letra. Você tem {maxLives} tentativas!
              </p>
              <Button 
                onClick={startNewGame}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2"
              >
                <Play className="mr-2 h-4 w-4" />
                Começar Jogo
              </Button>
            </CardContent>
          </Card>
        )}

        {gameState === 'playing' && (
          <div className="space-y-8">
            <WordDisplay 
              word={currentWord}
              guessedLetters={guessedLetters}
              isComplete={isWordComplete}
            />
            
            <VirtualKeyboard 
              onLetterClick={handleLetterClick}
              guessedLetters={guessedLetters}
              wrongLetters={wrongLetters}
            />
          </div>
        )}

        {(gameState === 'won' || gameState === 'lost') && (
          <Card className="max-w-md mx-auto text-center">
            <CardHeader>
              <CardTitle className={gameState === 'won' ? 'text-green-600' : 'text-red-600'}>
                {gameState === 'won' ? '🎉 Parabéns!' : '💀 Fim de Jogo'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg mb-2">
                A palavra era: <span className="font-bold text-blue-600">{currentWord}</span>
              </p>
              {gameState === 'won' && (
                <p className="text-green-600 mb-4">
                  +{currentWord.length * 10 + level * 5 + (streak-1) * 2} pontos!
                </p>
              )}
              <div className="space-x-2">
                <Button 
                  onClick={startNewGame}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Nova Palavra
                </Button>
                <Button 
                  onClick={resetGame}
                  variant="outline"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reiniciar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default GameBoard;