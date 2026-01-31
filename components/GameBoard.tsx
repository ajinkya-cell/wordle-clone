'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { GameData, LetterState } from '../types'
import { getRandomWord, isValidWord, evaluateGuess, getKeyboardState } from '../utils'
import Tile from './Tile'
import Keyboard from './Keyboard'

const GameBoard: React.FC = () => {
  const [secretWord, setSecretWord] = useState<string>('')
  const [isLoadingWord, setIsLoadingWord] = useState<boolean>(true)
  const [gameData, setGameData] = useState<GameData>({
    grid: Array(6).fill(null).map(() => 
      Array(5).fill(null).map(() => ({ letter: '', state: 'empty' as LetterState }))
    ),
    currentRow: 0,
    currentCol: 0,
    gameState: 'playing',
    keyboard: {},
    message: ''
  })
  const [evaluations, setEvaluations] = useState<any[][]>([])

  // Initialize game on mount - fetch random word from API
  useEffect(() => {
    const fetchRandomWord = async () => {
      setIsLoadingWord(true)
      const word = await getRandomWord()
      setSecretWord(word)
      setIsLoadingWord(false)
    }
    fetchRandomWord()
  }, [])

  const updateKeyboard = useCallback((newEvaluations: any[][]) => {
    const keyboard: { [key: string]: LetterState } = {}
    const letters = 'QWERTYUIOPASDFGHJKLZXCVBNM'.split('')
    
    letters.forEach(letter => {
      keyboard[letter] = getKeyboardState(letter, newEvaluations)
    })
    
    setGameData(prev => ({ ...prev, keyboard }))
  }, [])

  const handleKeyPress = useCallback(async (key: string) => {
    if (gameData.gameState !== 'playing' || isLoadingWord) return

    const newGrid = [...gameData.grid.map(row => [...row])]
    const { currentRow, currentCol } = gameData

    if (key === 'ENTER') {
      // Check if current row is complete
      if (currentCol !== 5) {
        setGameData(prev => ({ ...prev, message: 'Not enough letters' }))
        setTimeout(() => setGameData(prev => ({ ...prev, message: '' })), 2000)
        return
      }

      // Get the guess
      const guess = newGrid[currentRow].map(tile => tile.letter).join('')
      
      // Show loading state
      setGameData(prev => ({ ...prev, message: 'Checking word...' }))

      // Validate word using API
      const isValid = await isValidWord(guess)

      if (!isValid) {
        setGameData(prev => ({ ...prev, message: 'Not in word list' }))
        setTimeout(() => setGameData(prev => ({ ...prev, message: '' })), 2000)
        return
      }

      // Evaluate guess
      const evaluation = evaluateGuess(guess, secretWord)
      
      // Update grid with evaluation results
      for (let i = 0; i < 5; i++) {
        newGrid[currentRow][i].state = evaluation[i].state
      }

      // Update evaluations history
      const newEvaluations = [...evaluations, evaluation]
      setEvaluations(newEvaluations)
      
      // Update keyboard
      updateKeyboard(newEvaluations)

      // Check win/lose conditions
      if (guess === secretWord) {
        setGameData(prev => ({
          ...prev,
          grid: newGrid,
          gameState: 'won',
          message: 'Congratulations! You guessed it!'
        }))
      } else if (currentRow === 5) {
        setGameData(prev => ({
          ...prev,
          grid: newGrid,
          gameState: 'lost',
          message: `Game over! The word was ${secretWord}`
        }))
      } else {
        setGameData(prev => ({
          ...prev,
          grid: newGrid,
          currentRow: currentRow + 1,
          currentCol: 0,
          message: ''
        }))
      }
    } else if (key === '⌫' || key === 'BACKSPACE') {
      // Delete last letter
      if (currentCol > 0) {
        newGrid[currentRow][currentCol - 1].letter = ''
        setGameData(prev => ({
          ...prev,
          grid: newGrid,
          currentCol: currentCol - 1
        }))
      }
    } else if (/^[A-Z]$/.test(key)) {
      // Add letter
      if (currentCol < 5) {
        newGrid[currentRow][currentCol].letter = key
        setGameData(prev => ({
          ...prev,
          grid: newGrid,
          currentCol: currentCol + 1
        }))
      }
    }
  }, [gameData, secretWord, evaluations, updateKeyboard])

  // Handle physical keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase()
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-Z]$/.test(key)) {
        e.preventDefault()
        handleKeyPress(key)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyPress])

  const resetGame = async () => {
    setIsLoadingWord(true)
    const newSecretWord = await getRandomWord()
    setSecretWord(newSecretWord)
    setGameData({
      grid: Array(6).fill(null).map(() => 
        Array(5).fill(null).map(() => ({ letter: '', state: 'empty' as LetterState }))
      ),
      currentRow: 0,
      currentCol: 0,
      gameState: 'playing',
      keyboard: {},
      message: ''
    })
    setEvaluations([])
    setIsLoadingWord(false)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 py-4 px-2">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">WORDLE</h1>
      
      {/* Loading State */}
      {isLoadingWord && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-lg z-50 animate-pulse">
          Fetching random word...
        </div>
      )}

      {/* Game Board */}
      <div className="flex flex-col gap-2 mb-4">
        {gameData.grid.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {row.map((tile, colIndex) => (
              <Tile
                key={`${rowIndex}-${colIndex}`}
                letter={tile.letter}
                state={tile.state}
                isCurrent={
                  gameData.gameState === 'playing' &&
                  !isLoadingWord &&
                  rowIndex === gameData.currentRow &&
                  colIndex === gameData.currentCol
                }
              />
            ))}
          </div>
        ))}
      </div>

      {/* Message Display */}
      {gameData.message && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold text-lg shadow-lg z-50">
          {gameData.message}
        </div>
      )}

      {/* Game Over Controls */}
      {gameData.gameState !== 'playing' && (
        <div className="mt-6">
          <button
            onClick={resetGame}
            disabled={isLoadingWord}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Play Again
          </button>
        </div>
      )}

      {/* Virtual Keyboard */}
      <Keyboard
        keyboard={gameData.keyboard}
        onKeyPress={handleKeyPress}
        disabled={gameData.gameState !== 'playing' || isLoadingWord}
      />

      {/* Instructions */}
      <div className="mt-8 text-gray-400 text-center text-sm">
        <p>Type to guess • Enter to submit • Backspace to delete</p>
        <p className="mt-2 text-xs">Words validated with external dictionary API</p>
        <p className="mt-2 text-xs">Random words fetched from online API</p>
      </div>
    </div>
  )
}

export default GameBoard
