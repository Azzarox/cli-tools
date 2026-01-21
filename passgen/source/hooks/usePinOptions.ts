import {useState} from 'react';

export const usePINOptions = () => {
	const [length, setLength] = useState(6);

	const changeLength = (mode: 'increase' | 'decrease') => {
		if (mode === 'increase') {
			setLength(current => Math.min(10, current + 1) as number);
		} else if (mode === 'decrease') {
			setLength(current => Math.max(4, current - 1) as number);
		}
	};
	return {length, changeLength};
};
