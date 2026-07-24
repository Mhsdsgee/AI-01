'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Loader2, Zap, Brain, Cpu } from 'lucide-react';

interface Model {
  id: string;
  name: string;
  provider: string;
  speed: 'slow' | 'medium' | 'fast';
  isRecommended?: boolean;
}

interface TaskMetadata {
  type: string;
  description: string;
  confidence: number;
  selectedModel: string;
  modelName: string;
  modelProvider: string;
  autoSelected: boolean;
}

export default function AIAssistant() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState('');
  const [autoMode, setAutoMode] = useState(true);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [models, setModels] = useState<Model[]>([]);
  const [metadata, setMetadata] = useState<TaskMetadata | null>(null);

  // Загружаем список моделей при загрузке компонента
  useEffect(() => {
    fetch('/api/models')
      .then(res => res.json())
      .then(data => setModels(data.models))
      .catch(err => console.error('[v0] Failed to load models:', err));
  }, []);

  // Анализируем задачу при изменении сообщения
  const analyzeTask = async (text: string) => {
    if (!text.trim()) return;

    setAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('[v0] Task analysis:', data);
      }
    } catch (err) {
      console.error('[v0] Analysis error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  // Дебаунс анализа задачи
  useEffect(() => {
    const timer = setTimeout(() => {
      if (message.length > 10) {
        analyzeTask(message);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [message]);

  const handleGenerate = async () => {
    if (!message.trim()) {
      setError('Please enter a message');
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');
    setMetadata(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          userSelectedModel: !autoMode ? selectedModel : undefined,
          autoMode,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      let fullResponse = '';

      if (response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.trim()) {
              try {
                const parsed = JSON.parse(line);
                if (parsed.type === 'metadata') {
                  setMetadata(parsed);
                  console.log('[v0] Model metadata:', parsed);
                } else if (parsed.type === 'content') {
                  fullResponse += parsed.data;
                  setResponse(prev => prev + parsed.data);
                }
              } catch {
                // Ignore parsing errors for partial chunks
              }
            }
          }
        }
      }
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : String(err)}`);
      console.error('[v0] Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Brain className="h-5 w-5 text-blue-500" />
          AI Assistant
        </h2>

        <div className="space-y-4">
          {/* Mode Selection */}
          <div className="flex gap-2">
            <button
              onClick={() => setAutoMode(true)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition ${
                autoMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <Cpu className="h-4 w-4 inline mr-2" />
              Auto Mode
            </button>
            <button
              onClick={() => setAutoMode(false)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition ${
                !autoMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <Cpu className="h-4 w-4 inline mr-2" />
              Manual Mode
            </button>
          </div>

          {/* Model Selection - only in manual mode */}
          {!autoMode && (
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">
                Select Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-slate-50 text-sm"
              >
                <option value="">Choose a model...</option>
                {models.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.provider}) - {m.speed}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Message Input */}
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">
              Your Request
            </label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Generate code, design UI, write documentation, analyze code, design architecture..."
              className="h-24 font-mono text-sm resize-none bg-slate-700 border-slate-600 text-slate-50 placeholder:text-slate-500"
              disabled={loading}
            />
            {analyzing && (
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                Analyzing task...
              </p>
            )}
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={loading || !message.trim() || (!autoMode && !selectedModel)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Generate with AI
              </>
            )}
          </Button>

          {error && (
            <div className="p-3 rounded-md bg-red-900/30 border border-red-700/50 text-red-300 text-sm flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Task Metadata */}
      {metadata && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/30 p-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-400">Task Type</p>
              <p className="text-white font-semibold">{metadata.type}</p>
            </div>
            <div>
              <p className="text-slate-400">Model Used</p>
              <p className="text-white font-semibold">{metadata.modelName}</p>
            </div>
            <div>
              <p className="text-slate-400">Confidence</p>
              <p className="text-white font-semibold">
                {(metadata.confidence * 100).toFixed(0)}%
              </p>
            </div>
            <div>
              <p className="text-slate-400">Selection</p>
              <p className="text-white font-semibold">
                {metadata.autoSelected ? 'Auto' : 'Manual'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Response */}
      {response && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">
            AI Response
          </h3>
          <div className="bg-slate-900 p-4 rounded-md overflow-auto max-h-96 text-slate-50 text-sm border border-slate-700 whitespace-pre-wrap font-mono">
            {response}
          </div>
          <Button
            onClick={() => {
              navigator.clipboard.writeText(response);
            }}
            className="mt-4 w-full bg-slate-700 hover:bg-slate-600 text-white"
          >
            Copy to Clipboard
          </Button>
        </div>
      )}
    </div>
  );
}
