import { streamText } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { получитьМодельПоТипу, МОДЕЛИ } from '@/lib/models';
import { createClient } from '@/lib/supabase/server';
import { saveMessage } from '@/lib/supabase/chat';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

function определитьТипЗадачи(сообщение: string): string {
  const текст = сообщение.toLowerCase();

  if (
    текст.includes('код') ||
    текст.includes('функция') ||
    текст.includes('программ')
  ) {
    return 'генерация_кода';
  }
  if (текст.includes('дизайн') || текст.includes('ui') || текст.includes('компонент')) {
    return 'ui_дизайн';
  }
  if (текст.includes('документ') || текст.includes('readme')) {
    return 'документация';
  }
  if (текст.includes('анализ') || текст.includes('ошибк') || текст.includes('баг')) {
    return 'код_анализ';
  }
  if (текст.includes('архитектур') || текст.includes('структур')) {
    return 'архитектура';
  }

  return 'общие_вопросы';
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    
    // Проверяем сессию
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return Response.json({ ошибка: 'Не авторизован' }, { status: 401 });
    }

    const { сообщение, модель, автоРежим, sessionId } = await request.json();

    if (!сообщение) {
      return Response.json({ ошибка: 'Сообщение не может быть пустым' }, { status: 400 });
    }

    // Определяем тип задачи
    const типЗадачи = определитьТипЗадачи(сообщение);

    // Выбираем модель
    let выбраннаяМодель = модель;
    if (!выбраннаяМодель && автоРежим) {
      const рекомендованная = получитьМодельПоТипу(типЗадачи);
      выбраннаяМодель = рекомендованная.id;
    }

    if (!выбраннаяМодель) {
      выбраннаяМодель = 'groq:mixtral-8x7b';
    }

    // Получаем информацию о модели
    const модельИнфо = МОДЕЛИ.find(m => m.id === выбраннаяМодель);
    const модельНазвание = модельИнфо?.название || 'AI Модель';

    // Извлекаем ID модели из Groq
    const groqМоделB = выбраннаяМодель.includes('llama-3-70b')
      ? 'llama-3-70b-8192'
      : 'mixtral-8x7b-32768';

    // Системный промпт на русском
    const системныйПромпт = `Ты полезный AI ассистент, аналог v0. 
Помогай создавать код, дизайн, документацию и другое.
Отвечай на русском языке.
Будь креативным и профессиональным.
Когда нужно выдавать код - оборачивай его в блоки кода.
Когда создаешь UI компоненты - используй React, Tailwind CSS и современные подходы.`;

    // Генерируем ответ
    const { textStream } = await streamText({
      model: groq(groqМоделB),
      system: системныйПромпт,
      messages: [
        {
          role: 'user',
          content: сообщение,
        },
      ],
      temperature: 0.7,
    });

    // Собираем весь ответ
    let полныйОтвет = '';
    for await (const chunk of textStream) {
      полныйОтвет += chunk;
    }

    // Сохраняем сообщения в Supabase
    if (sessionId) {
      try {
        await saveMessage(sessionId, session.user.id, сообщение, 'user');
        await saveMessage(sessionId, session.user.id, полныйОтвет, 'assistant', модельНазвание);
      } catch (saveError) {
        console.error('[v0] Ошибка при сохранении сообщений:', saveError);
        // Продолжаем даже если не удалось сохранить
      }
    }

    return Response.json({
      ответ: полныйОтвет,
      используемаяМодель: модельНазвание,
      типЗадачи,
    });
  } catch (ошибка) {
    console.error('[v0] Ошибка в API:', ошибка);
    return Response.json(
      { ошибка: 'Ошибка при обработке запроса' },
      { status: 500 }
    );
  }
}
