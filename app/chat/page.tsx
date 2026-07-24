'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/chat/sidebar';
import { ChatWindow } from '@/components/chat/chat-window';
import { ModelSelector } from '@/components/chat/model-selector';
import { ModelStats } from '@/components/chat/model-stats';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Menu, X, Settings, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function ChatPage() {
  const router = useRouter();
  const supabase = createClient();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [autoMode, setAutoMode] = useState(true);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [showSettings, setShowSettings] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/');
      } else {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router, supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-4xl mb-4">⚡</div>
          <p className="text-slate-400">Loading Dizi AI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-1/2 w-full h-full bg-gradient-to-br from-blue-600/10 via-transparent to-transparent blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-600/10 via-transparent to-transparent blur-3xl rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } transition-all duration-300 border-r border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden flex-shrink-0 relative z-20`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5 text-slate-300" />
              ) : (
                <Menu className="w-5 h-5 text-slate-300" />
              )}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                ⚡
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Dizi AI
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ModelSelector
              autoMode={autoMode}
              selectedModel={selectedModel}
              onAutoModeChange={setAutoMode}
              onModelChange={setSelectedModel}
            />

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200"
            >
              <Settings className="w-5 h-5 text-slate-300" />
            </button>

            <button
              onClick={handleLogout}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200 text-slate-300 hover:text-red-400"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-hidden">
          <ChatWindow
            autoMode={autoMode}
            selectedModel={selectedModel}
          />
        </div>
      </div>

      {/* Model Statistics */}
      <ModelStats />
    </div>
  );
}
