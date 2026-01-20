import chalk from 'chalk';

export const useValidateArguments = (minutes, mode) => {
	let validMinutes = 25;
	if (typeof minutes === 'number' && minutes > 0 && Number.isInteger(minutes)) {
		validMinutes = minutes;
	} else if (minutes !== 25) {
		console.log(
			chalk.red.bold(
				`\n⚠️  Invalid minutes value: ${minutes}. Must be a positive integer. Using default: 25\n`,
			),
		);
	}

	let validMode = 'work';
	if (mode === 'work' || mode === 'break') {
		validMode = mode;
	} else if (mode !== 'work') {
		console.log(
			chalk.red.bold(
				`\n⚠️  Invalid mode: ${mode}. Must be 'work' or 'break'. Using default: 'work'\n`,
			),
		);
	}
	return {validMode, validMinutes};
};
