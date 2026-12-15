import { WORDS } from '../constants/wordlist'
import { VALIDGUESSES } from '../constants/validGuesses'

export const isWordInWordList = (word: string) => {
  return (
    WORDS.includes(word.toLocaleLowerCase('tr-TR')) ||
    VALIDGUESSES.includes(word.toLocaleLowerCase('tr-TR'))
  )
}

export const isWinningWord = (word: string) => {
  return solution === word
}

export const getWordOfDay = () => {
  // January 1, 2022 Game Epoch
const index = Math.floor(Math.random() * WORDS.length)
const nextday = Date.now()
  

  return {
    solution: WORDS[index % WORDS.length].toLocaleUpperCase('tr-TR'),
    solutionIndex: index,
    tomorrow: nextday,
  }
}

export const { solution, solutionIndex, tomorrow } = getWordOfDay()
