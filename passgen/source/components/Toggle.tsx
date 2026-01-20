import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

interface ToggleProps {
	enabled: boolean;
}

export function Toggle({enabled}: ToggleProps) {
	return enabled ? (
		<Text color={colors.green} bold>
			ON{' '}
		</Text>
	) : (
		<Text color={colors.gray}>OFF</Text>
	);
}
