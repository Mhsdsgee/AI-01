'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Home() {
  const router = useRouter();
  const supabase = createClient();
  const [режим, setРежим] = useState<'вход' | 'восстановление'>('вход');
  const [типВхода, setТипВхода] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('izi-izi077@yandex.ru');
  const [телефон, setТелефон] = useState('+79930660333');
  const [пароль, setПароль] = useState('D100cbank');
  const [запомнить, setЗапомнить] = useState(false);
  const [показатьПароль, setПоказатьПароль] = useState(false);
  const [загрузка, setЗагрузка] = useState(false);
  const [ошибка, setОшибка] = useState('');

  useEffect(() => {
    const проверитьСессию = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push('/chat');
      }
    };

    проверитьСессию();
  }, [router, supabase.auth]);

  const обработатьВход = async (e: React.FormEvent) => {
    e.preventDefault();
    setОшибка('');
    setЗагрузка(true);

    try {
      let email_для_входа = email;
      
      // Если выбран вход по телефону, используем тестовый email (так как Supabase требует email)
      if (типВхода === 'phone') {
        if (телефон === '+79930660333') {
          email_для_входа = 'izi-izi077@yandex.ru'; // Используем связанный email
        } else {
          setОшибка('Поддерживается только номер +79930660333');
          return;
        }
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email_для_входа,
        password: пароль,
      });

      if (error) {
        setОшибка(error.message || 'Ошибка входа');
        return;
      }

      if (data.session) {
        if (запомнить) {
          localStorage.setItem('remember_me', 'true');
        }
        router.push('/chat');
      }
    } finally {
      setЗагрузка(false);
    }
  };

  const обработатьВосстановление = async (e: React.FormEvent) => {
    e.preventDefault();
    setОшибка('');
    setЗагрузка(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });

      if (error) {
        setОшибка(error.message || 'Ошибка отправки');
        return;
      }

      alert('Инструкции по восстановлению отправлены на ваш email');
      setРежим('вход');
    } finally {
      setЗагрузка(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative flex items-center justify-center overflow-hidden p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-1/2 w-full h-full bg-gradient-to-br from-blue-600/20 via-transparent to-transparent blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-600/20 via-transparent to-transparent blur-3xl rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent blur-3xl rounded-full"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-shadow duration-300 p-2">
            <img 
              src="/monkey-cyborg-logo.png" 
              alt="Dizi AI Cyborg Monkey" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-5xl font-black text-white mb-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Dizi AI
          </h1>
          <p className="text-lg text-slate-300">Премиум AI платформа с 50+ моделями</p>
        </div>

        {режим === 'вход' ? (
          /* Форма входа */
          <form onSubmit={обработатьВход} className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-3xl p-8 space-y-6 shadow-2xl hover:border-white/20 transition-all duration-300">
              {/* Переключатель типа входа */}
              <div className="flex gap-3 bg-white/10 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setТипВхода('email')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
                    типВхода === 'email'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setТипВхода('phone')}
                  className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
                    типВхода === 'phone'
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Телефон
                </button>
              </div>

              {/* Поле Email или Телефон */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  {типВхода === 'email' ? 'Email' : 'Номер телефона'}
                </label>
                <input
                  type={типВхода === 'email' ? 'email' : 'tel'}
                  value={типВхода === 'email' ? email : телефон}
                  onChange={e => {
                    if (типВхода === 'email') {
                      setEmail(e.target.value);
                    } else {
                      setТелефон(e.target.value);
                    }
                  }}
                  placeholder={типВхода === 'email' ? 'you@example.com' : '+79930660333'}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 backdrop-blur-sm transition-all duration-200"
                  disabled={загрузка}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  Пароль
                </label>
                <div className="relative">
                  <input
                    type={показатьПароль ? 'text' : 'password'}
                    value={пароль}
                    onChange={e => setПароль(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 backdrop-blur-sm transition-all duration-200"
                    disabled={загрузка}
                  />
                  <button
                    type="button"
                    onClick={() => setПоказатьПароль(!показатьПароль)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors duration-200"
                  >
                    {показатьПароль ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center group-hover:border-blue-500/50 transition-all duration-200">
                  <input
                    type="checkbox"
                    checked={запомнить}
                    onChange={e => setЗапомнить(e.target.checked)}
                    className="w-4 h-4 rounded accent-blue-500"
                  />
                </div>
                <span className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors duration-200">
                  Запомнить меня на 30 дней
                </span>
              </label>

              {ошибка && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm backdrop-blur-sm">
                  {ошибка}
                </div>
              )}

              <Button
                type="submit"
                disabled={загрузка || !email || !пароль}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-500 to-purple-600 hover:from-blue-600 hover:via-blue-600 hover:to-purple-700 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {загрузка ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Вход...
                  </>
                ) : (
                  'Войти'
                )}
              </Button>

              <button
                type="button"
                onClick={() => setРежим('восстановление')}
                className="w-full text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200 py-2 hover:bg-white/5 rounded-lg"
              >
                Забыли пароль?
              </button>
            </div>
          </form>
        ) : (
          /* Форма восстановления */
          <form
            onSubmit={обработатьВосстановление}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-3xl p-8 space-y-6 shadow-2xl">
              <p className="text-slate-300 leading-relaxed">
                Введите ваш email и мы отправим инструкции по восстановлению пароля
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 backdrop-blur-sm transition-all duration-200"
                  disabled={загрузка}
                />
              </div>

              {ошибка && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm backdrop-blur-sm">
                  {ошибка}
                </div>
              )}

              <Button
                type="submit"
                disabled={загрузка || !email}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-500 to-purple-600 hover:from-blue-600 hover:via-blue-600 hover:to-purple-700 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {загрузка ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  'Отправить'
                )}
              </Button>

              <button
                type="button"
                onClick={() => setРежим('вход')}
                className="w-full text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200 py-2 hover:bg-white/5 rounded-lg"
              >
                Вернуться к входу
              </button>
            </div>
          </form>
        )}

        {/* Features */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          <div className="group p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm hover:border-blue-500/50 hover:from-blue-500/20 hover:to-cyan-500/20 transition-all duration-300 cursor-pointer">
            <p className="text-sm font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">50+ Моделей</p>
            <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">Groq, OpenRouter, HF</p>
          </div>
          <div className="group p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm hover:border-purple-500/50 hover:from-purple-500/20 hover:to-pink-500/20 transition-all duration-300 cursor-pointer">
            <p className="text-sm font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">Авто маршрутизация</p>
            <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">По сложности задач</p>
          </div>
          <div className="group p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm hover:border-cyan-500/50 hover:from-cyan-500/20 hover:to-blue-500/20 transition-all duration-300 cursor-pointer">
            <p className="text-sm font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">GitHub интеграция</p>
            <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">Управление проектами</p>
          </div>
          <div className="group p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm hover:border-pink-500/50 hover:from-pink-500/20 hover:to-purple-500/20 transition-all duration-300 cursor-pointer">
            <p className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">Model Monitor</p>
            <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">Авто-поиск новых</p>
          </div>
        </div>
      </div>
    </div>
  );
}
