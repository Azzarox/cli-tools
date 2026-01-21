import React, {useEffect, useCallback} from 'react';
import {Text, Box, useInput, Newline} from 'ink';
import BigText from 'ink-big-text';
import notifier from 'node-notifier';
import {useValidateArguments} from './hooks/useValidateArguments.js';
import {useMode} from './hooks/useMode.js';
import {useTimer} from './hooks/useTimer.js';
import {ProgressBar} from './components/ProgressBar.js';
import {StatusIndicator} from './components/StatusIndicator.js';
import {calculateProgress} from './utils/progress.js';

const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

export default function App({min = WORK_MINUTES, mode = 'work'}) {
	const {validMinutes, validMode} = useValidateArguments(min, mode);
	const {modeValue, toggleMode} = useMode(validMode);

	const handleTimerComplete = useCallback(() => {
		notifier.notify({
			title: '🍅 Pomodoro Timer',
			message:
				modeValue === 'work'
					? '✅ Work session complete! Time for a break.'
					: '☕ Break over! Back to work.',
			sound: true,
			icon: '🍅',
		});
		toggleMode();
	}, [toggleMode]);

	const timer = useTimer(validMinutes, handleTimerComplete);
	const initialMinutes = modeValue === 'work' ? validMinutes : BREAK_MINUTES;

	useEffect(() => {
		const newMinutes = modeValue === 'work' ? validMinutes : BREAK_MINUTES;
		timer.reset(newMinutes);
	}, [modeValue]);

	useInput(input => {
		if (input === 's') timer.toggle();
		if (input === 'r') {
			const resetMinutes = modeValue === 'work' ? validMinutes : BREAK_MINUTES;
			timer.reset(resetMinutes);
		}
		if (input === 'm') toggleMode();
		if (input === 'q') process.exit(0);
	});

	const timerText = `${timer.minutes.toString().padStart(2, '0')}:${timer.seconds.toString().padStart(2, '0')}`;
	const progressPercent = calculateProgress(initialMinutes, timer.minutes, timer.seconds);

	const isWork = modeValue === 'work';
	const accentColor = isWork ? 'red' : 'cyan';
	const timerColors = timer.isStarted
		? isWork ? ['red', 'yellow'] : ['cyan', 'green']
		: ['gray', 'white'];

	return (
		<Box flexDirection="column" paddingTop={1}>
			<Box flexDirection="column" alignItems="center" paddingBottom={1}>
				<Text color={accentColor} bold>
					🍅 POMODORO TIMER 🍅
				</Text>
				<Newline />
				<StatusIndicator isRunning={timer.isStarted} />
				<BigText colors={timerColors} text={timerText} font="block" />
				<ProgressBar percent={progressPercent} width={30} color={accentColor} />
				<Newline />
				<Text color={accentColor} bold>
					{isWork ? '💼 WORK SESSION' : '☕ BREAK TIME'}
				</Text>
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
				<Text color="gray" dimColor>
					Press 'q' to quit.
				</Text>
			</Box>
		</Box>
	);
}
