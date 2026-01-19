import {useState} from 'react';
import {Todo} from './useTodos.js';

export type FilterMode = 'all' | 'active' | 'completed';

export const useFilter = (todos: Todo[]) => {
	const [filterMode, setFilterMode] = useState<FilterMode>('all');

	const cycleFilter = () =>
		setFilterMode(current => {
			if (current === 'all') return 'active';
			if (current === 'active') return 'completed';
			return 'all';
		});

	const filteredTodos =
		filterMode === 'all'
			? todos
			: filterMode === 'active'
			? todos.filter(todo => !todo.completed)
			: todos.filter(todo => todo.completed);

	return {filterMode, filteredTodos, cycleFilter};
};
