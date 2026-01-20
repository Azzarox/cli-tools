import React from 'react';
import {Box, Text} from 'ink';
import {Todo} from '../hooks/useTodos.js';

type Props = {
	todo: Todo;
	isSelected: boolean;
	mode: 'view' | 'add';
};

const TodoCard = ({todo, isSelected, mode}: Props) => {
	const checkbox = todo.completed ? '✓' : '○';
	const checkboxColor = todo.completed ? 'green' : 'gray';

	return (
		<Box>
			<Text color={isSelected ? 'cyan' : 'gray'}>
				{isSelected ? '❯ ' : '  '}
			</Text>
			<Text color={checkboxColor} bold={todo.completed}>
				{checkbox}
			</Text>
			<Text
				color={isSelected ? 'white' : 'gray'}
				dimColor={!isSelected}
				strikethrough={todo.completed}
			>
				{' '}
				{todo.text}
			</Text>
		</Box>
	);
};

export default TodoCard;