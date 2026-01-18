import React, {useState, useEffect} from 'react';
import {Text, Box, useInput, Newline} from 'ink';
import BigText from 'ink-big-text';
import {useValidateArguments} from './hooks/useValidateArguments.js';

const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

export default function App({min = WORK_MINUTES, mode = 'work'}) {
	const {validMinutes, validMode} = useValidateArguments(min, mode);

	const [isStarted, setIsStarted] = useState(false);
	const [minutes, setMinutes] = useState(validMinutes);
	const [seconds, setSeconds] = useState(0);
	const [modeValue, setModeValue] = useState(validMode);

	const reset = () => {
		setMinutes(validMinutes);
		setSeconds(0);
		setIsStarted(false);
	};

	const toggleModes = () => {
		if (modeValue === 'work') {
			setModeValue('break');
			setMinutes(BREAK_MINUTES); 
		} else {
			setModeValue('work');
			setMinutes(validMinutes);
		}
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

		if (input === 'm') {
			toggleModes();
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
					setMinutes(BREAK_MINUTES);
					setSeconds(0);
					setIsStarted(false);
				} else {
					setModeValue('work');
					setMinutes(validMinutes);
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
					Press 'm' to toggle between modes.
				</Text>
				<Text color="gray" dimColor>
					Press 'r' to reset.
				</Text>
			</Box>
		</Box>
	);
}
