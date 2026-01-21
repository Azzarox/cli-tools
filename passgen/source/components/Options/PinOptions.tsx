import React from 'react';
import {Separator, WordCount} from '../../utils/generatePassphrase.js';
import Options, {IOptions} from './Options.js';
import {Text} from 'ink';
import {colors} from '../../theme.js';
import {usePINOptions} from '../../hooks/usePinOptions.js';
import Divider from 'ink-divider';

interface PinOptions extends IOptions {
	options: ReturnType<typeof usePINOptions>;
}

export function PinOptions({options, mode}: PinOptions) {
	return (
		<Options>
			<Options.Mode mode={mode} />
			<Options.Row label="Length">
				<Text color="white" bold>
					{options.length}
				</Text>
				<Text color={colors.yellow}> ↑↓</Text>
			</Options.Row>
		</Options>
	);
}
