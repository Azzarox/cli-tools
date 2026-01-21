import React from 'react';
import {Separator, WordCount} from '../../utils/generatePassphrase.js';
import Options, {IOptions} from './Options.js';
import {Text} from 'ink';
import {Toggle} from '../Toggle.js';
import {colors} from '../../theme.js';

interface PassphraseOptions extends IOptions {
	wordCount: WordCount;
	separator: Separator;
	capitalize: boolean;
	numbers: boolean;
}

export function PassphraseOptions({
	wordCount,
	separator,
	capitalize,
	numbers,
	mode,
}: PassphraseOptions) {
	return (
		<Options>
			<Options.Mode mode={mode} />
			<Options.Row label="Words">
				<Text color="white" bold>
					{wordCount}
				</Text>
				<Text color={colors.yellow}> ↑↓</Text>
			</Options.Row>
			<Options.Row label="Separator">
				<Text color="white" bold>
					{separator === ' ' ? 'space' : separator}
				</Text>
				<Text color={colors.yellow}> s</Text>
			</Options.Row>
			<Options.Row label="Capitalize">
				<Toggle enabled={capitalize} />
				<Text color={colors.yellow}> C</Text>
			</Options.Row>
			<Options.Row label="Numbers">
				<Toggle enabled={numbers} />
				<Text color={colors.yellow}> N</Text>
			</Options.Row>
		</Options>
	);
}
