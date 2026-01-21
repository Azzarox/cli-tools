import React from 'react';
import {Text} from 'ink';

export function ProgressBar({percent, width = 30, color = 'green'}) {
	const safePercent = Math.max(0, Math.min(100, percent));
	const filled = Math.max(0, Math.min(width, Math.round((safePercent / 100) * width)));
	const empty = width - filled;

	return (
		<Text>
			<Text color={color}>{'█'.repeat(filled)}</Text>
			<Text color="gray">{'░'.repeat(empty)}</Text>
			<Text color="white"> {Math.round(safePercent)}%</Text>
		</Text>
	);
}
