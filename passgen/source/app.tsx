import React from 'react';
import {Box, Text} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {usePassphrase} from './hooks/usePassphrase.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

import {Divider} from './components/Divider.js';
import {Toggle} from './components/Toggle.js';
import {KeyHint} from './components/KeyHint.js';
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
			flexDirection="column"
			borderStyle="round"
			borderColor={colors.cyan}
			paddingX={2}
			paddingY={1}
		>
			<Box justifyContent="center" marginBottom={1}>
				<Text color={colors.cyan} bold>
					{'◆ '}PASSPHRASE GENERATOR{' ◆'}
				</Text>
			</Box>

			<Divider />

			<Box flexDirection="column" marginY={1}>
				<Box marginBottom={1}>
					<Text color={colors.cyan} bold>OPTIONS</Text>
				</Box>
				<Box flexDirection="column" gap={0}>
					<OptionRow label="Words">
						<Text color="white" bold>{wordCount}</Text>
						<Text color={colors.gray}> (use ↑↓)</Text>
					</OptionRow>
					<OptionRow label="Separator">
						<Text color="white" bold>
							{separator === ' ' ? '␣' : separator}
						</Text>
						<Text color={colors.gray}> (press s)</Text>
					</OptionRow>
					<OptionRow label="Capitalize">
						<Toggle enabled={capitalize} />
					</OptionRow>
					<OptionRow label="Numbers">
						<Toggle enabled={numbers} />
					</OptionRow>
				</Box>
			</Box>

			<Divider />

			<Box flexDirection="column" marginY={1}>
				<Box marginBottom={1}>
					<Text color={colors.cyan} bold>YOUR PASSPHRASE</Text>
				</Box>
				<Box
					borderStyle="single"
					borderColor={colors.cyanDim}
					paddingX={2}
					paddingY={0}
					justifyContent="center"
				>
					<Text color={colors.yellow} bold>
						{passphrase}
					</Text>
				</Box>
				<Box marginTop={1} justifyContent="center">
					{copied ? (
						<Text color={colors.green} bold>✓ Copied to clipboard!</Text>
					) : (
						<Text color={colors.gray}>Press <Text color={colors.yellow} bold>c</Text> to copy</Text>
					)}
				</Box>
			</Box>

			<Divider />

			<Box flexDirection="column" marginTop={1}>
				<Box marginBottom={1}>
					<Text color={colors.cyan} bold>SHORTCUTS</Text>
				</Box>
				<Box flexDirection="column">
					<KeyHint keys="↑ / ↓" description="Change word count" />
					<KeyHint keys="r" description="Regenerate" />
					<KeyHint keys="s" description="Cycle separator" />
					<KeyHint keys="C" description="Toggle capitalize" />
					<KeyHint keys="N" description="Toggle numbers" />
					<KeyHint keys="c" description="Copy to clipboard" />
				</Box>
			</Box>
		</Box>
	);
}
