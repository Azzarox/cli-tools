import React, {useState, useEffect} from 'react';
import {Text, Box, useInput} from 'ink';
import BigText from 'ink-big-text';

export default function App({min = 25}) {
	const [isStarted, setIsStarted] = useState(false);
	const [minutes, setMinutes] = useState(min);
	const [seconds, setSeconds] = useState(0);

	const reset = () => {
		setMinutes(min);
		setSeconds(0);
		setIsStarted(false);
	};

	useInput((input, key) => {
		if (input === 's') {
			setIsStarted(value => !value);
		}

		if (input === 'r') {
			reset();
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
		<Box
			flexDirection="column"
			// borderStyle={'round'}
			// borderColor={'green'}
			paddingTop={1}
		>
			<Box flexDirection="column" alignItems="center" paddingBottom={2}>
				<Text color="green" bold>
					🍅 Pomodoro Timer
				</Text>
				<BigText
					colors={['white', 'green']}
					text={`${minutes.toString().padStart(2, '0')}:${seconds
						.toString()
						.padStart(2, '0')}`}
					font="block"
				></BigText>
			</Box>
			<Box flexDirection="column" alignItems="flex-start">
				<Text color="gray" dimColor>
					Press 's' to toggle start/stop.
				</Text>
				<Text color="gray" dimColor>
					Press 'r' to reset.
				</Text>
			</Box>
		</Box>
	);
}
