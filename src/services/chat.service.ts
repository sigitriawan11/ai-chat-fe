import { SendMessagePayload } from '@/types/chat.types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export async function sendMessageStream(
  payload: SendMessagePayload,
  onChunk: (chunk: string) => void,
  onDone: () => void,
  onError: (err: Error) => void
): Promise<void> {
  try {
    const response = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const contentType = response.headers.get('content-type') ?? '';

    if (contentType.includes('text/event-stream') || contentType.includes('text/plain')) {
      const reader = response.body?.getReader();
      if (!reader) throw new Error('No readable stream');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // Process complete SSE lines from buffer
        const lines = buffer.split('\n');
        // Keep the last (possibly incomplete) line in the buffer
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const raw = line.slice(6).trim();
          if (raw === '[DONE]') {
            onDone();
            return;
          }
          try {
            // Backend sends: data: {"chunk":"..."}
            const parsed = JSON.parse(raw) as { chunk?: string; error?: string };
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.chunk !== undefined) onChunk(parsed.chunk);
          } catch {
            // Not JSON — pass raw string as-is
            if (raw) onChunk(raw);
          }
        }
      }
      onDone();
    } else {
      // Fallback: JSON response
      const data = await response.json() as { message: string };
      onChunk(data.message ?? '');
      onDone();
    }
  } catch (err) {
    onError(err instanceof Error ? err : new Error(String(err)));
  }
}
