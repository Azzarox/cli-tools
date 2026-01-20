import {useState, useEffect} from 'react';

export const useTimer = (initialMinutes, onComplete) => {
    const [isStarted, setIsStarted] = useState(false);
    const [minutes, setMinutes] = useState(initialMinutes);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        if (!isStarted) return;

        const interval = setInterval(() => {
            if (seconds > 0) {
                setSeconds(s => s - 1);
            } else if (minutes > 0) {
                setMinutes(m => m - 1);
                setSeconds(59);
            } else if (minutes === 0 && seconds === 0) {
                setIsStarted(false);
                onComplete();  
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [isStarted, minutes, seconds, onComplete]);

    const toggle = () => setIsStarted(value => !value);
    
    const reset = (newMinutes) => {
        setMinutes(newMinutes);
        setSeconds(0);
        setIsStarted(false);
    };

    return { isStarted, minutes, seconds, toggle, reset };
};