import React from 'react';
import {Text, Box} from 'ink';

export default function App() {
	return (
		<Box flexDirection="column" padding={1}>
			<Text color="green" bold>
				🍅 Pomodoro Timer
			</Text>
			<Text color="white">25:00</Text>
			<Text color="gray" dimColor>
				Press 's' to start
			</Text>
		</Box>
	);
}
