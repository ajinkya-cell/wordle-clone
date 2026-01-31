import React from 'react'
import { LetterState } from '../types'

interface TileProps {
  letter: string
  state: LetterState
  isCurrent: boolean
}

const Tile: React.FC<TileProps> = ({ letter, state, isCurrent }) => {
  const getTileStyles = () => {
    const baseStyles = 'w-14 h-14 md:w-16 md:h-16 border-2 flex items-center justify-center text-2xl md:text-3xl font-bold uppercase transition-all duration-300'
    
    if (isCurrent) {
      return `${baseStyles} border-gray-400 animate-pulse`
    }
    
    switch (state) {
      case 'correct':
        return `${baseStyles} border-green-600 bg-green-600 text-white`
      case 'present':
        return `${baseStyles} border-yellow-500 bg-yellow-500 text-white`
      case 'absent':
        return `${baseStyles} border-gray-700 bg-gray-700 text-white`
      default:
        return `${baseStyles} border-gray-600`
    }
  }
  
  return (
    <div className={getTileStyles()}>
      {letter}
    </div>
  )
}

export default Tile
