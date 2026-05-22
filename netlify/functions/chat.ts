import { GoogleGenAI } from '@google/genai';

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ response: 'AI service is not configured.' }, { status: 503 });
  }

  let body: { messages?: Array<{ role: string; content: string }> };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const messages = body.messages ?? [];
  if (messages.length === 0) {
    return Response.json({ error: 'No messages provided.' }, { status: 400 });
  }

  const ai = new GoogleGenAI({ apiKey });

  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }],
  }));

  const lastMessage = messages[messages.length - 1];

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.0-flash',
      system: 'You are a helpful AI assistant on a portfolio website for an AI engineer and researcher with 10 years of experience. Answer questions about AI, machine learning, the portfolio projects, or any general topic the user asks about. Be friendly, concise, and knowledgeable.',
      history,
    });

    const result = await chat.sendMessage({ message: lastMessage.content });
    return Response.json({ response: result.text });
  } catch (err) {
    console.error('Gemini API error:', err);
    return Response.json({ response: 'Sorry, I encountered an error. Please try again.' }, { status: 500 });
  }
}

export const config = { path: '/api/chat' };
