import { LetterState, EvaluationResult } from './types'

// Backup 5-letter English words (fallback when API is unavailable)
const BACKUP_WORD_LIST = [
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after', 'again',
  'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive', 'allow', 'alone',
  'along', 'alter', 'among', 'anger', 'angle', 'angry', 'apart', 'apple', 'apply', 'arena',
  'argue', 'arise', 'array', 'aside', 'asset', 'audio', 'audit', 'avoid', 'award', 'aware',
  'badly', 'baker', 'bases', 'basic', 'basis', 'beach', 'began', 'begin', 'begun', 'being',
  'below', 'bench', 'billy', 'birth', 'black', 'blame', 'blind', 'block', 'blood', 'board',
  'boost', 'booth', 'bound', 'brain', 'brand', 'bread', 'break', 'breed', 'brief', 'bring',
  'broad', 'broke', 'brown', 'build', 'built', 'buyer', 'cable', 'calif', 'carry', 'catch',
  'cause', 'chain', 'chair', 'chart', 'chase', 'cheap', 'check', 'chest', 'chief', 'child',
  'china', 'chose', 'civil', 'claim', 'class', 'clean', 'clear', 'click', 'clock', 'close',
  'coach', 'coast', 'could', 'count', 'court', 'cover', 'craft', 'crash', 'cream', 'crime',
  'cross', 'crowd', 'crown', 'curve', 'cycle', 'daily', 'dance', 'dated', 'dealt', 'death',
  'debut', 'delay', 'depth', 'doing', 'doubt', 'dozen', 'draft', 'drama', 'drawn', 'dream',
  'dress', 'drink', 'drive', 'dying', 'eager', 'early', 'earth', 'eight', 'elite', 'empty',
  'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error', 'event', 'every', 'exact', 'exist',
  'extra', 'faith', 'false', 'fault', 'fiber', 'field', 'fifth', 'fifty', 'fight', 'final',
  'first', 'fixed', 'flash', 'fleet', 'floor', 'fluid', 'focus', 'force', 'forth', 'forty',
  'forum', 'found', 'frame', 'frank', 'fraud', 'fresh', 'front', 'fruit', 'fully', 'funny',
  'giant', 'given', 'glass', 'globe', 'going', 'grace', 'grade', 'grand', 'grant', 'grass',
  'great', 'green', 'gross', 'group', 'grown', 'guard', 'guess', 'guest', 'guide', 'happy',
  'harry', 'heart', 'heavy', 'hence', 'hello', 'horse', 'hotel', 'house', 'human', 'ideal',
  'image', 'index', 'inner', 'input', 'issue', 'japan', 'jimmy', 'joint', 'jones', 'judge',
  'known', 'label', 'large', 'laser', 'later', 'laugh', 'layer', 'learn', 'lease', 'least',
  'leave', 'legal', 'level', 'lewis', 'light', 'limit', 'links', 'lives', 'local', 'logic',
  'loose', 'lower', 'lucky', 'lunch', 'lying', 'magic', 'major', 'maker', 'march', 'maria',
  'match', 'maybe', 'mayor', 'meant', 'media', 'metal', 'might', 'minor', 'minus', 'mixed',
  'model', 'money', 'month', 'moral', 'motor', 'mount', 'mouse', 'mouth', 'movie', 'music',
  'needs', 'never', 'newly', 'night', 'noise', 'north', 'noted', 'novel', 'nurse', 'occur',
  'ocean', 'offer', 'often', 'order', 'other', 'ought', 'paint', 'panel', 'paper', 'party',
  'peace', 'peter', 'phase', 'phone', 'photo', 'piece', 'pilot', 'pitch', 'place', 'plain',
  'plane', 'plant', 'plate', 'point', 'pound', 'power', 'press', 'price', 'pride', 'prime',
  'print', 'prior', 'prize', 'proof', 'proud', 'prove', 'queen', 'quick', 'quiet', 'quite',
  'radio', 'raise', 'range', 'rapid', 'ratio', 'reach', 'ready', 'refer', 'right', 'rival',
  'river', 'robin', 'roger', 'roman', 'rough', 'round', 'route', 'royal', 'rural', 'scale',
  'scene', 'scope', 'score', 'sense', 'serve', 'seven', 'shall', 'shape', 'share', 'sharp',
  'sheet', 'shelf', 'shell', 'shift', 'shirt', 'shock', 'shoot', 'short', 'shown', 'sight',
  'since', 'sixth', 'sixty', 'sized', 'skill', 'sleep', 'slide', 'small', 'smart', 'smile',
  'smith', 'smoke', 'solid', 'solve', 'sorry', 'sound', 'south', 'space', 'spare', 'speak',
  'speed', 'spend', 'spent', 'split', 'spoke', 'sport', 'staff', 'stage', 'stake', 'stand',
  'start', 'state', 'steam', 'steel', 'stick', 'still', 'stock', 'stone', 'stood', 'store',
  'storm', 'story', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite', 'super',
  'sweet', 'table', 'taken', 'taste', 'taxes', 'teach', 'teeth', 'terry', 'texas', 'thank',
  'theft', 'their', 'theme', 'there', 'these', 'thick', 'thing', 'think', 'third', 'those',
  'three', 'threw', 'throw', 'tight', 'times', 'tired', 'title', 'today', 'topic', 'total',
  'touch', 'tough', 'tower', 'track', 'trade', 'train', 'treat', 'trend', 'trial', 'tried',
  'tries', 'truck', 'truly', 'trust', 'truth', 'twice', 'under', 'undue', 'union', 'unity',
  'until', 'upper', 'upset', 'urban', 'usage', 'usual', 'valid', 'value', 'video', 'virus',
  'visit', 'vital', 'voice', 'waste', 'watch', 'water', 'wheel', 'where', 'which', 'while',
  'white', 'whole', 'whose', 'woman', 'world', 'worry', 'worse', 'worst', 'worth', 'would',
  'wound', 'write', 'wrong', 'wrote', 'yield', 'young', 'youth', 'zebra'
]

