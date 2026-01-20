import React, {useEffect, useState} from 'react';
import {Box, Text, useInput} from 'ink';
import {
	generatePassphrase,
	Separator,
	SEPARATORS,
	WordCount,
} from './utils/generatePassphrase.js';

export default function App() {
	const [wordCount, setWordCount] = useState<WordCount>(4);
	const [separator, setSeparator] = useState<Separator>('-');
	const [passphrase, setPassphrase] = useState<string>(
		generatePassphrase(wordCount, separator),
	);

	const cycleSeparator = () => {
		setSeparator(current => {
			const currentIndex = SEPARATORS.indexOf(current);
			const nextIndex = (currentIndex + 1) % SEPARATORS.length;
			const nextSeparator = SEPARATORS[nextIndex];
			if (!nextSeparator) {
				return SEPARATORS[0];
			}
			return nextSeparator;
		});
	};

	useEffect(() => {
		setPassphrase(generatePassphrase(wordCount, separator));
	}, [wordCount, separator]);

	useInput((input, key) => {
		if (input === 'r') {
			setPassphrase(generatePassphrase(wordCount, separator));
		}

		if (key.upArrow) {
			setWordCount(
				currentWordCount => Math.min(9, currentWordCount + 1) as WordCount,
			);
		}

		if (key.downArrow) {
			setWordCount(
				currentWordCount => Math.max(3, currentWordCount - 1) as WordCount,
			);
		}

		if (input === 's') {
			cycleSeparator();
		}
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
				</Box>
			</Box>

			<Text>
				Your generated passphrase:{' '}
				<Text underline bold dimColor color={'yellowBright'}>
					{passphrase}
				</Text>
			</Text>
			<Text color="#12ddf4" underline dimColor>
				Instructions:
			</Text>
			<Box flexDirection="column">
				<Text color={'grey'} dimColor>
					Press 'r' to regenerate passphrase.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'up' or 'down' arrows to change passphrase length.
				</Text>
				<Text color={'grey'} dimColor>
					Press 's' to cycle through separators.
				</Text>
			</Box>
		</Box>
	);
}
