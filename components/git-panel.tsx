'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Loader2, GitBranch, Upload } from 'lucide-react';

interface CommitStatus {
  branch: string;
  modified: string[];
  created: string[];
  deleted: string[];
  staged: string[];
}

interface Commit {
  hash: string;
  message: string;
  author: string;
  date: string;
}

export default function GitPanel() {
  const [commitMessage, setCommitMessage] = useState('');
  const [gitName, setGitName] = useState('Code Master Bot');
  const [gitEmail, setGitEmail] = useState('bot@codemaster.local');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<CommitStatus | null>(null);
  const [commits, setCommits] = useState<Commit[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/git', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'status' }),
      });
      const data = await response.json();
      if (data.success) {
        setStatus(data.status);
      }
    } catch (err) {
      console.error('Failed to fetch status:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/git', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'log', data: { limit: 10 } }),
      });
      const data = await response.json();
      if (data.success) {
        setCommits(data.commits);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const handleConfigGit = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/git', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'config',
          data: { name: gitName, email: gitEmail },
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      // Fetch status after config
      await fetchStatus();
    } catch (err) {
      setError(`Config error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCommit = async () => {
    if (!commitMessage.trim()) {
      setError('Please enter a commit message');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/git', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'commit',
          data: { message: commitMessage, files: {} },
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      setCommitMessage('');
      await fetchStatus();
      await fetchHistory();
    } catch (err) {
      setError(`Commit error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  const handlePush = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/git', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'push',
          data: { remote: 'origin', branch: 'main' },
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error);
      }

      await fetchStatus();
    } catch (err) {
      setError(`Push error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Git Config */}
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <GitBranch className="h-5 w-5" />
          Git Configuration
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Git Name
            </label>
            <input
              type="text"
              value={gitName}
              onChange={(e) => setGitName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-slate-50 text-sm"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Git Email
            </label>
            <input
              type="email"
              value={gitEmail}
              onChange={(e) => setGitEmail(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-slate-50 text-sm"
              placeholder="your@email.com"
            />
          </div>

          <Button
            onClick={handleConfigGit}
            disabled={loading}
            className="w-full bg-slate-700 hover:bg-slate-600"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Configuring...
              </>
            ) : (
              'Configure Git'
            )}
          </Button>
        </div>
      </div>

      {/* Commit Section */}
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Commit Changes</h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Commit Message
            </label>
            <Textarea
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="e.g., 'Fix bug in authentication', 'Add new feature'"
              className="h-20 resize-none bg-slate-700 border-slate-600 text-slate-50 placeholder:text-slate-500"
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={handleCommit}
              disabled={loading || !commitMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Committing...
                </>
              ) : (
                'Commit'
              )}
            </Button>

            <Button
              onClick={handlePush}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white gap-2"
            >
              <Upload className="h-4 w-4" />
              Push to Remote
            </Button>
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-900/30 border border-red-700/50 text-red-300 text-sm flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Status & History */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Button
          onClick={() => {
            fetchStatus();
            setShowHistory(false);
          }}
          variant="outline"
          className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
        >
          Check Status
        </Button>

        <Button
          onClick={() => {
            fetchHistory();
            setShowHistory(true);
          }}
          variant="outline"
          className="w-full border-slate-600 text-slate-300 hover:bg-slate-800"
        >
          View History
        </Button>
      </div>

      {/* Status Display */}
      {status && !showHistory && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="font-semibold text-white mb-4">Repository Status</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-slate-400">Current Branch:</span>
              <span className="ml-2 text-blue-400 font-mono">{status.branch}</span>
            </div>
            {status.modified.length > 0 && (
              <div>
                <span className="text-slate-400">Modified Files:</span>
                <div className="ml-2 text-yellow-400 font-mono text-xs">
                  {status.modified.join(', ')}
                </div>
              </div>
            )}
            {status.created.length > 0 && (
              <div>
                <span className="text-slate-400">New Files:</span>
                <div className="ml-2 text-green-400 font-mono text-xs">
                  {status.created.join(', ')}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Commit History */}
      {showHistory && commits.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="font-semibold text-white mb-4">Commit History</h3>
          <div className="space-y-3">
            {commits.map((commit) => (
              <div key={commit.hash} className="border-l-2 border-blue-500 pl-4 py-2">
                <div className="font-mono text-xs text-blue-400 mb-1">
                  {commit.hash.slice(0, 8)}
                </div>
                <div className="text-sm text-slate-300 mb-1">{commit.message}</div>
                <div className="text-xs text-slate-500">
                  {commit.author} • {commit.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
