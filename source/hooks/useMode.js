import {useState} from 'react';

export const useMode = (initialMode) => {
    const [modeValue, setModeValue] = useState(initialMode);

    const toggleMode = () => {
        setModeValue(current => current === 'work' ? 'break' : 'work');
    };

    return {
        modeValue,
        toggleMode
    };
};