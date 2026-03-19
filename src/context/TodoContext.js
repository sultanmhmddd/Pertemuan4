import React, { createContext, useReducer, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { todoReducer, initialState } from './TodoReducer';

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, initialState);
  const systemTheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemTheme === 'dark');
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    const loadData = async () => {
      const saved = await AsyncStorage.getItem('@todos');
      if (saved) dispatch({ type: 'RESTORE_TODOS', payload: JSON.parse(saved) });
    };
    loadData();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('@todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch, isDarkMode, toggleTheme }}>
      {children}
    </TodoContext.Provider>
  );
};