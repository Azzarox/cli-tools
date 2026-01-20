import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

interface PassphraseProps {
	value: string;
}

export function Passphrase({value}: PassphraseProps) {
	return (
		<Text color={colors.yellow} bold>
			{value}
		</Text>
	);
}
