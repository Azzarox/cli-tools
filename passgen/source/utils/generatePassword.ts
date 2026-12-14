import {randomInt} from 'node:crypto';
import {LETTERS, NUMBERS, SYMBOLS} from './consts/generationConsts.js';

export const generatePassword = (
	length: number,
	includeSymbols = true,
	includeNumbers = true,
) => {
	let charset = LETTERS;
	if (includeNumbers) charset += NUMBERS;
	if (includeSymbols) charset += SYMBOLS;

	return Array.from({length}, () => {
		return charset[randomInt(charset.length)];
	}).join('');
};
