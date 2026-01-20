import React from 'react';
import {Box, Text} from 'ink';
import {OptionRow} from './OptionRow.js';
import {Toggle} from './Toggle.js';
import {colors} from '../theme.js';
import {Separator, WordCount} from '../utils/generatePassphrase.js';

interface OptionsProps {
	wordCount: WordCount;
	separator: Separator;
	capitalize: boolean;
	numbers: boolean;
}

export function Options({wordCount, separator, capitalize, numbers}: OptionsProps) {
	return (
		<Box flexDirection="column" alignItems="flex-start">
			<OptionRow label="Words">
				<Text color="white" bold>{wordCount}</Text>
				<Text color={colors.yellow}> ↑↓</Text>
			</OptionRow>
			<OptionRow label="Separator">
				<Text color="white" bold>{separator === ' ' ? 'space' : separator}</Text>
				<Text color={colors.yellow}> s</Text>
			</OptionRow>
			<OptionRow label="Capitalize">
				<Toggle enabled={capitalize} />
				<Text color={colors.yellow}> C</Text>
			</OptionRow>
			<OptionRow label="Numbers">
				<Toggle enabled={numbers} />
				<Text color={colors.yellow}> N</Text>
			</OptionRow>
		</Box>
	);
}
