import React from 'react';
import {Box, Text} from 'ink';
import {generatePassphrase} from './utils/generatePassphrase.js';

export default function App() {
	const pass = generatePassphrase(4, '-');
	return (
		<Box
			flexDirection="column"
			borderStyle={'round'}
			borderColor={'greenBright'}
			paddingX={2}
			gap={1}
		>
			<Text underline bold dimColor color={'greenBright'}>Passphrase Generator</Text>
			<Text>
				Your generated passphrase: <Text underline bold dimColor color={'yellowBright'}>{pass}</Text>
			</Text>
		</Box>
	);
}
