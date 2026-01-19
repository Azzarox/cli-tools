import {useState} from 'react';

export type Todo = {
	id: number;
	text: string;
	completed: boolean;
};

export const useTodos = () => {
	const [todos, setTodos] = useState<Todo[]>([
		{id: 1, text: 'Learn React Ink', completed: false},
		{id: 2, text: 'Build todo CLI', completed: true},
		{id: 3, text: 'Add keyboard navigation', completed: false},
	]);

	const addTodo = (inputText: string) => {
		setTodos(todos => {
			return [...todos, {id: Date.now(), completed: false, text: inputText}];
		});
	};

	const updateTodo = (id: number) => {
		setTodos(todos =>
			todos.map((todo) => {
				if (todo.id === id) {
					return {...todo, completed: !todo.completed};
				}

				return todo;
			}),
		);
	};

	const deleteTodo = (id: number) => {
		setTodos(todos => todos.filter(todo => todo.id !== id));
	};

	return {todos, addTodo, updateTodo, deleteTodo};
};
