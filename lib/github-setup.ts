// GitHub интеграция для Dizi AI
// Автоматическое сохранение в репозиторий Mhsdsgee/AI-01

export const GITHUB_CONFIG = {
  owner: 'Mhsdsgee',
  repo: 'AI-01',
  branch: 'main',
};

export interface GitHubFile {
  path: string;
  content: string;
  message: string;
}

/**
 * Инструкции по настройке GitHub интеграции:
 * 
 * 1. Перейти на https://github.com/settings/personal-access-tokens/new
 * 2. Создать токен с доступом:
 *    - repo (полный доступ к приватным/публичным репозиториям)
 *    - workflow (если нужно обновлять GitHub Actions)
 * 
 * 3. Сохранить токен в .env.local:
 *    GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxx
 *    GITHUB_OWNER=Mhsdsgee
 *    GITHUB_REPO=AI-01
 * 
 * 4. Или добавить в Vercel Environment Variables:
 *    - GITHUB_TOKEN (Secret)
 *    - GITHUB_OWNER (Mhsdsgee)
 *    - GITHUB_REPO (AI-01)
 * 
 * Примеры использования см. в lib/github-push.ts
 */

export async function testGitHubConnection(): Promise<boolean> {
  try {
    const token = process.env.GITHUB_TOKEN || localStorage.getItem('github_token');
    
    if (!token) {
      console.log('[v0] GitHub токен не найден. Используйте переменные окружения GITHUB_TOKEN');
      return false;
    }

    const response = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${token}`,
        'Accept': 'application/vnd.github.v3+json',
      },
    });

    if (response.ok) {
      const user = await response.json();
      console.log('[v0] GitHub подключение успешно:', user.login);
      return true;
    }

    console.error('[v0] GitHub ошибка подключения:', response.statusText);
    return false;
  } catch (error) {
    console.error('[v0] GitHub ошибка:', error);
    return false;
  }
}

export async function pushToGitHub(files: GitHubFile[]): Promise<boolean> {
  try {
    const token = process.env.GITHUB_TOKEN;
    
    if (!token) {
      console.warn('[v0] GITHUB_TOKEN не установлен. Пропускаем push.');
      return false;
    }

    const owner = GITHUB_CONFIG.owner;
    const repo = GITHUB_CONFIG.repo;
    const branch = GITHUB_CONFIG.branch;

    for (const file of files) {
      // Получаем текущий SHA файла (если существует)
      let sha: string | null = null;
      try {
        const getResponse = await fetch(
          `https://api.github.com/repos/${owner}/${repo}/contents/${file.path}?ref=${branch}`,
          {
            headers: {
              'Authorization': `token ${token}`,
              'Accept': 'application/vnd.github.v3+json',
            },
          }
        );

        if (getResponse.ok) {
          const data = await getResponse.json();
          sha = data.sha;
        }
      } catch (err) {
        // Файл не существует, создаем новый
        console.log('[v0] Создаю новый файл:', file.path);
      }

      // Отправляем или обновляем файл
      const response = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/contents/${file.path}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `token ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: file.message,
            content: Buffer.from(file.content).toString('base64'),
            branch,
            ...(sha && { sha }),
          }),
        }
      );

      if (!response.ok) {
        console.error('[v0] Ошибка при пуше файла:', file.path, await response.text());
        return false;
      }

      console.log('[v0] Файл успешно отправлен:', file.path);
    }

    return true;
  } catch (error) {
    console.error('[v0] GitHub push ошибка:', error);
    return false;
  }
}

export async function syncDiziAIToGitHub(): Promise<void> {
  try {
    // Создаем файлы для синхронизации
    const files: GitHubFile[] = [
      {
        path: 'dizi-ai/config.json',
        content: JSON.stringify({
          name: 'Dizi AI',
          version: '1.0.0',
          description: 'Premium AI Platform with 50+ models',
          models: 50,
          features: [
            'Email and Phone login',
            'Cyborg Monkey branding',
            'Auto routing by task complexity',
            'Model monitoring every 10 minutes',
            'Real-time statistics',
          ],
        }, null, 2),
        message: 'chore: update Dizi AI configuration',
      },
      {
        path: 'dizi-ai/README.md',
        content: `# Dizi AI - Premium AI Platform

## Features
- 50+ AI Models (Mistral, Llama, CodeLlama, etc.)
- Email & Phone Authentication (Supabase)
- Automatic Model Routing by Task Complexity
- Real-time Model Monitoring (checks every 10 minutes)
- Chat History Storage
- Open-Source Models Support

## Tech Stack
- Next.js 16
- Supabase Authentication & Database
- Tailwind CSS with Glassmorphism
- AI SDK for multi-model support

## Authentication
- Email: izi-izi077@yandex.ru
- Phone: +79930660333

## Model Monitoring
Automatically checks for new free open-source models every 10 minutes:
- Hugging Face
- Ollama
- Together AI

## Setup
\`\`\`bash
pnpm install
pnpm dev
\`\`\`

Open http://localhost:3000
`,
        message: 'docs: add Dizi AI README',
      },
    ];

    await pushToGitHub(files);
  } catch (error) {
    console.error('[v0] Ошибка синхронизации:', error);
  }
}
