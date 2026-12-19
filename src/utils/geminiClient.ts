export async function serverGenerateContent(options: {
  prompt?: string;
  contents?: any;
  model?: string;
  systemInstruction?: string;
  responseFormat?: any;
}): Promise<string> {
  try {
    const res = await fetch('/api/gemini/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options)
    });
    const data = await res.json();
    if (data.success) {
      return data.text;
    }
    throw new Error(data.error || 'Gemini generation failed');
  } catch (e: any) {
    console.warn('Server Gemini generate error:', e);
    throw e;
  }
}

export async function serverChat(options: {
  message: string;
  history?: { role: 'user' | 'model'; content?: string; parts?: { text: string }[] }[];
  model?: string;
  systemInstruction?: string;
}): Promise<string> {
  try {
    const res = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options)
    });
    const data = await res.json();
    if (data.success) {
      return data.text;
    }
    throw new Error(data.error || 'Gemini chat failed');
  } catch (e: any) {
    console.warn('Server Gemini chat error:', e);
    throw e;
  }
}
