import { ModelManager } from '@/lib/model-manager';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const provider = url.searchParams.get('provider');
    const specialization = url.searchParams.get('specialization');

    let models;

    if (specialization) {
      models = ModelManager.getModelsBySpecialization(specialization);
    } else if (provider) {
      models = ModelManager.listModels({ provider: provider as any, available: true });
    } else {
      models = ModelManager.listModels({ available: true });
    }

    return Response.json({
      count: models.length,
      models: models.map(m => ({
        id: m.id,
        name: m.name,
        provider: m.provider,
        description: m.description,
        speed: m.speed,
        maxTokens: m.maxTokens,
        specialization: m.specialization,
      })),
    });
  } catch (error) {
    console.error('[v0] Models API error:', error);
    return Response.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch models' },
      { status: 500 }
    );
  }
}
