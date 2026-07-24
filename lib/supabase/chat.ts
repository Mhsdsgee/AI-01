import { createClient } from './client';

export async function saveMessage(
  sessionId: string,
  userId: string,
  content: string,
  role: 'user' | 'assistant',
  modelUsed?: string
) {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      session_id: sessionId,
      user_id: userId,
      content,
      role,
      model_used: modelUsed,
    })
    .select();

  if (error) throw error;
  return data;
}

export async function getSessionMessages(sessionId: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data;
}

export async function createSession(userId: string, title: string = 'New Chat') {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('chat_sessions')
    .insert({
      user_id: userId,
      title,
    })
    .select();

  if (error) throw error;
  return data?.[0];
}

export async function getUserSessions(userId: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('chat_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function updateSessionTitle(sessionId: string, title: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('chat_sessions')
    .update({ title, updated_at: new Date() })
    .eq('id', sessionId)
    .select();

  if (error) throw error;
  return data?.[0];
}
