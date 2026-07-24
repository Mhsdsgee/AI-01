import { githubManager } from '@/lib/github';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return Response.json(
        { error: 'GitHub токен не предоставлен' },
        { status: 401 }
      );
    }

    githubManager.setToken(token);

    // Получаем текущего пользователя
    const octokit = require('@octokit/rest');
    const client = new octokit.Octokit({ auth: token });
    const { data: user } = await client.users.getAuthenticated();

    // Получаем репозитории
    const repos = await githubManager.getRepositories(user.login);

    return Response.json(repos);
  } catch (error) {
    console.error('[v0] GitHub API error:', error);
    return Response.json(
      { error: 'Ошибка получения репозиториев' },
      { status: 500 }
    );
  }
}
