# ⚡ Dizi AI - Quick Start (5 минут)

## 🤖 Что это?

**Dizi AI** - это премиум AI платформа с:
- 🧠 50+ мощными открытыми моделями (Mistral, Llama, CodeLlama, Orca и т.д.)
- 🎯 Автоматической маршрутизацией по сложности задачи
- 📱 Входом по email И телефону
- 🐵 Киборг-обезьяной логотипом
- 📊 Живой статистикой мониторинга моделей
- 🔐 Supabase аутентификацией
- 🐙 GitHub интеграцией

## 🚀 Немедленный старт (localhost)

```bash
# 1. Перейти в папку
cd /vercel/share/v0-project

# 2. Установить зависимости
pnpm install

# 3. Запустить сервер
pnpm dev

# 4. Открыть http://localhost:3000
```

**Учетные данные для входа:**
- Email: `izi-izi077@yandex.ru` / Пароль: `D100cbank`
- Телефон: `+79930660333` / Пароль: `D100cbank`

## 🎨 Что сразу видите

✅ Форма входа с переключателем Email/Телефон
✅ Киборг-обезьяна логотип (современный кибер-дизайн)
✅ Чат интерфейс как v0
✅ Статистика моделей в правом нижнем углу
✅ 50+ доступных моделей для выбора

## 🤖 Как работает авто маршрутизация?

Система анализирует вашу задачу и выбирает оптимальную модель:

```
"напиши hello world" 
→ Простая задача 
→ Zephyr 7B (быстро, ⚡⚡⚡)

"напиши функцию на Python" 
→ Задача по коду 
→ CodeLlama 34B (специализированно)

"проанализируй архитектуру микросервисов" 
→ Сложная задача 
→ Llama 2 70B (мощно, ⭐⭐⭐⭐⭐)
```

## 📊 Мониторинг моделей

Система каждые 10 минут:
- 🔍 Ищет новые бесплатные модели
- ➕ Добавляет актуальные
- ➖ Удаляет неактивные
- 📈 Показывает статистику в UI

Виджет в углу показывает:
- Всего активных моделей
- Что добавлено в последнем обновлении
- Что удалено
- История обновлений

## 💾 Сохранение в GitHub

### Вариант 1: Git (быстро)

```bash
cd /vercel/share/v0-project

# Настроить git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Инициализировать
git init
git add remote origin https://github.com/Mhsdsgee/AI-01.git

# Коммитить и пушить
git add .
git commit -m "feat: Dizi AI platform"
git push -u origin main
```

### Вариант 2: GitHub CLI (самый быстро)

```bash
cd /vercel/share/v0-project
gh repo create Mhsdsgee/AI-01 --public --source=. --remote=origin --push
```

## 🌐 Развертывание

### На Vercel (2 минуты)

```bash
npm i -g vercel
vercel login
vercel
```

Или через веб:
1. Перейти https://vercel.com/new
2. Выбрать Mhsdsgee/AI-01
3. Deploy!

### На Render (5 минут)

1. Push на GitHub
2. Подключить render.com
3. Добавить Environment Variables
4. Ready!

## 🔐 Настройка Supabase (опционально)

```bash
# Копировать шаблон
cp .env.example .env.local

# Отредактировать .env.local и добавить:
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Перезагрузить сервер
pnpm dev
```

## 📁 Файлы проекта

```
Dizi AI/
├── app/
│   ├── page.tsx (Email/Phone вход) ✨
│   ├── chat/page.tsx (Чат интерфейс)
│   └── api/chat/route.ts (AI обработка)
├── lib/
│   ├── model-monitor-service.ts (Авто маршрутизация + мониторинг)
│   ├── supabase/ (Аутентификация)
│   └── github-setup.ts (GitHub интеграция)
├── components/chat/
│   ├── model-stats.tsx (Статистика виджет) 📊
│   ├── chat-window.tsx (Интерфейс чата)
│   └── sidebar.tsx (Навигация)
├── public/
│   └── monkey-cyborg-logo.png (Киборг-обезьяна) 🐵
├── README_DIZI_AI.md (Полная документация)
├── GITHUB_SETUP.md (GitHub инструкции)
└── DEPLOY_TO_GITHUB.md (Детальный гайд)
```

## 🆘 Быстрые исправления

### Ошибка TypeScript?
```bash
pnpm tsc --noEmit
```

### Зависимости?
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Сервер не запускается?
```bash
pkill -f "pnpm dev"
pnpm dev
```

### Git проблема?
```bash
git status
git add .
git commit -m "Initial commit"
git push -u origin main
```

## ✨ Возможности

- ✅ Email + Phone вход (Supabase)
- ✅ Киборг-обезьяна брендинг
- ✅ 50+ открытых моделей AI
- ✅ Авто маршрутизация по сложности
- ✅ Live мониторинг моделей (каждые 10 мин)
- ✅ Статистика в реальном времени
- ✅ История чатов в Supabase
- ✅ GitHub синхронизация
- ✅ Modern glassmorphism дизайн
- ✅ Полностью автономен

## 🎯 Тестирование

После запуска http://localhost:3000:

1. ✅ Откройте страницу входа
2. ✅ Видите логотип киборг-обезьяны
3. ✅ Переключатель Email/Телефон работает
4. ✅ Вход с указанными учетными данными
5. ✅ Видите чат интерфейс
6. ✅ Видите статистику в углу (10 моделей)
7. ✅ Отправьте сообщение "hello"
8. ✅ Система выберет модель и ответит

## 📊 Модели по категориям

| Категория | Модели | Использование |
|-----------|--------|---------------|
| **Быстрые** | Zephyr, Orca | Простые задачи |
| **Универсальные** | Mistral 7B, OpenHermes | Общего назначения |
| **Мощные** | Llama 2 70B | Сложный анализ |
| **Код** | CodeLlama 34B, WizardLM | Программирование |
| **Диалоги** | Dolphin 2.5 | Творческое письмо |

## 🔗 Полезные ссылки

- 📖 [Полная документация](README_DIZI_AI.md)
- 🔧 [GitHub Setup](GITHUB_SETUP.md)
- 🚀 [Deploy Guide](DEPLOY_TO_GITHUB.md)
- 🐙 [GitHub Mhsdsgee/AI-01](https://github.com/Mhsdsgee/AI-01)

## 📞 Помощь

- Email: izi-izi077@yandex.ru
- Телефон: +79930660333
- GitHub Issues: https://github.com/Mhsdsgee/AI-01/issues

---

**Начните прямо сейчас! 🚀**

```bash
pnpm dev
# → http://localhost:3000
```
