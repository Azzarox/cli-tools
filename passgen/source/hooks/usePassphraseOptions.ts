import {useState} from 'react';
import {WordCount, Separator} from '../utils/generatePassphrase.js';
import { SEPARATORS } from '../utils/consts/generationConsts.js';

export const usePassphraseOptions = () => {
	const [wordCount, setWordCount] = useState<WordCount>(4);
	const [separator, setSeparator] = useState<Separator>('-');
	const [capitalize, setCapitalize] = useState<boolean>(false);
	const [numbers, setNumbers] = useState<boolean>(false);

	const changeSeparator = () => {
		setSeparator(current => {
			const currentIndex = SEPARATORS.indexOf(current);
			const nextIndex = (currentIndex + 1) % SEPARATORS.length;
			const nextSeparator = SEPARATORS[nextIndex];
			if (!nextSeparator) {
				return SEPARATORS[0];
			}
			return nextSeparator;
		});
	};

	const changeWordCount = (mode: 'increase' | 'decrease') => {
		if (mode === 'increase') {
			setWordCount(
				currentWordCount => Math.min(9, currentWordCount + 1) as WordCount,
			);
		} else if (mode === 'decrease') {
			setWordCount(
				currentWordCount => Math.max(3, currentWordCount - 1) as WordCount,
			);
		}
	};

    const toggleCapitalization = () => {
        setCapitalize(current => !current)
    }

    const toggleNumbers = () => {
        setNumbers(current => !current)
    }

    return {
        wordCount,
        separator,
        capitalize,
        numbers,
        toggleCapitalization,
        toggleNumbers,
        changeSeparator,
        changeWordCount,
    }
};
