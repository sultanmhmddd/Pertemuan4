import { useState } from 'react';

export const useFilter = (todos) => {
  const [filter, setFilter] = useState('All');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true;
  });

  return { filter, setFilter, filteredTodos };
};