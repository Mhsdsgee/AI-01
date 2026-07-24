# Развертывание AI Мастер на render.com

## Шаг 1: Подготовка к деплою

### 1.1 Создай аккаунт на Groq
1. Перейди на https://console.groq.com
2. Зарегистрируйся
3. Получи API ключ (GROQ_API_KEY)

### 1.2 (Опционально) Создай аккаунт на OpenRouter
1. Перейди на https://openrouter.ai
2. Зарегистрируйся
3. Получи API ключ (OPENROUTER_API_KEY)

### 1.3 Создай Supabase проект (для истории)
1. Перейди на https://supabase.com
2. Создай новый проект
3. Получи URL и ключ

### 1.4 Создай GitHub репозиторий
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/ai-master.git
git branch -M main
git push -u origin main
```

## Шаг 2: Деплой на render.com

### 2.1 Создай аккаунт на render.com
1. Перейди на https://render.com
2. Нажми "Sign up"
3. Авторизуйся через GitHub

### 2.2 Подключи GitHub репозиторий
1. На render.com нажми "+ New"
2. Выбери "Web Service"
3. Выбери свой GitHub репозиторий (ai-master)
4. Нажми "Connect"

### 2.3 Настрой развертывание

**Основные параметры:**
- **Name**: `ai-master`
- **Environment**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: Free или Pro (в зависимости от нужд)

### 2.4 Добавь переменные окружения

На странице веб-сервиса найди "Environment":

```
GROQ_API_KEY=sk-...your_groq_key...
OPENROUTER_API_KEY=sk-...optional...
NEXT_PUBLIC_SUPABASE_URL=https://...your_supabase_url...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh...your_supabase_key...
```

### 2.5 Запусти развертывание
1. Нажми "Create Web Service"
2. Дожди завершения сборки (обычно 5-10 минут)
3. Получи URL: `https://ai-master.onrender.com`

## Шаг 3: Проверка развертывания

1. Перейди на `https://ai-master.onrender.com`
2. Войди с учетными данными:
   - Email: `izi-izi077@yandex.ru`
   - Пароль: `D100cbank`
3. Попробуй создать сообщение
4. Проверь, что ответы приходят

## Шаг 4: Настройка GitHub интеграции

1. Создай GitHub Personal Access Token:
   - Перейди https://github.com/settings/tokens
   - Нажми "Generate new token"
   - Выбери scopes: `repo`, `admin:repo_hook`
   - Скопируй токен

2. Добавь в переменные окружения на render.com:
   ```
   GITHUB_TOKEN=ghp_...your_token...
   ```

## Шаг 5: Обновления и мониторинг

### Автоматические обновления
Каждый push на `main` ветку автоматически задеплоит изменения.

```bash
# Правь код локально
git add .
git commit -m "Update features"
git push origin main

# Render автоматически пересоберет и развернет
```

### Просмотр логов
На render.com → выбери проект → Logs → просматривай логи в реальном времени

### Перезагрузка
Если что-то пошло не так:
1. Нажми кнопку "Manual Deploy"
2. Выбери ветку и нажми "Deploy"

## Шаг 6: Мониторинг Model Monitor

Model Monitor запускается автоматически каждый день в 3:00 UTC и:
- Ищет новые модели
- Проверяет доступность
- Обновляет список
- Делает коммит изменений

Логи можно смотреть в render.com → Logs

## Оптимизация на Free плане render.com

### Бесплатный план имеет ограничения:
- Приложение засыпает после 15 минут неактивности
- Первый запрос после сна занимает ~30 секунд
- 0.5 GB памяти

### Для улучшения:
1. **Вариант 1**: Используй Pro план ($7/месяц)
2. **Вариант 2**: Добавь обработчик Keep-Alive:
   ```typescript
   // lib/keep-alive.ts
   export async function keepAlive() {
     if (process.env.RENDER_EXTERNAL_URL) {
       setInterval(() => {
         fetch(process.env.RENDER_EXTERNAL_URL!);
       }, 120000); // каждые 2 минуты
     }
   }
   ```

## Альтернативный деплой: На Vercel

```bash
# 1. Установи Vercel CLI
npm i -g vercel

# 2. Задеплой
vercel

# 3. Следуй инструкциям
# 4. Добавь переменные окружения через Vercel Dashboard
```

## Безопасность на продакшене

### Обязательно сделай:

1. **Измени пароль**:
   - Открой `lib/auth.ts`
   - Измени `D100cbank` на свой пароль
   - Коммитни и пушни

2. **Используй bcrypt** (вместо SHA-256):
   ```bash
   pnpm add bcryptjs
   ```

3. **Настрой RLS** в Supabase:
   - Включи Row Level Security
   - Добавь политики для пользователя

4. **Добавь CORS**:
   ```typescript
   // middleware.ts
   export const config = {
     matcher: ['/api/:path*'],
   };
   ```

## Мониторинг и алерты

### Настрой уведомления на render.com:
1. Settings → Notifications
2. Выбери "Email" или "Slack"
3. Включи: Build failed, Deploy failed

### Просмотр использования:
- CPU: render.com → Metrics → CPU %
- Memory: render.com → Metrics → Memory %
- Requests: render.com → Metrics → HTTP Requests

## Откат изменений

Если что-то пошло не так:
```bash
# Отмени последний коммит
git revert HEAD
git push origin main

# render.com автоматически задеплоит старую версию
```

## Помощь и поддержка

- **render.com Docs**: https://render.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Groq API Docs**: https://console.groq.com/docs
- **Email**: izi-izi077@yandex.ru
