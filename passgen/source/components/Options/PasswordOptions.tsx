import React from 'react';
import {Separator, WordCount} from '../../utils/generatePassphrase.js';
import Options, {IOptions} from './Options.js';
import {Text} from 'ink';
import {Toggle} from '../Toggle.js';
import {colors} from '../../theme.js';
import {usePasswordOptions} from '../../hooks/usePasswordOptions.js';

interface PasswordOptions extends IOptions {
	options: ReturnType<typeof usePasswordOptions>;
}

export function PasswordOptions({options, mode}: PasswordOptions) {
	return (
		<Options>
			<Options.Mode mode={mode} />
			<Options.Row label="Length">
				<Text color="white" bold>
					{options.lenght}
				</Text>
				<Text color={colors.yellow}> ↑↓</Text>
			</Options.Row>
			<Options.Row label="Symbols">
				<Toggle enabled={options.symbols} />
				<Text color={colors.yellow}> S</Text>
			</Options.Row>
			<Options.Row label="Numbers">
				<Toggle enabled={options.numbers} />
				<Text color={colors.yellow}> N</Text>
			</Options.Row>
		</Options>
	);
}
