import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';
import { GenerationMode } from '../hooks/useMode.js';

interface HeaderProps {
	title: string;
	mode: GenerationMode
}

export function Header({title, mode}: HeaderProps) {
	return (
		<Text bold color={colors.cyan}>
			{mode.toUpperCase()}{title}
		</Text>
	);
}
