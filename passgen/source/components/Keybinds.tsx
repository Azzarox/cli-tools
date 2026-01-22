import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

interface KeybindsProps {
	copied: boolean;
}

export function Keybinds({copied}: KeybindsProps) {
	if (copied) {
		return <Text color={colors.green}>Copied!</Text>;
	}

	return (
		<>
			<Text>
				<Text color={colors.gray}>[</Text>
				<Text color={colors.yellow}>r</Text>
				<Text color={colors.gray}>] regenerate [</Text>
				<Text color={colors.yellow}>c</Text>
				<Text color={colors.gray}>] copy</Text>
			</Text>
		</>
	);
}
