'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Plus, Minus, TrendingUp } from 'lucide-react';
import { getModelMonitorService, MonitoringLog } from '@/lib/model-monitor-service';

export function ModelStats() {
  const [expanded, setExpanded] = useState(false);
  const [logs, setLogs] = useState<MonitoringLog[]>([]);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  useEffect(() => {
    const monitorService = getModelMonitorService();
    
    // Загружаем логи
    setLogs(monitorService.getMonitoringLogs());
    setLastCheck(new Date());

    // Проверяем обновления каждые 10 минут
    const interval = setInterval(async () => {
      const newLog = await monitorService.checkAndUpdateModels();
      setLogs(monitorService.getMonitoringLogs());
      setLastCheck(new Date());
    }, 600000); // 10 минут

    return () => clearInterval(interval);
  }, []);

  const lastLog = logs[logs.length - 1];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200"
      >
        <TrendingUp className="w-4 h-4" />
        <span className="text-sm font-semibold">
          {lastLog?.total || 0} моделей
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="absolute bottom-14 right-0 w-80 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">
          <h3 className="text-sm font-bold text-white mb-4">
            Статистика моделей
          </h3>

          {/* Последнее обновление */}
          {lastLog && (
            <div className="mb-5 p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-xs text-slate-400 mb-3">Последнее обновление:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Plus className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-slate-300">
                    Добавлено: <span className="font-bold text-green-400">{lastLog.added.length}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Minus className="w-4 h-4 text-red-400" />
                  <span className="text-sm text-slate-300">
                    Удалено: <span className="font-bold text-red-400">{lastLog.removed.length}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">
                    Всего активных: <span className="font-bold text-blue-400">{lastLog.total}</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* История обновлений */}
          <div className="space-y-2 max-h-64 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-400 uppercase mb-2">
              История
            </p>
            {logs.slice(-5).reverse().map((log, idx) => (
              <div
                key={idx}
                className="text-xs p-3 bg-white/5 border border-white/10 rounded-lg"
              >
                <p className="text-slate-400">
                  {new Date(log.timestamp).toLocaleTimeString('ru-RU')}
                </p>
                <p className="text-slate-300 mt-1">
                  <span className="text-green-400">+{log.added.length}</span>
                  {' / '}
                  <span className="text-red-400">-{log.removed.length}</span>
                  {' | '}
                  <span className="text-blue-400">Всего: {log.total}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Добавленные модели */}
          {lastLog?.added.length > 0 && (
            <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <p className="text-xs font-semibold text-green-400 mb-2">
                Добавлены:
              </p>
              {lastLog.added.map((model) => (
                <p key={model.id} className="text-xs text-slate-300 mb-1">
                  • {model.name}
                </p>
              ))}
            </div>
          )}

          {/* Удаленные модели */}
          {lastLog?.removed.length > 0 && (
            <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-xs font-semibold text-red-400 mb-2">
                Удалены:
              </p>
              {lastLog.removed.map((model) => (
                <p key={model.id} className="text-xs text-slate-300 mb-1">
                  • {model.name}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
