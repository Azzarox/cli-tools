import React, {useEffect, useState} from 'react';
import {Box, Text, useInput} from 'ink';

type Todo = {
	id: number;
	text: string;
	completed: boolean;
};

type Mode = 'view' | 'add';
type FilterMode = 'all' | 'active' | 'completed';

export default function App() {
	const [todos, setTodos] = useState<Todo[]>([
		{id: 1, text: 'Learn React Ink', completed: false},
		{id: 2, text: 'Build todo CLI', completed: true},
		{id: 3, text: 'Add keyboard navigation', completed: false},
	]);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [mode, setMode] = useState<Mode>('view');
	const [filterMode, setFilterMode] = useState<FilterMode>('all');
	const [inputText, setInputText] = useState<string>('');

	const filteredTodos = (() => {
		if (filterMode === 'all') return todos;
		if (filterMode === 'active') return todos.filter(todo => !todo.completed);
		if (filterMode === 'completed') return todos.filter(todo => todo.completed);
		return todos;
	})();

	const updateTodo = () => {
		const selectedTodo = filteredTodos[selectedIndex];
		if (!selectedTodo) return;

		setTodos(todos =>
			todos.map((todo, index) => {
				if (todo.id === selectedTodo.id) {
					return {...todo, completed: !todo.completed};
				}

				return todo;
			}),
		);
	};

	const deleteTodo = () => {
		const selectedTodo = filteredTodos[selectedIndex];
		if (!selectedTodo) return;

		setTodos(todos => todos.filter(todo => todo.id !== selectedTodo.id));
		setSelectedIndex(prev => Math.max(0, prev - 1));
	};

	const addTodo = () => {
		setTodos(todos => {
			return inputText
				? [...todos, {id: Date.now(), completed: false, text: inputText}]
				: [...todos];
		});

		setInputText('');
		setMode('view');
	};

	useInput((input, key) => {
		if (mode === 'view') {
			if (key.upArrow) {
				setSelectedIndex(index =>
					Math.max(0, Math.min(index - 1, filteredTodos.length - 1)),
				);
			}

			if (key.downArrow) {
				setSelectedIndex(index =>
					Math.max(0, Math.min(index + 1, filteredTodos.length - 1)),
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

			if (input === 'f') {
				setFilterMode(current => {
					if (current === 'all') return 'active';
					if (current === 'active') return 'completed';
					return 'all';
				});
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

	useEffect(() => {
		setSelectedIndex(0);
	}, [filterMode]);

	return (
		<>
			<Box flexDirection="column">
				<Text>My Todos: </Text>
				{filteredTodos.length ? (
					filteredTodos.map((todo, index) => (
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
					))
				) : (
					<Text>No {filterMode === 'all' ? '' : filterMode.toLowerCase()} todos!</Text>
				)}
			</Box>
			{mode === 'add' && (
				<Box marginTop={1}>
					<Text>New todo: {inputText}</Text>
					<Text color="blue" dimColor>
						█
					</Text>
				</Box>
			)}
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
				<Text color={'grey'} dimColor>
					Press 'f' to switch to between the filter modes - 'All', 'Active',
					'Completed'.
				</Text>
			</Box>
		</>
	);
}
