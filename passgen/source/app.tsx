import React, {useEffect, useState} from 'react';
import {Box, Newline, Text, useInput} from 'ink';
import {
	generatePassphrase,
	Separator,
	SEPARATORS,
	WordCount,
} from './utils/generatePassphrase.js';
import clipboard from 'clipboardy';

export default function App() {
	const [wordCount, setWordCount] = useState<WordCount>(4);
	const [separator, setSeparator] = useState<Separator>('-');
	const [capitalize, setCapitalize] = useState<boolean>(false);
	const [numbers, setNumbers] = useState<boolean>(false);
	const [passphrase, setPassphrase] = useState<string>(
		generatePassphrase(wordCount, separator, capitalize, numbers),
	);

	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;

		const timer = setTimeout(() => setCopied(false), 5000);
		return () => clearTimeout(timer);
	}, [copied]);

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
		setPassphrase(generatePassphrase(wordCount, separator, capitalize, numbers));
	}, [wordCount, separator, capitalize, numbers]);

	useInput((input, key) => {
		if (input === 'r') {
			setPassphrase(generatePassphrase(wordCount, separator, capitalize, numbers));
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

		if (input === 'c') {
			clipboard.write(passphrase);
			setCopied(true);
		}

		if (input.toLowerCase() === 'c' && key.shift) {
			setCapitalize(current => !current);
		}

		if (input.toLowerCase() === 'n' && key.shift) {
			setNumbers(current => !current);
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
