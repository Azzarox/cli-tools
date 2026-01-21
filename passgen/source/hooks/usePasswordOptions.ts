import {useState} from 'react';
import {WordCount, Separator} from '../utils/generatePassphrase.js';
import {SEPARATORS} from '../utils/consts/generationConsts.js';

export const usePasswordOptions = () => {
	const [lenght, setLength] = useState<number>(12);
	const [symbols, setSymbols] = useState<boolean>(true);
	const [numbers, setNumbers] = useState<boolean>(true);

	const changeLength = (mode: 'increase' | 'decrease') => {
		if (mode === 'increase') {
			setLength(current => Math.min(32, current + 1) as number);
		} else if (mode === 'decrease') {
			setLength(current => Math.max(12, current - 1) as number);
		}
	};

	const toggleSymbols = () => {
		setSymbols(current => !current);
	};

	const toggleNumbers = () => {
		setNumbers(current => !current);
	};

	return {
		lenght,
		symbols,
		numbers,
		changeLength,
		toggleSymbols,
		toggleNumbers,
	};
};
