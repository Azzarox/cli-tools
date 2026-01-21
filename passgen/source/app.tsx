import React from 'react';
import {Box, Newline} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

import {Header} from './components/Header.js';
import {Divider} from './components/Divider.js';
import {GeneratedValue} from './components/Passphrase.js';
import {Keybinds} from './components/Keybinds.js';
import {useMode} from './hooks/useMode.js';
import {PassphraseOptions} from './components/Options/PassphraseOptions.js';
import Options from './components/Options/Options.js';
import {usePasswordOptions} from './hooks/usePasswordOptions.js';
import {usePINOptions} from './hooks/usePinOptions.js';
import {useGenerator} from './hooks/useGenerator.js';
import {PasswordOptions} from './components/Options/PasswordOptions.js';
import {PinOptions} from './components/Options/PinOptions.js';

export default function App() {
	const modeHook = useMode();

	const passphraseOptions = usePassphraseOptions();
	const passwordOptions = usePasswordOptions();
	const pinOptions = usePINOptions();

	const generator = useGenerator(
		modeHook.mode,
		passphraseOptions,
		passwordOptions,
		pinOptions,
	);

	const {copy, copied} = useClipboard();

	useInputControls(
		modeHook,
		generator,
		passphraseOptions,
		passwordOptions,
		pinOptions,
		copy,
	);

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

			{modeHook.mode === 'passphrase' && (
				<PassphraseOptions mode={modeHook.mode} options={passphraseOptions} />
			)}
			{modeHook.mode === 'password' && (
				<PasswordOptions mode={modeHook.mode} options={passwordOptions} />
			)}
			{modeHook.mode === 'PIN' && (
				<PinOptions mode={modeHook.mode} options={pinOptions} />
			)}
			
			<Newline />
			<Newline />
			<Divider />
			<Newline />
			<GeneratedValue value={generator.generated} />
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
