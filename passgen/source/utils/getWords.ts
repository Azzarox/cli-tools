import fs from 'fs';
import path from 'path';

export const getWords = (): readonly string[] => {
	const wordList = fs.readFileSync(
		path.join(import.meta.dirname, '../data/wordlist.txt'),
		'utf-8',
	);

	const words = wordList
		.split('\n')
		.map(line => line.split('\t')[1])
		.filter((word): word is string => !!word && word.length > 0);

	if (words.length === 0) {
		throw new Error('Wordlist is empty');
	}

	return words;
};
