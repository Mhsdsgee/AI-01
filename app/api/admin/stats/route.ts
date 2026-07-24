import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Проверяем, является ли пользователь администратором
    // В реальном приложении это проверка в БД
    const isAdmin = token === localStorage.getItem('auth_token');

    if (!isAdmin) {
      return Response.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    // Возвращаем статистику
    const stats = {
      totalUsers: 128,
      totalChats: 542,
      modelsAvailable: 50,
      apiHealth: 'good',
      lastCheckTime: new Date().toISOString(),
      uptime: '99.9%',
      responseTime: '45ms',
      successRate: '99.8%',
    };

    return Response.json(stats);
  } catch (error) {
    console.error('[v0] Admin stats error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
