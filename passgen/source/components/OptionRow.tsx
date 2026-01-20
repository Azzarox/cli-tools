import React from 'react';
import {Box, Text} from 'ink';
import {colors} from '../theme.js';

interface OptionRowProps {
	label: string;
	children: React.ReactNode;
}

export function OptionRow({label, children}: OptionRowProps) {
	return (
		<Box>
			<Box width={14}>
				<Text color={colors.gray}>{label}</Text>
			</Box>
			{children}
		</Box>
	);
}
