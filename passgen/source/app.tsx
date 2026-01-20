import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';
import {generatePassphrase} from './utils/generatePassphrase.js';

export default function App() {
	const [passphrase, setPassphrase] = useState<string>(generatePassphrase());

	useInput((input, key) => {
		if (input === 'r') {
			setPassphrase(generatePassphrase())
		}
	});

	return (
		<Box
			flexDirection="column"
			borderStyle={'round'}
			borderColor={'greenBright'}
			paddingX={2}
			gap={1}
		>
			<Text underline bold dimColor color={'greenBright'}>
				Passphrase Generator
			</Text>
			<Text>
				Your generated passphrase:{' '}
				<Text underline bold dimColor color={'yellowBright'}>
					{passphrase}
				</Text>
			</Text>
			<Text color="green" underline dimColor>
				Instructions:
			</Text>
			<Box flexDirection="column">
				<Text color={'grey'} dimColor>
					Press 'r' to regenerate passphrase.
				</Text>
			</Box>
		</Box>
	);
}
