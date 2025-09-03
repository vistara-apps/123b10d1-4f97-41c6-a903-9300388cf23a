import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateRemixSuggestions(contentTitle: string, contentType: 'audio' | 'video') {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an AI assistant for a content remixing platform. Generate creative remix suggestions for ${contentType} content.`
        },
        {
          role: 'user',
          content: `Generate 3 creative remix ideas for this ${contentType} titled "${contentTitle}". Each suggestion should include a brief description and suggested modifications.`
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating remix suggestions:', error);
    return 'Unable to generate suggestions at the moment.';
  }
}

export async function transcribeAudio(audioUrl: string) {
  try {
    // Note: In a real implementation, you'd need to handle file upload properly
    // This is a placeholder for the transcription functionality
    const response = await openai.audio.transcriptions.create({
      file: new File([], 'audio.mp3'), // Placeholder
      model: 'whisper-1',
    });

    return response.text;
  } catch (error) {
    console.error('Error transcribing audio:', error);
    return 'Transcription unavailable';
  }
}
