# Wordle Game

A complete Wordle-style word guessing game built with Next.js, TypeScript, React, and Tailwind CSS.

## Features

- **Game Mechanics**: 6 attempts to guess a 5-letter secret word
- **Smart Evaluation**: Correct letter placement handling (green), present letters (yellow), and absent letters (gray)
- **Dual Input**: Supports both physical keyboard and on-screen virtual keyboard
- **Duplicate Letter Handling**: Correctly handles duplicate letters like the original Wordle
- **Word Validation**: Real-time validation using external Dictionary API
- **Offline Mode**: Fallback to local word list when API is unavailable
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Game States**: Playing, won, and lost states with appropriate messages
- **Replayability**: Play again button to start a new game
- **Loading States**: Visual feedback during API word validation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **No External Game Libraries**: Pure React implementation

## Project Structure

```
wordle-game/
├── app/
│   ├── globals.css          # Global styles with Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── GameBoard.tsx        # Main game board with state management
│   ├── Keyboard.tsx         # Virtual keyboard component
│   ├── KeyButton.tsx        # Individual keyboard key button
│   └── Tile.tsx             # Individual letter tile
├── types.ts                 # TypeScript type definitions
├── utils.ts                 # Game logic and utilities
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Play

1. The game selects a random 5-letter word
2. Type letters to make your guess (5 letters exactly)
3. Press ENTER to submit your guess
4. After each guess, tiles will show colors:
   - **Green**: Correct letter in correct position
   - **Yellow**: Correct letter in wrong position
   - **Gray**: Letter not in the word
5. Use the clues to guess the word within 6 attempts
6. Press BACKSPACE or click ⌫ to delete letters

## Game Logic

### Duplicate Letter Handling
The game correctly handles duplicate letters following Wordle's original rules:
1. First pass marks exact matches (green)
2. Second pass marks present letters (yellow) accounting for how many times each letter appears in the secret word

### Word Validation
- Words must be exactly 5 letters
- Primary validation: Uses free Dictionary API (dictionaryapi.dev) for real-time word verification
- Fallback: Local word list when API is unavailable (offline mode)
- Automatic retry on network errors with timeout protection
- Case-insensitive validation (converted to uppercase for display)
- Loading indicator shows "Checking word..." during API validation

**API Integration:**
- Endpoint: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- Timeout: 5 seconds per request
- Status 404: Word not found in dictionary
- Status 200: Word exists and is valid
- Network errors: Automatically fall back to local word list

## Keyboard Shortcuts

- **A-Z**: Type letters
- **ENTER**: Submit guess
- **BACKSPACE**: Delete last letter

## Building for Production

```bash
npm run build
npm start
```

## Code Highlights

### State Management (`GameBoard.tsx`)
- Grid state: 6 rows × 5 columns of tiles
- Current row and column tracking
- Game state: 'playing' | 'won' | 'lost'
- Keyboard letter states for color feedback

### Game Evaluation (`utils.ts`)
- `validateWordWithDictionaryAPI()`: Async function to validate words via external API
- `isValidWord()`: Async validator with API-first approach and local fallback
- `evaluateGuess()`: Main algorithm for letter evaluation
- `getKeyboardState()`: Determines keyboard key colors based on all guesses
- Priority system: correct > present > absent

## TypeScript Types

```typescript
type GameState = 'playing' | 'won' | 'lost'
type LetterState = 'correct' | 'present' | 'absent' | 'empty'

interface TileState {
  letter: string
  state: LetterState
}

interface GameData {
  grid: TileState[][]
  currentRow: number
  currentCol: number
  gameState: GameState
  keyboard: { [key: string]: LetterState }
  message: string
}
```

## Customization

You can easily customize the game by modifying:
- **Dictionary API**: Change `validateWordWithDictionaryAPI()` endpoint in `utils.ts`
- **Backup word list**: Edit `BACKUP_WORD_LIST` in `utils.ts` for offline mode
- **API timeout**: Adjust `AbortSignal.timeout(5000)` to change timeout duration
- **Max attempts**: Change `6` in grid initialization
- **Colors**: Update Tailwind classes in components
- **Grid size**: Modify the 5x6 dimensions

## License

This is a demonstration project for educational purposes.
