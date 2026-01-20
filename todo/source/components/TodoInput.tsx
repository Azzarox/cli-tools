import React from 'react';
import {Box, Text} from 'ink';

type Props = {
	inputText: string;
};

const TodoInput = ({inputText}: Props) => {
	return (
		<Box marginTop={1}>
			<Text color="magenta" bold>
				+{' '}
			</Text>
			<Text color="white">{inputText}</Text>
			<Text color="magenta" bold>
				▌
			</Text>
		</Box>
	);
};

export default TodoInput;
