import React, {useState, useEffect} from 'react';
import {Text, Box, useInput, Newline} from 'ink';
import BigText from 'ink-big-text';

export default function App({min = 25, mode = 'work'}) {
	const [isStarted, setIsStarted] = useState(false);
	const [minutes, setMinutes] = useState(min);
	const [seconds, setSeconds] = useState(0);
	const [modeValue, setModeValue] = useState(mode);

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

			if (minutes === 0 && seconds === 0) {
				if (modeValue === 'work') {
					setModeValue('break');
					setMinutes(5);
					setSeconds(0);
					setIsStarted(false);
				} else {
					setModeValue('work');
					setMinutes(min);
					setSeconds(0);
					setIsStarted(false);
				}
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [isStarted, minutes, seconds, modeValue]);

	return (
		<Box
			flexDirection="column"
			// borderStyle={'round'}
			// borderColor={'green'}
			paddingTop={1}
		>
			<Box flexDirection="column" alignItems="center" paddingBottom={2}>
				<Text color="green" bold>
					🍅 Pomodoro Timer 🍅
				</Text>
				<Newline />
				<Text color={modeValue === 'work' ? 'red' : 'blue'} bold>
					Mode: {modeValue.toUpperCase()}
				</Text>
				<BigText
					colors={
						isStarted
							? modeValue === 'work'
								? ['white', 'green']
								: ['white', 'green']
							: modeValue === 'work'
							? ['#FFA500', 'white']
							: ['blue', 'white']
					}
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
