import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): [T] {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // Set up the timeout to update the value
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Clean up the timeout if the value changes before the delay finishes
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    // Returning as an array to match the API of the 'use-debounce' library
    return [debouncedValue];
}