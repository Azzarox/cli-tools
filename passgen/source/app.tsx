import React, {useState} from 'react';
import {Box, Newline, Text, useInput} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {usePassphrase} from './hooks/usePassphrase.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

import {Header} from './components/Header.js';
import {Divider} from './components/Divider.js';
import {Passphrase} from './components/Passphrase.js';
import {Keybinds} from './components/Keybinds.js';
import {generatePassword} from './utils/generatePassword.js';
import {generatePIN} from './utils/generatePIN.js';
import {useMode} from './hooks/useMode.js';
import {PassphraseOptions} from './components/Options/PassphraseOptions.js';
import {colors} from './theme.js';
import Options from './components/Options/Options.js';
import {usePasswordOptions} from './hooks/usePasswordOptions.js';
import {usePINOptions} from './hooks/usePinOptions.js';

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

	const passwordOptions = usePasswordOptions();
	const pinOptions = usePINOptions();

	const {passphrase, regeneratePassphrase} = usePassphrase({
		wordCount,
		separator,
		capitalize,
		numbers,
	});

	const {copy, copied} = useClipboard();

	const {mode, changeMode} = useMode();

	useInputControls({
		passphrase,
		regeneratePassphrase,
		changeWordCount,
		changeSeparator,
		toggleCapitalization,
		toggleNumbers,
		copy,
		changeMode,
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

			{mode === 'passphrase' && (
				<PassphraseOptions
					mode={mode}
					wordCount={wordCount}
					separator={separator}
					capitalize={capitalize}
					numbers={numbers}
				/>
			)}
			{mode === 'password' && (
				<>
					<Options>
						<Options.Mode mode={mode} />
					</Options>
				</>
			)}
			{mode === 'PIN' && (
				<Options>
					<Options.Mode mode={mode} />
				</Options>
			)}
			<Newline></Newline>
			<Newline />
			<Divider />
			<Newline />
			<Passphrase value={passphrase} />
			<Newline />
			<Keybinds copied={copied} />
		</Box>
	);
}

// export const Test = () => {
// 	const pass = generatePassword(38, true, true);
// 	const pin = generatePIN();

// 	return (
// 		<>
// 			<Text>{pass}</Text>
// 			<Text>{pin}</Text>
// 		</>
// 	);
// };
