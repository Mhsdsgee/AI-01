'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Loader2, Copy, Check } from 'lucide-react';
import { getModelMonitorService } from '@/lib/model-monitor-service';

interface Сообщение {
  id: string;
  от: 'пользователь' | 'ai';
  текст: string;
  модель?: string;
  время: Date;
}

export function ChatWindow({ autoMode, selectedModel }: { autoMode: boolean; selectedModel: string }) {
  const [сообщения, setСообщения] = useState<Сообщение[]>([]);
  const [ввод, setВвод] = useState('');
  const [загрузка, setЗагрузка] = useState(false);
  const [скопировано, setСкопировано] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Прокручиваем вниз при новых сообщениях
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [сообщения as any]);

  const отправить = async () => {
    if (!ввод.trim() || загрузка) return;

    const новоеСообщение: Сообщение = {
      id: Date.now().toString(),
      от: 'пользователь',
      текст: ввод,
      время: new Date(),
    };

    setСообщения(prev => [...prev, новоеСообщение]);
    setВвод('');
    setЗагрузка(true);

    try {
      // Авто маршрутизация - выбираем модель по сложности задачи
      let модельДляИспользования = selectedModel;
      if (autoMode) {
        const monitorService = getModelMonitorService();
        const selectedModelByComplexity = monitorService.selectModelByComplexity(ввод);
        if (selectedModelByComplexity) {
          модельДляИспользования = selectedModelByComplexity.name;
          console.log('[v0] Авто маршрутизация:', {
            задача: ввод.substring(0, 50),
            выбранаМодель: модельДляИспользования,
          });
        }
      }

      const ответ = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          сообщение: ввод,
          модель: модельДляИспользования,
          автоРежим: autoMode,
        }),
      });

      if (ответ.ok) {
        const данные = await ответ.json();
        setСообщения(prev => [
          ...prev,
          {
            id: Date.now().toString() + '1',
            от: 'ai',
            текст: данные.ответ,
            модель: данные.используемаяМодель,
            время: new Date(),
          },
        ]);
      }
    } catch (err) {
      console.error('[v0] Ошибка отправки:', err);
    } finally {
      setЗагрузка(false);
    }
  };

  const копироватьТекст = (текст: string, идСообщения: string) => {
    navigator.clipboard.writeText(текст);
    setСкопировано(идСообщения);
    setTimeout(() => setСкопировано(null), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Messages */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-6 py-6 space-y-4 bg-black"
      >
        {сообщения.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-7xl mb-6">⚡</div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-3">Добро пожаловать в Dizi AI</h2>
            <p className="text-slate-400 max-w-md text-lg">
              Премиум AI платформа с 50+ моделями. Создавайте код, дизайны, документацию и многое другое.
            </p>
          </div>
        ) : (
          сообщения.map((сообщение: Сообщение) => (
            <div
              key={сообщение.id}
              className={`flex ${
                сообщение.от === 'пользователь' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-2xl p-4 rounded-2xl transition-all duration-200 ${
                  сообщение.от === 'пользователь'
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white/5 text-slate-100 border border-white/10 backdrop-blur-sm hover:border-white/20'
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {сообщение.текст}
                </div>
                {сообщение.от === 'ai' && (
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-slate-400">
                      {сообщение.модель && `Модель: ${сообщение.модель}`}
                    </p>
                    <button
                      onClick={() => копироватьТекст(сообщение.текст, сообщение.id)}
                      className="hover:bg-white/10 p-1.5 rounded-lg transition-all duration-200"
                    >
                      {скопировано === сообщение.id ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-400 hover:text-slate-200" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {загрузка && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 text-slate-100 p-4 rounded-2xl flex items-center gap-2 backdrop-blur-sm">
              <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
              <span className="text-sm">Обрабатываю...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4">
        <div className="flex gap-3">
          <Textarea
            value={ввод}
            onChange={e => setВвод(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                отправить();
              }
            }}
            placeholder="Напишите задание или вопрос... (Shift+Enter для новой строки)"
            className="flex-1 min-h-12 max-h-32 resize-none bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
            disabled={загрузка}
          />
          <Button
            onClick={отправить}
            disabled={!ввод.trim() || загрузка}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50"
          >
            {загрузка ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
