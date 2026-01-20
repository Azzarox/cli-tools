import React from 'react';
import {Text} from 'ink';

export function StatusIndicator({isRunning}) {
	return (
		<Text color={isRunning ? 'green' : 'yellow'} bold>
			{isRunning ? '▶ RUNNING' : '⏸ PAUSED'}
		</Text>
	);
}
