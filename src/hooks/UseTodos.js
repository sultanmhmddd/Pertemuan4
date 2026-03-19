import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

export const useTodos = () => {
  const { todos, dispatch } = useContext(TodoContext);

  return {
    todos,
    addTodo: (text) => {
      if (text.trim()) dispatch({ type: 'ADD_TODO', payload: text });
    },
    toggleTodo: (id) => dispatch({ type: 'TOGGLE_TODO', payload: id }),
    deleteTodo: (id) => dispatch({ type: 'DELETE_TODO', payload: id }),
  };
};