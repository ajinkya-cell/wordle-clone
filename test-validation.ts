import { isValidWord } from './utils'

async function testWordValidation() {
  console.log('Testing word validation...\n')

  // Test known valid words
  const validWords = ['hello', 'world', 'apple', 'house', 'music']
  console.log('Testing valid words:')
  for (const word of validWords) {
    const isValid = await isValidWord(word)
    console.log(`  ${word}: ${isValid ? '✓ Valid' : '✗ Invalid'}`)
  }

  // Test invalid words
  const invalidWords = ['xyzzy', 'qwert', 'abcde']
  console.log('\nTesting invalid words:')
  for (const word of invalidWords) {
    const isValid = await isValidWord(word)
    console.log(`  ${word}: ${isValid ? '✗ Should be invalid' : '✓ Correctly invalid'}`)
  }

  // Test non-5-letter words
  const wrongLengthWords = ['hi', 'helloo', 'test']
  console.log('\nTesting wrong length words:')
  for (const word of wrongLengthWords) {
    const isValid = await isValidWord(word)
    console.log(`  ${word}: ${isValid ? '✗ Should be invalid' : '✓ Correctly invalid'}`)
  }
}

testWordValidation()
