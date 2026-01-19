import React from 'react';
import {Box, Text} from 'ink';
import {Mode} from '../app.js';
import {FilterMode} from '../hooks/useFilter.js';

type Props = {
	mode: Mode;
	filterMode: FilterMode;
};

const ModeStatus = ({mode, filterMode}: Props) => {
	return (
		<Box marginTop={1} flexDirection="column" gap={1}>
			<Text>
				Mode:{' '}
				<Text color={mode === 'view' ? 'green' : 'blue'} dimColor>
					{mode.toUpperCase()}
				</Text>
			</Text>
			<Text>
				Filter Mode:{' '}
				<Text
					color={
						filterMode === 'all'
							? 'grey'
							: filterMode === 'active'
							? 'blue'
							: 'green'
					}
					dimColor
				>
					{filterMode.toUpperCase()}
				</Text>
			</Text>
		</Box>
	);
};

export default ModeStatus;
