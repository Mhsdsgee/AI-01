'use client';

import { useState } from 'react';
import { Code, Eye, Copy, Download, Loader2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

interface PreviewPanelProps {
  код?: string;
  html?: string;
  дизайн?: string;
  загрузка?: boolean;
  типЗадачи?: string;
}

export default function PreviewPanel({
  код,
  html,
  дизайн,
  загрузка = false,
  типЗадачи = 'КОД',
}: PreviewPanelProps) {
  const [режимПревью, setРежимПревью] = useState<'превью' | 'код'>('превью');
  const [скопировано, setСкопировано] = useState(false);

  const копировать = async (текст: string) => {
    await navigator.clipboard.writeText(текст);
    setСкопировано(true);
    setTimeout(() => setСкопировано(false), 2000);
  };

  if (!код && !html && !дизайн) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-900/20 border-l border-slate-800">
        <Eye className="w-12 h-12 mb-4 opacity-50" />
        <p className="text-sm">Здесь будет превью вашей разработки</p>
        <p className="text-xs text-slate-500 mt-2">Отправьте задание для начала</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900/20 border-l border-slate-800">
      {/* Header */}
      <div className="border-b border-slate-800 p-4 bg-slate-900/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-white">Превью</span>
            <span className="text-xs px-2 py-1 rounded-md bg-blue-900/30 text-blue-300">
              {типЗадачи}
            </span>
          </div>
          {загрузка && (
            <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
          )}
        </div>

        <Tabs value={режимПревью} onValueChange={(v) => setРежимПревью(v as any)}>
          <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
            <TabsTrigger value="превью" className="text-xs">
              <Eye className="w-3 h-3 mr-1" />
              Превью
            </TabsTrigger>
            <TabsTrigger value="код" className="text-xs">
              <Code className="w-3 h-3 mr-1" />
              Код
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {режимПревью === 'превью' ? (
          <div className="p-4">
            {html ? (
              <div className="bg-white rounded-lg overflow-hidden border border-slate-700 shadow-lg">
                <iframe
                  srcDoc={html}
                  className="w-full h-96 border-none"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            ) : дизайн ? (
              <div className="bg-white rounded-lg p-6 border border-slate-700">
                <img
                  src={дизайн}
                  alt="дизайн превью"
                  className="w-full h-auto rounded"
                />
              </div>
            ) : (
              <div className="p-6 bg-slate-800/50 rounded-lg border border-slate-700">
                <pre className="text-xs text-slate-300 overflow-auto">
                  {код}
                </pre>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4">
            {код && (
              <div className="rounded-lg overflow-hidden border border-slate-700">
                <SyntaxHighlighter
                  language={дизайнИлиКод()}
                  style={atomOneDark}
                  customStyle={{
                    margin: 0,
                    padding: '1rem',
                    fontSize: '12px',
                    borderRadius: 0,
                  }}
                >
                  {код}
                </SyntaxHighlighter>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      {код && (
        <div className="border-t border-slate-800 p-3 bg-slate-900/50 flex gap-2">
          <button
            onClick={() => копировать(код)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
          >
            <Copy className="w-4 h-4" />
            {скопировано ? 'Скопировано' : 'Копировать'}
          </button>
          <button
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
            onClick={() => {
              const blob = new Blob([код], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `файл.${дизайнИлиКод()}`;
              a.click();
            }}
          >
            <Download className="w-4 h-4" />
            Скачать
          </button>
        </div>
      )}
    </div>
  );

  function дизайнИлиКод() {
    if (код?.includes('function ') || код?.includes('const ')) return 'javascript';
    if (код?.includes('<div') || код?.includes('<html')) return 'html';
    if (код?.includes('class ')) return 'css';
    return 'typescript';
  }
}
