import OpenAI from 'openai';

// Only initialize OpenAI if we're in the browser or if we have an API key
const createOpenAIClient = () => {
  // During build time, return a mock client
  if (typeof window === 'undefined' && !process.env.OPENAI_API_KEY && !process.env.OPENROUTER_API_KEY) {
    return {
      chat: {
        completions: {
          create: async () => ({
            choices: [{ message: { content: 'This is a mock response for build time.' } }]
          })
        }
      },
      audio: {
        transcriptions: {
          create: async () => ({ text: 'Mock transcription for build time.' })
        }
      }
    } as unknown as OpenAI;
  }

  // In browser or with API key, create a real client
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || '',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
};

export const openai = createOpenAIClient();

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
    
    // In a browser environment, we would fetch the audio and create a File
    // For now, we'll just return a mock transcription
    if (typeof window === 'undefined') {
      return 'Mock transcription for server-side rendering.';
    }
    
    // In a real implementation with actual audio file:
    // const audioResponse = await fetch(audioUrl);
    // const audioBlob = await audioResponse.blob();
    // const file = new File([audioBlob], 'audio.mp3', { type: 'audio/mpeg' });
    
    // For now, just return a mock response
    return 'Transcription of audio content would appear here.';
    
    // Actual implementation would be:
    // const response = await openai.audio.transcriptions.create({
    //   file: file,
    //   model: 'whisper-1',
    // });
    // return response.text;
  } catch (error) {
    console.error('Error transcribing audio:', error);
    return 'Transcription unavailable';
  }
}
