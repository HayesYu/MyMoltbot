import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className={cn(
          "w-full px-4 py-3 pr-12 rounded-lg border border-gray-200",
          "focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400",
          "placeholder:text-gray-400 text-gray-800 transition-all shadow-sm"
        )}
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className={cn(
          "absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md",
          "text-gray-400 hover:text-gray-600 hover:bg-gray-100",
          "disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        )}
      >
        <Plus size={20} />
      </button>
    </form>
  );
}
