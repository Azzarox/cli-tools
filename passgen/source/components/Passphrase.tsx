import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

type Props = {
	value: string;
};

export function GeneratedValue({value}: Props) {
	return (
		<Text color={colors.yellow} bold>
			{value}
		</Text>
	);
}
