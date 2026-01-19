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

	return (
		<Box flexDirection="column" paddingX={1} borderColor='green' borderStyle='round'>
			<Box paddingBottom={1}><Text color="red" dimColor underline bold>My Todos:</Text></Box>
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
				<Text>
					No {filterMode === 'all' ? '' : filterMode.toLowerCase()} todos!
				</Text>
			)}
			{mode === 'add' && <TodoInput inputText={inputText} />}
			<ModeStatus mode={mode} filterMode={filterMode} />

			<Instructions>
				<Instructions.Text keyPress="d" description="Delete selected todo" />
				<Instructions.Text keyPress="a" description="Switch to Add mode" />
				<Instructions.Text keyPress="v" description="Switch to View mode" />
				<Instructions.Text
					keyPress="f"
					description="Switch between filter modes"
				/>
			</Instructions>
		</Box>
	);
}
