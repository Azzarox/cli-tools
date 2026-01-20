import React, {useEffect, useState} from 'react';
import {Box, Text, useInput} from 'ink';
import {useTodos} from './hooks/useTodos.js';
import {useFilter} from './hooks/useFilter.js';
import {useKeyboardNavigation} from './hooks/useKeyboardNavigation.js';
import TodoCard from './components/TodoCard.js';
import TodoInput from './components/TodoInput.js';
import ModeStatus from './components/ModeStatus.js';
import Instructions from './components/Instructions.js';

export type Mode = 'view' | 'add';

export default function App() {
	const {todos, updateTodo, addTodo, deleteTodo} = useTodos();

	const [mode, setMode] = useState<Mode>('view');
	const [inputText, setInputText] = useState<string>('');
	const {filterMode, filteredTodos, cycleFilter} = useFilter(todos);
	const {selectedIndex, moveUp, moveDown, resetSelectedIndex} =
		useKeyboardNavigation(filteredTodos);

	const handleUpdateTodo = () => {
		const selectedTodo = filteredTodos[selectedIndex];
		if (!selectedTodo) return;

		updateTodo(selectedTodo.id);
	};

	const handleDeleteTodo = () => {
		const selectedTodo = filteredTodos[selectedIndex];
		if (!selectedTodo) return;

		deleteTodo(selectedTodo.id);
		moveUp();
	};

	const handleAddTodo = () => {
		if (!inputText) return;

		addTodo(inputText);

		setInputText('');
		setMode('view');
	};

	useInput((input, key) => {
		if (mode === 'view') {
			if (key.upArrow) {
				moveUp();
			}

			if (key.downArrow) {
				moveDown();
			}

			if (key.return) {
				handleUpdateTodo();
			}

			if (input === 'd') {
				handleDeleteTodo();
			}

			if (input === 'a') {
				setMode('add');
			}

			if (input === 'f') {
				cycleFilter();
			}
		} else if (mode === 'add') {
			if (input === 'v') {
				setMode('view');
			}

			if (key.return) {
				handleAddTodo();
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
		resetSelectedIndex();
	}, [filterMode]);

	const completedCount = todos.filter(t => t.completed).length;

	return (
		<Box
			flexDirection="column"
			paddingX={1}
			paddingY={1}
			borderColor="cyan"
			borderStyle="round"
		>
			<Box marginBottom={1}>
				<Text color="cyan" bold>
					☑ TODO
				</Text>
			</Box>

			<Box flexDirection="column">
				{filteredTodos.length ? (
					filteredTodos.map((todo, index) => (
						<TodoCard
							todo={todo}
							isSelected={index === selectedIndex}
							mode={mode}
							key={todo.id}
						/>
					))
				) : (
					<Text color="gray" dimColor>
						No {filterMode === 'all' ? '' : filterMode} todos
					</Text>
				)}
			</Box>

			{mode === 'add' && <TodoInput inputText={inputText} />}

			<Box
				marginTop={1}
				borderStyle="single"
				borderTop
				borderBottom={false}
				borderLeft={false}
				borderRight={false}
				borderColor="gray"
				paddingTop={1}
				flexDirection="column"
			>
				<ModeStatus
					mode={mode}
					filterMode={filterMode}
					todoCount={todos.length}
					completedCount={completedCount}
				/>

				<Instructions>
					<Instructions.Text keyPress="↑↓" description="navigate" />
					<Instructions.Text keyPress="⏎" description="toggle" />
					<Instructions.Text keyPress="a" description="add" />
					<Instructions.Text keyPress="d" description="delete" />
					<Instructions.Text keyPress="f" description="filter" />
					<Instructions.Text keyPress="esc" description="cancel" />
				</Instructions>
			</Box>
		</Box>
	);
}
