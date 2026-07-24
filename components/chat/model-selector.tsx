'use client';

import { useState } from 'react';
import { ChevronDown, Cpu, Zap } from 'lucide-react';
import { МОДЕЛИ } from '@/lib/models';

interface ModelSelectorProps {
  autoMode: boolean;
  selectedModel: string;
  onAutoModeChange: (auto: boolean) => void;
  onModelChange: (model: string) => void;
}

export function ModelSelector({
  autoMode,
  selectedModel,
  onAutoModeChange,
  onModelChange,
}: ModelSelectorProps) {
  const [открыто, setОткрыто] = useState(false);

  const выбраннаяМодель = МОДЕЛИ.find(m => m.id === selectedModel) || МОДЕЛИ[0];

  return (
    <div className="relative">
      <button
        onClick={() => setОткрыто(!открыто)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm transition"
      >
        {autoMode ? (
          <>
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Авто</span>
          </>
        ) : (
          <>
            <Cpu className="w-4 h-4 text-blue-500" />
            <span className="truncate max-w-[150px]">{выбраннаяМодель.название}</span>
          </>
        )}
        <ChevronDown className={`w-4 h-4 transition ${открыто ? 'rotate-180' : ''}`} />
      </button>

      {открыто && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          {/* Auto Mode */}
          <button
            onClick={() => {
              onAutoModeChange(true);
              setОткрыто(false);
            }}
            className={`w-full text-left p-3 border-b border-slate-700 hover:bg-slate-700 transition ${
              autoMode ? 'bg-slate-700' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="font-semibold text-white">Автоматический режим</span>
            </div>
            <p className="text-xs text-slate-400">
              Система сама выбирает оптимальную модель для задачи
            </p>
          </button>

          {/* Manual Mode Header */}
          <div className="px-3 py-2 border-b border-slate-700">
            <p className="text-xs font-semibold text-slate-400 uppercase">Выберите модель</p>
          </div>

          {/* Models by Provider */}
          {['Groq', 'OpenRouter', 'HuggingFace', 'Together', 'DeepInfra'].map(провайдер => {
            const модельПровайдера = МОДЕЛИ.filter(m => m.провайдер === провайдер);
            if (модельПровайдера.length === 0) return null;

            return (
              <div key={провайдер} className="border-b border-slate-700 last:border-b-0">
                <p className="text-xs font-semibold text-slate-500 uppercase px-3 py-2 bg-slate-900/50">
                  {провайдер}
                </p>
                {модельПровайдера.map(модель => (
                  <button
                    key={модель.id}
                    onClick={() => {
                      onAutoModeChange(false);
                      onModelChange(модель.id);
                      setОткрыто(false);
                    }}
                    className={`w-full text-left p-3 hover:bg-slate-700 transition border-b border-slate-700/50 last:border-b-0 ${
                      selectedModel === модель.id && !autoMode ? 'bg-slate-700' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-white text-sm">{модель.название}</span>
                      {модель.рекомендуемая && (
                        <span className="text-xs px-2 py-1 bg-green-900/30 text-green-300 border border-green-700 rounded">
                          Рекомендуется
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="px-2 py-0.5 bg-slate-800 rounded">
                        {модель.скорость}
                      </span>
                      <span>{модель.контекст.toLocaleString('ru-RU')} токен</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {модель.лучшоДля.join(', ')}
                    </p>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
