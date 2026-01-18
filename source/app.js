import React, {useState, useEffect} from 'react';
import {Text, Box, useInput} from 'ink';

export default function App({ min = 25}) {
	const [isStarted, setIsStarted] = useState(false);
	const [minutes, setMinutes] = useState(min);
	const [seconds, setSeconds] = useState(0);

	useInput((input, key) => {
		if (input === 's') {
			setIsStarted(value => !value);
		}
	});

	useEffect(() => {
		if (!isStarted) return;
		const interval = setInterval(() => {
			if (seconds > 0) {
				setSeconds(seconds => seconds - 1);
			} else if (minutes > 0) {
				setMinutes(minutes => minutes - 1);
				setSeconds(59);
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [isStarted, minutes, seconds]);

	return (
		<Box flexDirection="column" padding={1}>
			<Text color="green" bold>
				🍅 Pomodoro Timer
			</Text>
			<Text color="white">
				{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
			</Text>
			<Text color="gray" dimColor>
				Press 's' to toggle start/stop.
			</Text>
		</Box>
	);
}
