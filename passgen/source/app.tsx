import React from 'react';
import {Box, Newline} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {usePassphrase} from './hooks/usePassphrase.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

import {Header} from './components/Header.js';
import {Divider} from './components/Divider.js';
import {Options} from './components/Options.js';
import {Passphrase} from './components/Passphrase.js';
import {Keybinds} from './components/Keybinds.js';

export default function App() {
	const {
		wordCount,
		separator,
		capitalize,
		numbers,
		toggleCapitalization,
		toggleNumbers,
		changeSeparator,
		changeWordCount,
	} = usePassphraseOptions();

	const {passphrase, regeneratePassphrase} = usePassphrase({
		wordCount,
		separator,
		capitalize,
		numbers,
	});

	const {copy, copied} = useClipboard();

	useInputControls({
		passphrase,
		regeneratePassphrase,
		changeWordCount,
		changeSeparator,
		toggleCapitalization,
		toggleNumbers,
		copy,
	});

	return (
		<Box
			width={50}
			flexDirection="column"
			paddingX={2}
			paddingY={1}
			borderStyle="round"
			borderColor="yellowBright"
			alignItems="center"
		>
			<Header title="PASSPHRASE GENERATOR" />
			<Newline />
			<Options
				wordCount={wordCount}
				separator={separator}
				capitalize={capitalize}
				numbers={numbers}
			/>
			<Newline />
			<Divider />
			<Newline />
			<Passphrase value={passphrase} />
			<Newline />
			<Keybinds copied={copied} />
		</Box>
	);
}
