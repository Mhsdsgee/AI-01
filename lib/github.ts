import { Octokit } from '@octokit/rest';

interface GitHubRepo {
  id: number;
  name: string;
  url: string;
  private: boolean;
  description: string;
  language: string;
  stars: number;
}

interface GitHubFile {
  name: string;
  path: string;
  type: 'file' | 'dir';
  content?: string;
  sha?: string;
}

class GitHubManager {
  private octokit: Octokit | null = null;
  private token: string = '';

  setToken(token: string) {
    this.token = token;
    this.octokit = new Octokit({ auth: token });
  }

  async getRepositories(username: string): Promise<GitHubRepo[]> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const response = await this.octokit.repos.listForUser({
        username,
        per_page: 100,
      });

      return response.data.map(repo => ({
        id: repo.id,
        name: repo.name,
        url: repo.html_url,
        private: repo.private,
        description: repo.description || '',
        language: repo.language || 'Unknown',
        stars: repo.stargazers_count || 0,
      })) as GitHubRepo[];
    } catch (error) {
      console.error('[v0] GitHub error:', error);
      throw error;
    }
  }

  async getFiles(owner: string, repo: string, path: string = ''): Promise<GitHubFile[]> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const response = await this.octokit.repos.getContent({
        owner,
        repo,
        path: path || '',
      });

      if (Array.isArray(response.data)) {
        return response.data.map(item => ({
          name: item.name,
          path: item.path,
          type: item.type as 'file' | 'dir',
        }));
      } else {
        return [{
          name: response.data.name,
          path: response.data.path,
          type: response.data.type as 'file' | 'dir',
          content: 'content' in response.data ? Buffer.from(response.data.content, 'base64').toString() : undefined,
          sha: response.data.sha,
        }];
      }
    } catch (error) {
      console.error('[v0] Failed to get files:', error);
      throw error;
    }
  }

  async getFileContent(owner: string, repo: string, path: string): Promise<string> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const response = await this.octokit.repos.getContent({
        owner,
        repo,
        path,
      });

      if ('content' in response.data) {
        return Buffer.from(response.data.content, 'base64').toString();
      }
      throw new Error('Path is a directory');
    } catch (error) {
      console.error('[v0] Failed to get file content:', error);
      throw error;
    }
  }

  async createCommit(
    owner: string,
    repo: string,
    path: string,
    content: string,
    message: string,
    sha?: string
  ): Promise<any> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const encoded = Buffer.from(content).toString('base64');

      const response = await this.octokit.repos.createOrUpdateFileContents({
        owner,
        repo,
        path,
        message,
        content: encoded,
        sha,
      });

      return {
        success: true,
        sha: (response.data.content as any)?.sha || '',
        url: (response.data.content as any)?.html_url || '',
      };
    } catch (error) {
      console.error('[v0] Commit failed:', error);
      throw error;
    }
  }

  async createPullRequest(
    owner: string,
    repo: string,
    title: string,
    body: string,
    head: string,
    base: string = 'main'
  ): Promise<any> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const response = await this.octokit.pulls.create({
        owner,
        repo,
        title,
        body,
        head,
        base,
      });

      return {
        success: true,
        number: response.data.number,
        url: response.data.html_url,
      };
    } catch (error) {
      console.error('[v0] PR creation failed:', error);
      throw error;
    }
  }

  async getCommits(owner: string, repo: string, per_page: number = 10): Promise<any[]> {
    if (!this.octokit) throw new Error('GitHub token not set');

    try {
      const response = await this.octokit.repos.listCommits({
        owner,
        repo,
        per_page,
      });

      return response.data.map(commit => ({
        sha: commit.sha,
        message: commit.commit.message,
        author: commit.commit.author?.name,
        date: commit.commit.author?.date,
        url: commit.html_url,
      }));
    } catch (error) {
      console.error('[v0] Failed to get commits:', error);
      throw error;
    }
  }
}

export const githubManager = new GitHubManager();
