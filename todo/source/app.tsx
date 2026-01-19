import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';

// type Props = {
// 	name: string | undefined;
// };

type Todo = {
	id: number;
	text: string;
	completed: boolean;
};

export default function App() {
	const [todos, setTodos] = useState<Todo[]>([
		{id: 1, text: 'Learn React Ink', completed: false},
		{id: 2, text: 'Build todo CLI', completed: true},
		{id: 3, text: 'Add keyboard navigation', completed: false},
	]);
	const [selectedIndex, setSelectedIndex] = useState(0);

	const updateTodo = () => {
		setTodos(todos =>
			todos.map((todo, index) => {
				if (index === selectedIndex) {
					return {...todo, completed: !todo.completed};
				}

				return todo;
			}),
		);
	};

	const deleteTodo = () => {
		const newTodos = todos.filter((_, index) => index !== selectedIndex);
		setTodos(newTodos);
		setSelectedIndex(prev => Math.min(prev, newTodos.length - 1));
	};

	useInput((input, key) => {
		if (key.upArrow) {
			setSelectedIndex(index =>
				Math.max(0, Math.min(index - 1, todos.length - 1)),
			);
		}

		if (key.downArrow) {
			setSelectedIndex(index =>
				Math.max(0, Math.min(index + 1, todos.length - 1)),
			);
		}

		if (key.return) {
			updateTodo();
		}

		if (input === 'd') {
			deleteTodo();
		}
	});

	return (
		<>
			<Box flexDirection="column">
				<Text>My Todos: </Text>
				{todos.map((todo, index) => (
					<Text
						key={todo.id}
						color={index === selectedIndex ? 'green' : 'gray'}
						dimColor
					>
						{index === selectedIndex ? '> ' : '  '}
						{todo.completed ? '[X]' : '[]'} {todo.text}
					</Text>
				))}
			</Box>
			<Box flexDirection="column" marginTop={1}>
				<Text color={'grey'} dimColor>
					Press 'd' to delete selected todo.
				</Text>
			</Box>
		</>
	);
}
