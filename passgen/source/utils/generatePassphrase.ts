import {getWords} from './getWords.js';

export type WordCount = 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const SEPARATORS = ['-', '.', '_', '!', '?', ' '] as const;

export type Separator = (typeof SEPARATORS)[number];

export const generatePassphrase = (
	wordCount: WordCount = 4,
	separator: Separator = '-',
) => {
	const words = getWords();
	const selectedWords = Array.from({length: wordCount}, () => {
		const randomIndex = Math.floor(Math.random() * words.length);
		return words[randomIndex];
	});

	return selectedWords.join(separator);
};
