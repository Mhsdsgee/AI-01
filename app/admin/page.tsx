'use client';

import { useState, useEffect } from 'react';
import { Settings, Zap, BarChart3, Users, Shield, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SystemStats {
  totalUsers: number;
  totalChats: number;
  modelsAvailable: number;
  apiHealth: string;
  lastCheckTime: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<SystemStats>({
    totalUsers: 0,
    totalChats: 0,
    modelsAvailable: 50,
    apiHealth: 'good',
    lastCheckTime: new Date().toISOString(),
  });

  const [settings, setSettings] = useState({
    enableGitHub: true,
    enableModelMonitor: true,
    maxUsersPerDay: 1000,
    maintenanceMode: false,
  });

  const [tab, setTab] = useState<'overview' | 'models' | 'users' | 'settings'>('overview');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Получаем статистику с API
      const response = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('[v0] Failed to load stats:', error);
    }
  };

  const handleCheckModels = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/models/check', { method: 'POST' });
      const data = await response.json();
      
      alert(`Найдено ${data.added} новых моделей`);
      setStats(prev => ({
        ...prev,
        modelsAvailable: prev.modelsAvailable + data.added,
        lastCheckTime: new Date().toISOString(),
      }));
    } catch (error) {
      alert('Ошибка при проверке моделей');
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = () => {
    localStorage.setItem('admin_settings', JSON.stringify(settings));
    alert('Настройки сохранены');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-500" />
              <h1 className="text-2xl font-bold text-white">Админ-панель</h1>
            </div>
            <button
              onClick={loadStats}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition"
            >
              Обновить
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Users Card */}
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-8 h-8 text-blue-500" />
                <span className="text-xs bg-blue-900/30 text-blue-300 px-2 py-1 rounded">
                  +12% за неделю
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Всего пользователей</h3>
              <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
            </div>

            {/* Chats Card */}
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <BarChart3 className="w-8 h-8 text-purple-500" />
                <span className="text-xs bg-purple-900/30 text-purple-300 px-2 py-1 rounded">
                  Активно
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Всего чатов</h3>
              <p className="text-3xl font-bold text-white">{stats.totalChats}</p>
            </div>

            {/* Models Card */}
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <Zap className="w-8 h-8 text-amber-500" />
                <span className="text-xs bg-amber-900/30 text-amber-300 px-2 py-1 rounded">
                  AI моделей
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Доступных моделей</h3>
              <p className="text-3xl font-bold text-white">{stats.modelsAvailable}</p>
            </div>

            {/* API Health Card */}
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <Database className="w-8 h-8 text-green-500" />
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    stats.apiHealth === 'good'
                      ? 'bg-green-900/30 text-green-300'
                      : 'bg-red-900/30 text-red-300'
                  }`}
                >
                  {stats.apiHealth === 'good' ? 'Хорошо' : 'Проблема'}
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Статус API</h3>
              <p className="text-3xl font-bold text-white">
                {stats.apiHealth === 'good' ? '100%' : '75%'}
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-2 mb-8 border-b border-slate-800">
          {['overview', 'models', 'users', 'settings'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`px-4 py-3 text-sm font-medium transition border-b-2 ${
                tab === t
                  ? 'text-blue-400 border-blue-500'
                  : 'text-slate-400 border-transparent hover:text-slate-300'
              }`}
            >
              {t === 'overview' && 'Обзор'}
              {t === 'models' && 'Модели'}
              {t === 'users' && 'Пользователи'}
              {t === 'settings' && 'Настройки'}
            </button>
          ))}
        </div>

        {/* Models Tab */}
        {tab === 'models' && (
          <div className="space-y-4">
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <h2 className="text-xl font-semibold text-white mb-4">Управление моделями</h2>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-slate-800/50">
                  <h3 className="text-white font-semibold mb-2">Model Monitor</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Автоматически проверяет новые модели на OpenRouter каждые 24 часа
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-sm">
                      Последняя проверка: {new Date(stats.lastCheckTime).toLocaleString()}
                    </span>
                    <Button
                      onClick={handleCheckModels}
                      disabled={loading}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {loading ? 'Проверка...' : 'Проверить сейчас'}
                    </Button>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-800/50">
                  <h3 className="text-white font-semibold mb-2">Активные провайдеры</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['Groq', 'OpenRouter', 'HuggingFace', 'Together AI'].map(provider => (
                      <div key={provider} className="flex items-center gap-2 text-sm text-slate-300">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        {provider}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {tab === 'settings' && (
          <div className="space-y-4">
            <div className="p-6 rounded-lg bg-slate-900 border border-slate-800">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Настройки системы
              </h2>

              <div className="space-y-4">
                <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableGitHub}
                    onChange={e => setSettings({ ...settings, enableGitHub: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-white font-medium">GitHub интеграция</p>
                    <p className="text-sm text-slate-400">Разрешить пользователям подключать GitHub</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableModelMonitor}
                    onChange={e => setSettings({ ...settings, enableModelMonitor: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-white font-medium">Model Monitor</p>
                    <p className="text-sm text-slate-400">Включить автопоиск новых моделей</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.maintenanceMode}
                    onChange={e => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-white font-medium">Режим обслуживания</p>
                    <p className="text-sm text-slate-400">Временно отключить доступ пользователей</p>
                  </div>
                </label>

                <div className="p-3 rounded-lg bg-slate-800/50">
                  <label className="block text-white font-medium mb-2">
                    Макс. пользователей в день
                  </label>
                  <input
                    type="number"
                    value={settings.maxUsersPerDay}
                    onChange={e => setSettings({ ...settings, maxUsersPerDay: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 rounded bg-slate-700 text-white"
                  />
                </div>
              </div>

              <button
                onClick={saveSettings}
                className="mt-6 w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                Сохранить настройки
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
