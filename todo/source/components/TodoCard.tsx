import React from 'react';
import {Text} from 'ink'; 
import {Todo} from '../hooks/useTodos.js';

type Props = {
    todo: Todo;
    isSelected: boolean;  
    mode: 'view' | 'add'; 
};

const TodoCard = ({todo, isSelected, mode}: Props) => {
    return (
        <Text
            color={isSelected ? (mode === 'view' ? 'green' : 'blue') : 'grey'}
            dimColor
        >
            {isSelected ? '> ' : '  '}
            {todo.completed ? '[X]' : '[]'} {todo.text}
        </Text>
    );
};

export default TodoCard;