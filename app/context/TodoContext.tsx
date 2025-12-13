import React, { createContext, useContext, useState } from 'react';

export type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
};

export type TodoList = {
  id: string;
  name: string;
  items: TodoItem[];
};

type TodoContextType = {
  lists: TodoList[];
  addList: (name: string) => void;
  deleteList: (id: string) => void;
  renameList: (id: string, name: string) => void;
  toggleItem: (listId: string, itemId: string) => void;
  getList: (id: string) => TodoList | undefined;
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

const initialLists: TodoList[] = [
  {
    id: '1',
    name: 'Shopping',
    items: [
      { id: '1-1', title: 'Milk', completed: true },
      { id: '1-2', title: 'Bread', completed: true },
      { id: '1-3', title: 'Eggs', completed: false },
      { id: '1-4', title: 'Cheese', completed: false },
      { id: '1-5', title: 'Butter', completed: true },
      { id: '1-6', title: 'Yogurt', completed: false },
      { id: '1-7', title: 'Juice', completed: false },
      { id: '1-8', title: 'Coffee', completed: false },
      { id: '1-9', title: 'Tea', completed: false },
      { id: '1-10', title: 'Honey', completed: false },
    ],
  },
  {
    id: '2',
    name: 'Work',
    items: [
      { id: '2-1', title: 'Email clients', completed: true },
      { id: '2-2', title: 'Review PR', completed: true },
      { id: '2-3', title: 'Meeting at 2pm', completed: false },
      { id: '2-4', title: 'Update docs', completed: false },
    ],
  },
  {
    id: '3',
    name: 'Home',
    items: [
      { id: '3-1', title: 'Clean kitchen', completed: true },
      { id: '3-2', title: 'Laundry', completed: false },
    ],
  },
];

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lists, setLists] = useState<TodoList[]>(initialLists);

  const addList = (name: string) => {
    const newList: TodoList = { id: Date.now().toString(), name, items: [] };
    setLists((prev) => [...prev, newList]);
  };

  const deleteList = (id: string) => {
    setLists((prev) => prev.filter((l) => l.id !== id));
  };

  const renameList = (id: string, name: string) => {
    setLists((prev) => prev.map((l) => (l.id === id ? { ...l, name } : l)));
  };

  const toggleItem = (listId: string, itemId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? { ...l, items: l.items.map((it) => (it.id === itemId ? { ...it, completed: !it.completed } : it)) }
          : l
      )
    );
  };

  const getList = (id: string) => lists.find((l) => l.id === id);

  return (
    <TodoContext.Provider value={{ lists, addList, deleteList, renameList, toggleItem, getList }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
};
