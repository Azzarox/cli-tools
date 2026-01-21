import React from 'react';
import {Separator, WordCount} from '../../utils/generatePassphrase.js';
import Options, {IOptions} from './Options.js';
import {Text} from 'ink';
import {Toggle} from '../Toggle.js';
import {colors} from '../../theme.js';
import {usePassphraseOptions} from '../../hooks/usePassphraseOptions.js';

interface PassphraseOptions extends IOptions {
	options: ReturnType<typeof usePassphraseOptions>;
}

export function PassphraseOptions({options, mode}: PassphraseOptions) {
	return (
		<Options>
			<Options.Mode mode={mode} />
			<Options.Row label="Words">
				<Text color="white" bold>
					{options.wordCount}
				</Text>
				<Text color={colors.yellow}> ↑↓</Text>
			</Options.Row>
			<Options.Row label="Separator">
				<Text color="white" bold>
					{options.separator === ' ' ? 'space' : options.separator}
				</Text>
				<Text color={colors.yellow}> s</Text>
			</Options.Row>
			<Options.Row label="Capitalize">
				<Toggle enabled={options.capitalize} />
				<Text color={colors.yellow}> C</Text>
			</Options.Row>
			<Options.Row label="Numbers">
				<Toggle enabled={options.numbers} />
				<Text color={colors.yellow}> N</Text>
			</Options.Row>
		</Options>
	);
}
