import React from 'react';
import {Box, Newline, Text} from 'ink';

import {usePassphraseOptions} from './hooks/usePassphraseOptions.js';
import {usePassphrase} from './hooks/usePassphrase.js';
import {useClipboard} from './hooks/useClipboard.js';
import {useInputControls} from './hooks/useInputControls.js';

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
			borderStyle={'round'}
			borderColor={'#12ddf4'}
			paddingX={2}
			gap={1}
		>
			<Text underline bold dimColor color={'#12ddf4'}>
				Passphrase Generator
			</Text>
			<Box flexDirection="column" rowGap={1}>
				<Text underline color="#12ddf4" dimColor>
					Options:
				</Text>
				<Box flexDirection="column">
					<Text>
						Word Count:{' '}
						<Text underline bold dimColor color={'yellowBright'}>
							{wordCount}
						</Text>
					</Text>
					<Text>
						Separator:{' '}
						<Text underline bold dimColor color={'yellowBright'}>
							{separator}
						</Text>
					</Text>
					<Text>
						Capitalize:{' '}
						<Text underline bold dimColor color={'yellowBright'}>
							{capitalize ? 'true' : 'false'}
						</Text>
					</Text>
					<Text>
						Numbers:{' '}
						<Text underline bold dimColor color={'yellowBright'}>
							{numbers ? 'true' : 'false'}
						</Text>
					</Text>
				</Box>
			</Box>
			<Text>
				Your generated passphrase:{' '}
				<Text underline bold dimColor color={'yellowBright'}>
					{passphrase}
				</Text>
				<Newline />
				{copied && (
					<>
						<Text color={'green'} bold>
							✓ Copied to clipboard
						</Text>
					</>
				)}
				<Newline />
				<Text color={'grey'} dimColor>
					Press 'c' to copy to clipboard.
				</Text>
			</Text>
			<Text color="#12ddf4" underline dimColor>
				Instructions:
			</Text>
			<Box flexDirection="column">
				<Text color={'grey'} dimColor>
					Press 'up' or 'down' arrows to change passphrase length.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'r' to regenerate passphrase.
				</Text>
				<Text color={'grey'} dimColor>
					Press 's' to cycle through separators.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'Shift + C' to toggle capitalization of passphrase.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'Shift + N' to toggle numbers to passphrase.
				</Text>
			</Box>
		</Box>
	);
}
