import {NUMBERS} from './consts/generationConsts.js';

export const generatePIN = (length: number = 6) => {
	return Array.from({length}, () => {
		return NUMBERS[Math.floor(Math.random() * NUMBERS.length)];
	}).join('');
};
