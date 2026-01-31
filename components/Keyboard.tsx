import React from 'react'
import { LetterState } from '../types'
import KeyButton from './KeyButton'

interface KeyboardProps {
  keyboard: { [key: string]: LetterState }
  onKeyPress: (key: string) => void
  disabled: boolean
}

const KEYBOARD_LAYOUT = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫']
]

const Keyboard: React.FC<KeyboardProps> = ({ keyboard, onKeyPress, disabled }) => {
  return (
    <div className="flex flex-col gap-2 w-full max-w-lg mx-auto mt-8">
      {KEYBOARD_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1 md:gap-2">
          {row.map((key) => (
            <KeyButton
              key={key}
              letter={key}
              state={keyboard[key] || 'empty'}
              onClick={() => !disabled && onKeyPress(key)}
              isWide={key === 'ENTER' || key === '⌫'}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default Keyboard
