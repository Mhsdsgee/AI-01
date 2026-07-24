'use client';

import { useCallback } from 'react';
import { Textarea } from '@/components/ui/textarea';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CodeEditor({ value, onChange }: CodeEditorProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  return (
    <div className="relative w-full">
      <Textarea
        value={value}
        onChange={handleChange}
        placeholder="Enter your code here..."
        className="h-96 font-mono text-sm resize-none bg-slate-800 border-slate-700 text-slate-50 placeholder:text-slate-500"
        spellCheck="false"
      />
      <div className="absolute right-4 bottom-4 text-xs text-slate-500">
        {value.split('\n').length} lines
      </div>
    </div>
  );
}
