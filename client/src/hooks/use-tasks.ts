import { useState, useEffect } from 'react';
import { Task, TaskSchema } from '../lib/types';
import { nanoid } from 'nanoid';

// Simple unique ID generator since we don't have nanoid installed
const generateId = () => Math.random().toString(36).substring(2, 15);

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Welcome to TaskFlow',
    description: 'This is a demo task. You can edit or delete it.',
    priority: 'high',
    completed: false,
    createdAt: new Date(),
    dueDate: new Date(Date.now() + 86400000), // Tomorrow
  },
  {
    id: '2',
    title: 'Try adding a new task',
    description: 'Click the + button to add a new task to your list.',
    priority: 'medium',
    completed: false,
    createdAt: new Date(),
  },
  {
    id: '3',
    title: 'Completed task example',
    description: 'This task is already done.',
    priority: 'low',
    completed: true,
    createdAt: new Date(),
  }
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Restore Date objects
        return parsed.map((t: any) => ({
          ...t,
          dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
          createdAt: new Date(t.createdAt)
        }));
      } catch (e) {
        console.error('Failed to parse tasks', e);
        return INITIAL_TASKS;
      }
    }
    return INITIAL_TASKS;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: new Date(),
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete
  };
}
