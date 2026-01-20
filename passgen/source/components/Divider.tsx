import React from 'react';
import {Text} from 'ink';
import {colors} from '../theme.js';

export function Divider() {
	return <Text color={colors.cyanDim}>{'─'.repeat(44)}</Text>;
}
