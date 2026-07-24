import { streamText } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { TaskClassifier } from '@/lib/task-classifier';
import { ModelManager } from '@/lib/model-manager';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { message, userSelectedModel, autoMode = true } = await request.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400 }
      );
    }

    // Классифицируем задачу
    const classified = TaskClassifier.classifyTask(message);
    
    // Выбираем модель
    let selectedModelId = userSelectedModel;
    let usingAutoSelection = false;

    if (!selectedModelId) {
      if (autoMode) {
        // Автоматический выбор на основе типа задачи
        selectedModelId = ModelManager.selectModel(classified.type);
        usingAutoSelection = true;
      } else {
        // Используем рекомендованную модель по умолчанию
        const taskTypeToModel: Record<string, string> = {
          CODE_GENERATION: 'groq:mixtral-8x7b',
          CODE_REFACTORING: 'groq:mixtral-8x7b',
          UI_DESIGN: 'groq:mixtral-8x7b',
          DOCUMENTATION: 'groq:mixtral-8x7b',
          CODE_ANALYSIS: 'groq:mixtral-8x7b',
          ARCHITECTURE: 'groq:llama-3-70b',
        };
        selectedModelId = taskTypeToModel[classified.type] || 'groq:mixtral-8x7b';
      }
    }

    // Получаем информацию о модели
    const modelInfo = ModelManager.getModelInfo(selectedModelId);
    if (!modelInfo) {
      return new Response(
        JSON.stringify({ error: 'Model not found' }),
        { status: 404 }
      );
    }

    // Преобразуем ID модели в Groq model string
    const groqModel = 
      selectedModelId === 'groq:mixtral-8x7b' ? 'mixtral-8x7b-32768' :
      selectedModelId === 'groq:llama-3-70b' ? 'llama-3-70b-8192' :
      'mixtral-8x7b-32768';

    const systemPrompt = TaskClassifier.getSystemPrompt(classified.type);
    const contextual = TaskClassifier.getContextualInstructions(classified.type);

    const stream = await streamText({
      model: groq(groqModel),
      system: `${systemPrompt}\n\n${contextual}`,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: classified.type === 'CODE_GENERATION' ? 0.2 : 0.7,
    });

    // Добавляем метаданные в начало потока
    const encoder = new TextEncoder();
    const metadataChunk = encoder.encode(
      JSON.stringify({
        type: 'metadata',
        taskType: classified.type,
        taskDescription: classified.description,
        confidence: classified.confidence,
        selectedModel: selectedModelId,
        modelName: modelInfo.name,
        modelProvider: modelInfo.provider,
        autoSelected: usingAutoSelection,
      }) + '\n'
    );

    // Создаем комбинированный stream с метаданными
    const combinedStream = new ReadableStream({
      async start(controller) {
        controller.enqueue(metadataChunk);

        for await (const chunk of stream.textStream) {
          controller.enqueue(
            encoder.encode(
              JSON.stringify({
                type: 'content',
                data: chunk,
              }) + '\n'
            )
          );
        }

        controller.close();
      },
    });

    return new Response(combinedStream, {
      headers: {
        'Content-Type': 'application/x-ndjson',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('[v0] Generation error:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Generation failed',
      }),
      { status: 500 }
    );
  }
}
