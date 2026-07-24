interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  contextWindow: number;
  costPerMillion: number;
  rating: number;
  lastUpdated: Date;
}

class ModelMonitor {
  private lastCheck: Date = new Date();
  private updateInterval: number = 24 * 60 * 60 * 1000; // 24 часа

  async checkForNewModels(): Promise<ModelInfo[]> {
    const now = new Date();
    
    // Проверяем, прошло ли достаточно времени с последней проверки
    if (now.getTime() - this.lastCheck.getTime() < this.updateInterval) {
      console.log('[v0] Model check skipped - recent check');
      return [];
    }

    try {
      console.log('[v0] Checking for new models from OpenRouter...');
      const newModels = await this.fetchModelsFromOpenRouter();
      this.lastCheck = now;
      return newModels;
    } catch (error) {
      console.error('[v0] Model monitoring error:', error);
      return [];
    }
  }

  private async fetchModelsFromOpenRouter(): Promise<ModelInfo[]> {
    try {
      const response = await fetch('https://openrouter.ai/api/v1/models', {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY || ''}`,
        },
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const data = await response.json();
      const models: ModelInfo[] = [];

      if (data.data && Array.isArray(data.data)) {
        for (const model of data.data) {
          models.push({
            id: model.id,
            name: model.name,
            provider: model.moderation ? 'OpenRouter' : 'OpenRouter',
            contextWindow: model.context_length || 4000,
            costPerMillion: model.pricing?.prompt || 0,
            rating: 0,
            lastUpdated: new Date(),
          });
        }
      }

      return models;
    } catch (error) {
      console.error('[v0] Failed to fetch from OpenRouter:', error);
      return [];
    }
  }

  async fetchFromHuggingFace(): Promise<ModelInfo[]> {
    try {
      const response = await fetch(
        'https://huggingface.co/api/models?sort=trending&direction=-1&limit=50',
        {
          headers: {
            'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY || ''}`,
          },
        }
      );

      if (!response.ok) return [];

      const models = await response.json();
      return models.map((model: any) => ({
        id: model.id,
        name: model.id.split('/')[1],
        provider: 'HuggingFace',
        contextWindow: 4000,
        costPerMillion: 0,
        rating: model.downloads || 0,
        lastUpdated: new Date(),
      }));
    } catch (error) {
      console.error('[v0] HuggingFace fetch error:', error);
      return [];
    }
  }

  async getRecommendedModels(): Promise<ModelInfo[]> {
    return [
      {
        id: 'groq:mixtral-8x7b',
        name: 'Mixtral 8x7B (Groq)',
        provider: 'Groq',
        contextWindow: 32000,
        costPerMillion: 0,
        rating: 5,
        lastUpdated: new Date(),
      },
      {
        id: 'groq:llama-3-70b',
        name: 'Llama 3 70B (Groq)',
        provider: 'Groq',
        contextWindow: 8000,
        costPerMillion: 0,
        rating: 5,
        lastUpdated: new Date(),
      },
      {
        id: 'openrouter:deepseek-coder',
        name: 'DeepSeek Coder',
        provider: 'OpenRouter',
        contextWindow: 4000,
        costPerMillion: 0.5,
        rating: 4.8,
        lastUpdated: new Date(),
      },
    ];
  }

  async logModelUpdate(modelId: string, status: 'added' | 'updated' | 'deprecated'): Promise<void> {
    try {
      // Логируем обновление в БД или файл
      const logEntry = {
        modelId,
        status,
        timestamp: new Date().toISOString(),
      };

      console.log('[v0] Model update logged:', logEntry);

      // Здесь можно добавить запись в БД
      // await db.logs.create(logEntry);
    } catch (error) {
      console.error('[v0] Failed to log model update:', error);
    }
  }
}

export const modelMonitor = new ModelMonitor();
