'use client';

import { useState, useEffect } from 'react';
import { GitBranch, Loader2, Plus, Trash2 } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  url: string;
  language: string;
  stars: number;
  private: boolean;
}

export default function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [githubConnected, setGithubConnected] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('github_token');
    setGithubConnected(!!token);
    
    if (token) {
      loadProjects();
    }
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('github_token');
      if (!token) throw new Error('GitHub не подключен');

      // Получаем проекты из GitHub
      const response = await fetch('/api/github/repos', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Ошибка загрузки проектов');

      const data = await response.json();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки проектов');
    } finally {
      setLoading(false);
    }
  };

  const connectGithub = () => {
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    const redirectUri = `${window.location.origin}/auth/github`;
    const scope = 'repo read:user';
    
    window.location.href = 
      `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
  };

  const removeProject = (projectId: number) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  if (!githubConnected) {
    return (
      <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
        <div className="text-center py-8">
          <GitBranch className="w-12 h-12 mx-auto mb-3 text-slate-500" />
          <h3 className="text-white font-semibold mb-2">GitHub не подключен</h3>
          <p className="text-slate-400 text-sm mb-4">
            Подключите GitHub, чтобы управлять своими проектами
          </p>
          <button
            onClick={connectGithub}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-semibold"
          >
            Подключить GitHub
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300">Мои проекты</h3>
        <button
          onClick={loadProjects}
          className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
        >
          Обновить
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-900/30 border border-red-700/50 text-red-300 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-6 text-slate-400 text-sm">
          Нет проектов
        </div>
      ) : (
        <div className="space-y-2">
          {projects.map(project => (
            <div
              key={project.id}
              className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-400 hover:text-blue-300 break-words"
                  >
                    {project.name}
                  </a>
                </div>
                <button
                  onClick={() => removeProject(project.id)}
                  className="p-1 ml-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                {project.language && (
                  <span className="px-2 py-1 bg-slate-700/50 rounded">
                    {project.language}
                  </span>
                )}
                {project.stars > 0 && (
                  <span>⭐ {project.stars}</span>
                )}
                {project.private && (
                  <span className="px-2 py-1 bg-amber-900/30 text-amber-300 rounded">
                    Приватный
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
