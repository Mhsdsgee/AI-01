export type ModelProvider = 'groq' | 'deepseek' | 'mixtral' | 'openrouter';
export type ModelId = string;

export interface Model {
  id: ModelId;
  provider: ModelProvider;
  name: string;
  description: string;
  maxTokens: number;
  costPer1kTokens?: number;
  speed: 'slow' | 'medium' | 'fast';
  specialization: string[];
  available: boolean;
}

export interface ModelConfig {
  provider: ModelProvider;
  apiKey?: string;
  baseUrl?: string;
}

export interface GenerationOptions {
  model?: ModelId; // Если не указано, система выберет автоматически
  manualMode?: boolean; // true = пользователь выбирал модель вручную
  temperature?: number;
  maxTokens?: number;
}

const MODELS_REGISTRY: Record<ModelId, Model> = {
  // Groq - самые быстрые
  'groq:mixtral-8x7b': {
    id: 'groq:mixtral-8x7b',
    provider: 'groq',
    name: 'Mixtral 8x7B (Groq)',
    description: 'Быстрый и мощный, отличен для большинства задач',
    maxTokens: 32000,
    speed: 'fast',
    specialization: ['code-analysis', 'architecture', 'general'],
    available: true,
  },
  'groq:llama-3-70b': {
    id: 'groq:llama-3-70b',
    provider: 'groq',
    name: 'Llama 3 70B (Groq)',
    description: 'Самая мощная модель Groq, высокая точность',
    maxTokens: 8192,
    speed: 'fast',
    specialization: ['code-analysis', 'complex-tasks', 'reasoning'],
    available: true,
  },

  // DeepSeek - лучше всего для кода
  'deepseek:coder': {
    id: 'deepseek:coder',
    provider: 'deepseek',
    name: 'DeepSeek Coder',
    description: 'Специализирован на кодировании, отличен для генерации и рефакторинга',
    maxTokens: 4096,
    speed: 'medium',
    specialization: ['code-generation', 'code-refactoring', 'code-review'],
    available: true,
  },

  // Mixtral - универсальный
  'mixtral:8x7b': {
    id: 'mixtral:8x7b',
    provider: 'mixtral',
    name: 'Mixtral 8x7B',
    description: 'Универсальная модель, отличен для дизайна и документации',
    maxTokens: 32000,
    speed: 'medium',
    specialization: ['ui-design', 'documentation', 'creative-tasks'],
    available: true,
  },
};

export class ModelManager {
  private static config: Map<ModelProvider, ModelConfig> = new Map();

  static initialize(configs: Record<ModelProvider, ModelConfig>) {
    Object.entries(configs).forEach(([provider, config]) => {
      this.config.set(provider as ModelProvider, config);
    });
  }

  static getModel(modelId: ModelId): Model | null {
    return MODELS_REGISTRY[modelId] || null;
  }

  static listModels(filter?: { provider?: ModelProvider; available?: boolean }): Model[] {
    return Object.values(MODELS_REGISTRY).filter(model => {
      if (filter?.provider && model.provider !== filter.provider) return false;
      if (filter?.available !== undefined && model.available !== filter.available) return false;
      return true;
    });
  }

  static selectModel(
    taskType: string,
    preferredProvider?: ModelProvider
  ): ModelId {
    // Если пользователь указал предпочитаемую модель, используем её
    if (preferredProvider) {
      const models = this.listModels({ provider: preferredProvider, available: true });
      if (models.length > 0) {
        return models[0].id;
      }
    }

    // Выбираем оптимальную модель в зависимости от типа задачи
    const taskToModel: Record<string, ModelId> = {
      CODE_GENERATION: 'deepseek:coder',
      CODE_REFACTORING: 'deepseek:coder',
      UI_DESIGN: 'mixtral:8x7b',
      DOCUMENTATION: 'mixtral:8x7b',
      CODE_ANALYSIS: 'groq:mixtral-8x7b',
      ARCHITECTURE: 'groq:llama-3-70b',
    };

    const selectedModel = taskToModel[taskType];
    
    // Проверяем доступность и возвращаем fallback если нужно
    if (selectedModel && this.getModel(selectedModel)?.available) {
      return selectedModel;
    }

    // Fallback на первую доступную модель
    const availableModels = this.listModels({ available: true });
    return availableModels[0]?.id || 'groq:mixtral-8x7b';
  }

  static getModelInfo(modelId: ModelId) {
    const model = this.getModel(modelId);
    if (!model) return null;

    return {
      ...model,
      config: this.config.get(model.provider),
    };
  }

  static getProviderConfig(provider: ModelProvider): ModelConfig | null {
    return this.config.get(provider) || null;
  }

  static isModelAvailable(modelId: ModelId): boolean {
    const model = this.getModel(modelId);
    return model?.available ?? false;
  }

  static getModelsBySpecialization(specialization: string): Model[] {
    return Object.values(MODELS_REGISTRY).filter(
      model =>
        model.specialization.includes(specialization) && model.available
    );
  }

  static updateModelAvailability(modelId: ModelId, available: boolean) {
    const model = MODELS_REGISTRY[modelId];
    if (model) {
      model.available = available;
    }
  }
}
