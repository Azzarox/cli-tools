import React from 'react';
import {Box, Text} from 'ink';
import {colors} from '../theme.js';

interface KeyHintProps {
	keys: string;
	description: string;
}

export function KeyHint({keys, description}: KeyHintProps) {
	return (
		<Box>
			<Box width={12}>
				<Text color={colors.yellow} bold>
					{keys}
				</Text>
			</Box>
			<Text color={colors.gray}>{description}</Text>
		</Box>
	);
}
