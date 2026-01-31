import React from 'react'
import { LetterState } from '../types'

interface KeyButtonProps {
  letter: string
  state: LetterState
  onClick: () => void
  isWide?: boolean
}

const KeyButton: React.FC<KeyButtonProps> = ({ letter, state, onClick, isWide }) => {
  const getKeyStyles = () => {
    const baseStyles = isWide 
      ? 'px-4 md:px-6 h-14 md:h-16 rounded text-sm md:text-base font-semibold transition-all duration-200 flex-1 flex items-center justify-center'
      : 'w-8 md:w-10 h-14 md:h-16 rounded text-lg md:text-xl font-semibold transition-all duration-200'
    
    switch (state) {
      case 'correct':
        return `${baseStyles} bg-green-600 text-white hover:bg-green-700`
      case 'present':
        return `${baseStyles} bg-yellow-500 text-white hover:bg-yellow-600`
      case 'absent':
        return `${baseStyles} bg-gray-700 text-white hover:bg-gray-800`
      default:
        return `${baseStyles} bg-gray-500 text-white hover:bg-gray-600`
    }
  }
  
  return (
    <button
      onClick={onClick}
      className={getKeyStyles()}
    >
      {letter}
    </button>
  )
}

export default KeyButton
