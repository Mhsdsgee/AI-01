import { TaskClassifier } from '@/lib/task-classifier';
import { ModelManager } from '@/lib/model-manager';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return Response.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Классифицируем задачу
    const classified = TaskClassifier.classifyTask(message);

    // Получаем список доступных моделей
    const availableModels = ModelManager.listModels({ available: true });

    // Готовим рекомендации
    const recommendations = availableModels.map(model => ({
      id: model.id,
      name: model.name,
      provider: model.provider,
      speed: model.speed,
      isRecommended: model.id === ModelManager.selectModel(classified.type),
      specialization: model.specialization,
    }));

    return Response.json({
      taskType: classified.type,
      description: classified.description,
      confidence: classified.confidence,
      recommendedModel: classified.recommendedModel,
      keywords: classified.keywords,
      availableModels: recommendations,
      taskPrompt: TaskClassifier.getTaskPrompt(classified.type),
    });
  } catch (error) {
    console.error('[v0] Task analysis error:', error);
    return Response.json(
      { error: error instanceof Error ? error.message : 'Analysis failed' },
      { status: 500 }
    );
  }
}
