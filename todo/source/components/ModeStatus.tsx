import React from 'react';
import {Box, Text} from 'ink';
import {Mode} from '../app.js';
import {FilterMode} from '../hooks/useFilter.js';

type Props = {
	mode: Mode;
	filterMode: FilterMode;
	todoCount: number;
	completedCount: number;
};

const ModeStatus = ({mode, filterMode, todoCount, completedCount}: Props) => {
	const filterColors: Record<FilterMode, string> = {
		all: 'gray',
		active: 'yellow',
		completed: 'green',
	};

	return (
		<Box marginTop={1} gap={2}>
			<Text dimColor>
				<Text color="cyan" bold>
					{mode === 'view' ? '◉' : '◎'}
				</Text>{' '}
				<Text color={mode === 'view' ? 'cyan' : 'magenta'}>
					{mode.toUpperCase()}
				</Text>
			</Text>
			<Text dimColor>
				<Text color={filterColors[filterMode]}>●</Text>{' '}
				<Text color={filterColors[filterMode]}>{filterMode.toUpperCase()}</Text>
			</Text>
			<Text dimColor color="gray">
				{completedCount}/{todoCount} done
			</Text>
		</Box>
	);
};

export default ModeStatus;
