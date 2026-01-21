import {useState} from 'react';

export type GenerationMode = 'passphrase' | 'password' | 'PIN';

export const useMode = () => {
	const [mode, setMode] = useState<GenerationMode>('passphrase');

	const changeMode = () => {
		setMode(current => {
			if (current === 'passphrase') return 'password';
			if (current === 'password') return 'PIN';
			return 'passphrase';
		});
	};

	return {
		mode,
        changeMode,
	};
};
