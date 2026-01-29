import React from 'react';
import { Trash2, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="group flex items-center justify-between p-3 mb-2 bg-white rounded-lg border border-gray-100 hover:border-gray-200 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => onToggle(todo.id)}
          className={cn(
            "w-5 h-5 rounded border flex items-center justify-center transition-all",
            todo.completed
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 text-transparent hover:border-green-500"
          )}
        >
          <Check size={12} strokeWidth={3} />
        </button>
        <span
          className={cn(
            "text-sm font-medium transition-all break-all",
            todo.completed ? "text-gray-400 line-through" : "text-gray-700"
          )}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
        aria-label="Delete todo"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
