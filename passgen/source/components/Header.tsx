import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

interface HeaderProps {
	title: string;
}

export function Header({title}: HeaderProps) {
	return (
		<Text bold color={colors.cyan}>
			{title}
		</Text>
	);
}
