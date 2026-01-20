import fs from 'fs';
import path from 'path';

export const getWords = (): string[] => {
	const wordList = fs.readFileSync(
		path.join(import.meta.dirname, '../data/wordlist.txt'),
		'utf-8',
	);
	
	return wordList
		.split('\n')
		.map(line => line.split('\t')[1])
		.filter((word): word is string  => !!word);
};
