'use client';

import { useState, useEffect } from 'react';
import { Plus, MessageSquare, FolderOpen, Trash2, GitBranch } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface История {
  id: string;
  название: string;
  дата: Date;
  сообщение: string;
}

export function Sidebar() {
  const [история, setИстория] = useState<История[]>([]);
  const [проекты, setПроекты] = useState<any[]>([]);

  useEffect(() => {
    // Загружаем историю из localStorage
    const сохраненная = localStorage.getItem('chat_history');
    if (сохраненная) {
      setИстория(JSON.parse(сохраненная));
    }
  }, []);

  const начатьНовыйЧат = () => {
    const новыйИд = Date.now().toString();
    const новыйЧат: История = {
      id: новыйИд,
      название: 'Новый чат',
      дата: new Date(),
      сообщение: '',
    };
    setИстория([новыйЧат, ...история]);
    localStorage.setItem('chat_history', JSON.stringify([новыйЧат, ...история]));
  };

  return (
    <div className="flex flex-col h-screen bg-white/5 backdrop-blur-xl border-r border-white/10">
      {/* Logo */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            ⚡
          </div>
          <span className="font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">Dizi AI</span>
        </div>

        <Button
          onClick={начатьНовыйЧат}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg font-semibold py-2.5 transition-all duration-300 shadow-lg shadow-blue-500/30"
        >
          <Plus className="w-4 h-4 mr-2" />
          Новый чат
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* История */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase px-3 mb-3 tracking-wider">
            История чатов
          </h3>
          <div className="space-y-2">
            {история.slice(0, 10).map(чат => (
              <button
                key={чат.id}
                className="w-full text-left p-3 rounded-xl hover:bg-white/10 transition-all duration-200 text-sm text-slate-300 group border border-white/0 hover:border-white/10"
              >
                <div className="flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{чат.название}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {new Date(чат.дата).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Проекты */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase px-3 mb-3 tracking-wider">
            Проекты
          </h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 rounded-xl hover:bg-white/10 transition-all duration-200 text-sm text-slate-300 flex items-center gap-2 border border-white/0 hover:border-white/10">
              <GitBranch className="w-4 h-4 text-purple-400" />
              Подключить GitHub
            </button>
            <button className="w-full text-left p-3 rounded-xl hover:bg-white/10 transition-all duration-200 text-sm text-slate-300 flex items-center gap-2 border border-white/0 hover:border-white/10">
              <FolderOpen className="w-4 h-4 text-cyan-400" />
              Открыть проект
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 p-4 space-y-2">
        <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 transition text-sm text-slate-300 flex items-center gap-2">
          <GitBranch className="w-4 h-4" />
          GitHub
        </button>
      </div>
    </div>
  );
}
