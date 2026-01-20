import React from 'react';
import {Box, Text, Newline} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {usePassphrase} from './hooks/usePassphrase.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

import {Toggle} from './components/Toggle.js';
import {OptionRow} from './components/OptionRow.js';
import {colors} from './theme.js';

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
			borderColor={'yellowBright'}
			alignItems="center"
		>
			<Text bold color={colors.cyan}>
				PASSPHRASE GENERATOR
			</Text>
			<Newline />
			<Box flexDirection="column" alignItems="flex-start">
				<OptionRow label="Words">
					<Text color="white" bold>
						{wordCount}
					</Text>
					<Text> </Text>
					<Text color={colors.yellow}>↑↓</Text>
				</OptionRow>
				<OptionRow label="Separator">
					<Text color="white" bold>
						{separator === ' ' ? 'space' : separator}
					</Text>
					<Text> </Text>
					<Text color={colors.yellow}>s</Text>
				</OptionRow>
				<OptionRow label="Capitalize">
					<Toggle enabled={capitalize} />
					<Text> </Text>
					<Text color={colors.yellow}>C</Text>
				</OptionRow>
				<OptionRow label="Numbers">
					<Toggle enabled={numbers} />
					<Text> </Text>
					<Text color={colors.yellow}>N</Text>
				</OptionRow>
			</Box>
			<Newline />
			<Text color={colors.yellow} bold>
				{passphrase}
			</Text>
			<Newline />
			{copied ? (
				<Text color={colors.green}>Copied!</Text>
			) : (
				<Text>
					<Text color={colors.gray}>[</Text>
					<Text color={colors.yellow}>r</Text>
					<Text color={colors.gray}>] regenerate [</Text>
					<Text color={colors.yellow}>c</Text>
					<Text color={colors.gray}>] copy</Text>
				</Text>
			)}
		</Box>
	);
}
