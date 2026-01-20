import {getWords} from './getWords.js';

export type WordCount = 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const SEPARATORS = ['-', '.', '_', '!', '?', ' '] as const;

export type Separator = (typeof SEPARATORS)[number];

const capitalizeFn = (word: string): string => {
	if (word.length === 0) return word;
	const firstChar = word.charAt(0);
	return firstChar.toUpperCase() + word.slice(1).toLowerCase();
};

export const generatePassphrase = (
	wordCount: WordCount = 4,
	separator: Separator = '-',
	capitalize: boolean = false,
    numbers: boolean = false,
) => {
	const words = getWords();

	let selectedWords = Array.from({length: wordCount}, () => {
		const randomIndex = Math.floor(Math.random() * words.length);
		return words[randomIndex]! 
	});

	if (capitalize) {
		selectedWords = selectedWords.map(word => capitalizeFn(word));
	}

    if(numbers) {
        const randomWordIndex = Math.floor(Math.random() * selectedWords.length);
        const randomNumber = Math.floor(Math.random() * 10);
        selectedWords[randomWordIndex] = selectedWords[randomWordIndex]! + randomNumber;
    }

	return selectedWords.join(separator);
};
