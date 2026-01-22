import {useInput} from 'ink';
import {usePassphraseOptions} from './usePassphraseOptions.js';
import {useGenerator} from './useGenerator.js';
import {useMode} from './useMode.js';
import {usePasswordOptions} from './usePasswordOptions.js';
import {usePINOptions} from './usePinOptions.js';

export const useInputControls = (
	{mode, changeMode}: ReturnType<typeof useMode>,
	generator: ReturnType<typeof useGenerator>,
	passphraseOptions: ReturnType<typeof usePassphraseOptions>,
	passwordOptions: ReturnType<typeof usePasswordOptions>,
	pinOptions: ReturnType<typeof usePINOptions>,
	copy: (text: string) => void,
) => {
	useInput((input, key) => {
		if (input === 'r') {
			generator.regenerate();
		}

		if (input === 'c') copy(generator.generated);
		if (input === 'm') changeMode();
		if (input === 'q') process.exit(0)
		if (mode === 'passphrase') {
			if (key.upArrow) passphraseOptions.changeWordCount('increase');
			if (key.downArrow) passphraseOptions.changeWordCount('decrease');
			if (input === 's') passphraseOptions.changeSeparator();
			if (input.toLowerCase() === 'c' && key.shift)
				passphraseOptions.toggleCapitalization();
			if (input.toLowerCase() === 'n' && key.shift)
				passphraseOptions.toggleNumbers();
		}

		if (mode === 'password') {
			if (key.upArrow) passwordOptions.changeLength('increase');
			if (key.downArrow) passwordOptions.changeLength('decrease');
			if (input.toLowerCase() === 's' && key.shift)
				passwordOptions.toggleSymbols();
			if (input.toLowerCase() === 'n' && key.shift)
				passwordOptions.toggleNumbers();
		}

		if (mode === 'PIN') {
			if (key.upArrow) pinOptions.changeLength('increase');
			if (key.downArrow) pinOptions.changeLength('decrease');
		}
	});
};
