// Game state types
export type GameState = 'playing' | 'won' | 'lost'

// Letter evaluation states
export type LetterState = 'correct' | 'present' | 'absent' | 'empty'

// Individual tile state
export interface TileState {
  letter: string
  state: LetterState
}

// Complete game state
export interface GameData {
  grid: TileState[][]
  currentRow: number
  currentCol: number
  gameState: GameState
  keyboard: { [key: string]: LetterState }
  message: string
}

// Guess evaluation result
export interface EvaluationResult {
  letter: string
  state: LetterState
}
