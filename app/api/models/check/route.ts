import { modelMonitor } from '@/lib/model-monitor';

export async function GET() {
  try {
    const newModels = await modelMonitor.checkForNewModels();
    
    return Response.json({
      success: true,
      found: newModels.length,
      models: newModels,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('[v0] Model check error:', error);
    return Response.json(
      { error: 'Model check failed' },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    // Запуск проверки моделей
    const newModels = await modelMonitor.checkForNewModels();
    
    // Логируем каждую новую модель
    for (const model of newModels) {
      await modelMonitor.logModelUpdate(model.id, 'added');
    }

    return Response.json({
      success: true,
      added: newModels.length,
      models: newModels,
    });
  } catch (error) {
    console.error('[v0] Model registration error:', error);
    return Response.json(
      { error: 'Model registration failed' },
      { status: 500 }
    );
  }
}
