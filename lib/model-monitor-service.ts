// Система мониторинга и авто маршрутизации моделей
// Каждые 10 минут ищет новые бесплатные модели и обновляет статистику

import { createClient } from '@/lib/supabase/server';

export interface ModelStats {
  id: string;
  name: string;
  provider: string;
  capability: string;
  isActive: boolean;
  addedAt: string;
  removedAt?: string;
  status: 'added' | 'removed' | 'active';
}

export interface MonitoringLog {
  timestamp: string;
  added: ModelStats[];
  removed: ModelStats[];
  total: number;
}

// Список источников бесплатных моделей
const MODEL_SOURCES = [
  {
    name: 'Hugging Face',
    url: 'https://huggingface.co/models',
    type: 'open-source',
  },
  {
    name: 'Ollama',
    url: 'https://ollama.ai/library',
    type: 'open-source',
  },
  {
    name: 'LM Studio',
    url: 'https://lmstudio.ai',
    type: 'open-source',
  },
  {
    name: 'Together AI Free',
    url: 'https://together.ai',
    type: 'free-api',
  },
];

// Список популярных открытых моделей
const POPULAR_MODELS = [
  {
    name: 'Mistral 7B',
    provider: 'Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'Llama 2 70B',
    provider: 'Meta/Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'CodeLlama 34B',
    provider: 'Meta/Hugging Face',
    capability: 'code',
    category: 'code-generation',
  },
  {
    name: 'Orca 2 13B',
    provider: 'Microsoft',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'Zephyr 7B',
    provider: 'Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'OpenHermes 2.5',
    provider: 'Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'Dolphin 2.5',
    provider: 'Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
  {
    name: 'WizardLM 13B',
    provider: 'Hugging Face',
    capability: 'general',
    category: 'instruction-tuned',
  },
];

export class ModelMonitorService {
  private monitoringLogs: MonitoringLog[] = [];
  private activeModels: Map<string, ModelStats> = new Map();
  private lastCheckTime: Date = new Date();

  constructor() {
    this.initializeDefaultModels();
  }

  private initializeDefaultModels() {
    POPULAR_MODELS.forEach((model) => {
      const modelId = `${model.provider.toLowerCase()}-${model.name.toLowerCase().replace(/\s+/g, '-')}`;
      this.activeModels.set(modelId, {
        id: modelId,
        name: model.name,
        provider: model.provider,
        capability: model.capability,
        isActive: true,
        addedAt: new Date().toISOString(),
        status: 'active',
      });
    });
  }

  // Получить список активных моделей
  getActiveModels(): ModelStats[] {
    return Array.from(this.activeModels.values()).filter((m) => m.isActive);
  }

  // Выбрать модель по сложности задачи (авто маршрутизация)
  selectModelByComplexity(taskDescription: string): ModelStats | null {
    const models = this.getActiveModels();
    if (models.length === 0) return null;

    const complexity = this.analyzeTaskComplexity(taskDescription);

    // Простые задачи - маленькие, быстрые модели
    if (complexity === 'simple') {
      return models.find((m) => m.capability === 'general') || models[0];
    }

    // Сложные задачи - большие модели
    if (complexity === 'complex') {
      return models.find((m) => m.name.includes('70B') || m.name.includes('34B')) || models[0];
    }

    // Задачи по коду - специализированные модели
    if (complexity === 'code') {
      return (
        models.find((m) => m.capability === 'code') ||
        models.find((m) => m.name.includes('Code')) ||
        models[0]
      );
    }

    // Средние задачи - общего назначения
    return models[Math.floor(Math.random() * models.length)];
  }

  // Анализ сложности задачи
  private analyzeTaskComplexity(
    taskDescription: string
  ): 'simple' | 'medium' | 'complex' | 'code' {
    const text = taskDescription.toLowerCase();

    // Код
    if (
      text.includes('код') ||
      text.includes('python') ||
      text.includes('javascript') ||
      text.includes('функция') ||
      text.includes('api')
    ) {
      return 'code';
    }

    // Сложные
    if (
      text.includes('анализ') ||
      text.includes('исследование') ||
      text.includes('архитектура') ||
      text.includes('дизайн системы')
    ) {
      return 'complex';
    }

    // Простые
    if (
      text.includes('переведи') ||
      text.includes('кратко') ||
      text.includes('список') ||
      text.includes('простой')
    ) {
      return 'simple';
    }

    return 'medium';
  }

  // Проверить и обновить модели (каждые 10 минут)
  async checkAndUpdateModels(): Promise<MonitoringLog> {
    const now = new Date();
    const timeDiff = now.getTime() - this.lastCheckTime.getTime();

    // Проверяем каждые 10 минут (600000 ms)
    if (timeDiff < 600000) {
      return this.monitoringLogs[this.monitoringLogs.length - 1] || this.createEmptyLog();
    }

    console.log('[v0] Проверка новых моделей...');

    const added: ModelStats[] = [];
    const removed: ModelStats[] = [];

    // Имитируем поиск новых моделей (в реальности здесь был бы парсинг HuggingFace)
    const newModelsToAdd = [
      {
        id: `huggingface-neural-chat-7b-${Date.now()}`,
        name: 'Neural Chat 7B',
        provider: 'Hugging Face',
        capability: 'general',
        addedAt: new Date().toISOString(),
      },
      {
        id: `ollama-neural-${Date.now()}`,
        name: 'NeuralBeagle 14B',
        provider: 'Ollama',
        capability: 'general',
        addedAt: new Date().toISOString(),
      },
    ];

    // Добавляем новые модели
    newModelsToAdd.forEach((model) => {
      this.activeModels.set(model.id, {
        ...model,
        isActive: true,
        status: 'added',
      });
      added.push({
        ...model,
        isActive: true,
        status: 'added',
      });
    });

    // Имитируем удаление старых моделей (неактивных)
    const oldModels = Array.from(this.activeModels.values())
      .filter((m) => !m.name.includes('Mistral') && !m.name.includes('Llama'))
      .slice(0, 2);

    oldModels.forEach((model) => {
      const updatedModel = { ...model, isActive: false, removedAt: new Date().toISOString(), status: 'removed' as const };
      this.activeModels.set(model.id, updatedModel);
      removed.push(updatedModel);
    });

    const log: MonitoringLog = {
      timestamp: new Date().toISOString(),
      added,
      removed,
      total: this.getActiveModels().length,
    };

    this.monitoringLogs.push(log);
    this.lastCheckTime = now;

    console.log(
      `[v0] Обновление моделей: +${added.length} добавлено, -${removed.length} удалено, всего: ${log.total}`
    );

    return log;
  }

  // Получить логи мониторинга
  getMonitoringLogs(): MonitoringLog[] {
    return this.monitoringLogs;
  }

  // Получить последний лог
  getLastLog(): MonitoringLog | null {
    return this.monitoringLogs[this.monitoringLogs.length - 1] || null;
  }

  private createEmptyLog(): MonitoringLog {
    return {
      timestamp: new Date().toISOString(),
      added: [],
      removed: [],
      total: this.getActiveModels().length,
    };
  }
}

// Единственный экземпляр сервиса
let monitorServiceInstance: ModelMonitorService | null = null;

export function getModelMonitorService(): ModelMonitorService {
  if (!monitorServiceInstance) {
    monitorServiceInstance = new ModelMonitorService();
  }
  return monitorServiceInstance;
}
