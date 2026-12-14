import {randomInt} from 'node:crypto';
import {NUMBERS} from './consts/generationConsts.js';

export const generatePIN = (length: number = 6) => {
	return Array.from({length}, () => {
		return NUMBERS[randomInt(NUMBERS.length)];
	}).join('');
};
