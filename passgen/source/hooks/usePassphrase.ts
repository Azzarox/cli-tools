import {useEffect, useState} from 'react';
import {
	generatePassphrase,
	Separator,
	WordCount,
} from '../utils/generatePassphrase.js';

type PassphraseOptions = {
	wordCount: WordCount;
	separator: Separator;
	capitalize: boolean;
	numbers: boolean;
};
export const usePassphrase = ({
	wordCount,
	separator,
	capitalize,
	numbers,
}: PassphraseOptions) => {
	const [passphrase, setPassphrase] = useState<string>(
		generatePassphrase(wordCount, separator, capitalize, numbers),
	);

	useEffect(() => {
		setPassphrase(
			generatePassphrase(wordCount, separator, capitalize, numbers),
		);
	}, [wordCount, separator, capitalize, numbers]);

	const regeneratePassphrase = () => {
		setPassphrase(
			generatePassphrase(wordCount, separator, capitalize, numbers),
		);
	};
	return {passphrase, regeneratePassphrase};
};
