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

type Mode = 'view' | 'add';

export default function App() {
	const [todos, setTodos] = useState<Todo[]>([
		{id: 1, text: 'Learn React Ink', completed: false},
		{id: 2, text: 'Build todo CLI', completed: true},
		{id: 3, text: 'Add keyboard navigation', completed: false},
	]);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [mode, setMode] = useState<Mode>('view');
	const [inputText, setInputText] = useState<string>('');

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

	const addTodo = () => {
		const id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;

		setTodos(todos => {
			return inputText
				? [...todos, {id, completed: false, text: inputText}]
				: [...todos];
		});

		setInputText('');
		setMode('view');
	};

	useInput((input, key) => {
		if (mode === 'view') {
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

			if (input === 'a') {
				setMode('add');
			}
		} else if (mode === 'add') {
			if (input === 'v') {
				setMode('view');
			}

			if (key.return) {
				addTodo();
			} else if (key.escape) {
				setMode('view');
				setInputText('');
			} else if (key.backspace) {
				setInputText(text => text.slice(0, -1));
			} else if (input) {
				setInputText(text => text + input);
			}
		}
	});

	return (
		<>
			<Box flexDirection="column">
				<Text>My Todos: </Text>
				{todos.map((todo, index) => (
					<Text
						key={todo.id}
						color={
							index === selectedIndex
								? mode === 'view'
									? 'green'
									: 'blue'
								: 'grey'
						}
						dimColor
					>
						{index === selectedIndex ? '> ' : '  '}
						{todo.completed ? '[X]' : '[]'} {todo.text}
					</Text>
				))}
			</Box>
			{mode === 'add' && (
				<Box marginTop={1}>
					<Text>New todo: {inputText}</Text>
					<Text color="blue" dimColor>
						█
					</Text>
				</Box>
			)}
			<Box marginTop={1}>
				<Text>
					Mode:{' '}
					<Text color={mode === 'view' ? 'green' : 'blue'} dimColor>
						{mode.toUpperCase()}
					</Text>
				</Text>
			</Box>
			<Box flexDirection="column" marginTop={1}>
				<Text color={'grey'} dimColor>
					Press 'd' to delete selected todo.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'a' to switch to 'Add' mode.
				</Text>
				<Text color={'grey'} dimColor>
					Press 'v' to switch to 'View' mode.
				</Text>
			</Box>
		</>
	);
}
