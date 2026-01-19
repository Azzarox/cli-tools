import {useState} from 'react';
import {Todo} from './useTodos.js';

export const useKeyboardNavigation = (filteredTodos: Todo[]) => {
	const [selectedIndex, setSelectedIndex] = useState(0);

	const clampIndex = (index: number) => {
		return Math.max(0, Math.min(index, filteredTodos.length - 1));
	};

	const moveUp = () => {
		setSelectedIndex(prev => clampIndex(prev - 1));
	};

	const moveDown = () => {
		setSelectedIndex(prev => clampIndex(prev + 1));
	};

	const resetSelectedIndex = () => setSelectedIndex(0);

	return {moveUp, moveDown, resetSelectedIndex, selectedIndex};
};
