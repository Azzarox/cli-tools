import {useEffect, useState} from 'react';
import {GenerationMode} from './useMode.js';
import {generatePassphrase, Separator} from '../utils/generatePassphrase.js';
import {generatePassword} from '../utils/generatePassword.js';
import {generatePIN} from '../utils/generatePIN.js';
import {usePassphraseOptions} from './usePassphraseOptions.js';
import {usePasswordOptions} from './usePasswordOptions.js';
import {usePINOptions} from './usePinOptions.js';

export const useGenerator = (
	mode: GenerationMode,
	passphraseOptions: ReturnType<typeof usePassphraseOptions>,
	passwordOptions: ReturnType<typeof usePasswordOptions>,
	pinOptions: ReturnType<typeof usePINOptions>,
) => {
	const [generated, setGenerated] = useState('');

	useEffect(() => {
		regenerate();
	}, [
		mode,
		passphraseOptions.wordCount,
		passphraseOptions.separator,
		passphraseOptions.capitalize,
		passphraseOptions.numbers,
		,
		passwordOptions.lenght,
		passwordOptions.symbols,
		passwordOptions.numbers,
		pinOptions.length,
	]);

	const regenerate = () => {
		if (mode === 'passphrase') {
			setGenerated(
				generatePassphrase(
					passphraseOptions.wordCount,
					passphraseOptions.separator,
					passphraseOptions.capitalize,
					passphraseOptions.numbers,
				),
			);
		} else if (mode === 'password') {
			setGenerated(
				generatePassword(
					passwordOptions.lenght,
					passwordOptions.symbols,
					passwordOptions.numbers,
				),
			);
		} else {
			setGenerated(generatePIN(pinOptions.length));
		}
	};

	return {generated, regenerate};
};
