import {useInput} from 'ink';

type Props = {
	passphrase: string;
	regeneratePassphrase: () => void;
	changeWordCount: (mode: 'increase' | 'decrease') => void;
	changeSeparator: () => void;
	toggleCapitalization: () => void;
	toggleNumbers: () => void;
	copy: (text: string) => void;
	changeMode: () => void;
};

export const useInputControls = ({
	passphrase,
	regeneratePassphrase,
	changeWordCount,
	changeSeparator,
	toggleCapitalization,
	toggleNumbers,
	copy,
	changeMode,
}: Props) => {
	useInput((input, key) => {
		if (input === 'r') {
			regeneratePassphrase();
		}

		if (key.upArrow) {
			changeWordCount('increase');
		}

		if (key.downArrow) {
			changeWordCount('decrease');
		}

		if (input === 's') {
			changeSeparator();
		}

		if (input === 'c') {
			copy(passphrase);
		}

		if (input.toLowerCase() === 'c' && key.shift) {
			toggleCapitalization();
		}

		if (input.toLowerCase() === 'n' && key.shift) {
			toggleNumbers();
		}

		if (input === 'm') {
			changeMode()
		}
	});
};
