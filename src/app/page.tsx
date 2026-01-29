'use client';

import React, { useState, useEffect } from 'react';
import { TodoInput } from '@/components/todo-input';
import { TodoItem } from '@/components/todo-item';
import { Todo, FilterType } from '@/types/todo';
import { cn } from '@/lib/utils';
import { ListTodo } from 'lucide-react';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load todos', e);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, mounted]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-gray-900 rounded-lg text-white">
              <ListTodo size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          </div>
          
          <TodoInput onAdd={addTodo} />
        </div>

        <div className="p-2 bg-gray-50/50 border-b border-gray-100 flex gap-1 justify-center">
          {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-full transition-colors capitalize",
                filter === f
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="p-6 min-h-[300px] max-h-[500px] overflow-y-auto">
          {filteredTodos.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-2 mt-12">
              <p className="text-sm">No tasks found</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex justify-between">
          <span>{activeCount} active tasks</span>
          {todos.some(t => t.completed) && (
             <button 
               onClick={() => setTodos(todos.filter(t => !t.completed))}
               className="hover:text-gray-900"
             >
               Clear completed
             </button>
          )}
        </div>
      </div>
    </main>
  );
}
