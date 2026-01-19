import React from 'react';
import {Box, Text} from 'ink';
import {Todo} from '../hooks/useTodos.js';

type Props = {
	inputText: string;
};
const TodoInput = ({inputText}: Props) => {
	return (
		<Box marginTop={1}>
			<Text>New todo: {inputText}</Text>
			<Text color="blue" dimColor>
				█
			</Text>
		</Box>
	);
};

export default TodoInput;
