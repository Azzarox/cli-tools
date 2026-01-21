export function calculateProgress(initialMinutes, currentMinutes, currentSeconds) {
	const totalSeconds = initialMinutes * 60;
	const remainingSeconds = currentMinutes * 60 + currentSeconds;
	return Math.max(0, Math.min(100, Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100)));
}
