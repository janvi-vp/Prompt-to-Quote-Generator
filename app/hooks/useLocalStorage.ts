import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setIsLoading(true);
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      setError(`Failed to load ${key}`);
    } finally {
      setIsLoading(false);
    }
  }, [key]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        
        if (valueToStore !== null && valueToStore !== undefined) {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
        setError(null);
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
        setError(`Failed to save ${key}`);
      }
    },
    [key, storedValue]
  );

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
      setError(null);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      setError(`Failed to remove ${key}`);
    }
  }, [key, initialValue]);

  return { storedValue, setValue, removeValue, isLoading, error };
}