// Get a random word from backup list
export function getRandomWord(): string {
  const index = Math.floor(Math.random() * BACKUP_WORD_LIST.length)
  return BACKUP_WORD_LIST[index].toUpperCase()
}

// Validate word using external Dictionary API
// Returns true if word exists, false if not, null if API error occurs
async function validateWordWithDictionaryAPI(word: string): Promise<boolean | null> {
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        signal: AbortSignal.timeout(5000), // 5 second timeout
      }
    )

    if (response.status === 404) {
      return false // Word not found in dictionary
    }

    if (response.ok) {
      const data = await response.json()
      return Array.isArray(data) && data.length > 0 // Word exists
    }

    return null // API error
  } catch (error) {
    console.error('Dictionary API error:', error)
    return null // Network error or timeout
  }
}

// Check if a word is valid (5 letters and exists in dictionary)
// Uses external API with fallback to local list for offline scenarios
export async function isValidWord(word: string): Promise<boolean> {
  if (word.length !== 5) return false

  // First try external API
  const apiResult = await validateWordWithDictionaryAPI(word)

  if (apiResult !== null) {
    // API returned a valid result
    return apiResult
  }

  // Fallback to local list if API fails
  console.log('Using offline word validation')
  return BACKUP_WORD_LIST.includes(word.toLowerCase())
}

// Evaluate a guess against the target word
// This handles duplicate letters correctly like the original Wordle
export function evaluateGuess(guess: string, target: string): EvaluationResult[] {
  const result: EvaluationResult[] = []
  const targetLetters = target.split('')
  const guessLetters = guess.split('')
  
  // Track which target letters have been matched
  const targetUsed = new Array(5).fill(false)
  const guessUsed = new Array(5).fill(false)
  
  // First pass: find correct (green) letters
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result.push({ letter: guessLetters[i], state: 'correct' })
      targetUsed[i] = true
      guessUsed[i] = true
    } else {
      result.push({ letter: guessLetters[i], state: 'empty' })
    }
  }
  
  // Second pass: find present (yellow) letters
  for (let i = 0; i < 5; i++) {
    if (guessUsed[i]) continue // Already marked as correct
    
    const letter = guessLetters[i]
    
    // Find first unused occurrence of this letter in target
    for (let j = 0; j < 5; j++) {
      if (!targetUsed[j] && targetLetters[j] === letter) {
        result[i].state = 'present'
        targetUsed[j] = true
        break
      }
    }
    
    // If still empty, mark as absent
    if (result[i].state === 'empty') {
      result[i].state = 'absent'
    }
  }
  
  return result
}

// Get letter state for keyboard coloring
// Priority: correct > present > absent
export function getKeyboardState(
  letter: string,
  evaluations: EvaluationResult[][]
): LetterState {
  let currentState: LetterState = 'empty'
  
  for (const row of evaluations) {
    const evalResult = row.find(e => e.letter === letter)
    if (evalResult) {
      if (evalResult.state === 'correct') {
        return 'correct'
      }
      if (evalResult.state === 'present' && currentState !== 'present') {
        currentState = 'present'
      }
      if (evalResult.state === 'absent' && currentState === 'empty') {
        currentState = 'absent'
      }
    }
  }
  
  return currentState
}
