import { NextResponse } from 'next/server';
import OpenAI from 'openai';

/**
 * Create an OpenAI client using a **server-only** API key.
 * This file runs on the server, so the key is never exposed to the browser.
 */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // ❗ NEVER use NEXT_PUBLIC_ here
});

/**
 * Simple in-memory conversation memory.
 * - Exists per server instance
 * - Resets on server restart
 * - Used to provide short conversational context
 */
const conversationHistory: {
  role: 'user' | 'assistant';
  content: string;
}[] = [];

/**
 * List of allowed cybersecurity-related keywords.
 * Used to block unrelated questions before calling OpenAI
 * (cost control + scope enforcement).
 */
const allowedKeywords = [
  'cyber', 'security', 'phishing', 'password', 'data', 'virus', 'malware',
  'hack', 'privacy', 'email', 'breach', 'firewall', 'safe', 'internet',
  'ransomware', 'attack', 'threat', 'social engineering', 'wifi', 'vpn',
  'encryption', 'authentication', 'two-factor', 'backup', 'protection',
];

/**
 * Handles POST requests to /api/chatbot
 * This is called from the frontend Chatbot component.
 */
export async function POST(req: Request) {
  try {
    /**
     * Parse the incoming JSON body.
     * Expected shape: { message: string }
     */
    const { message } = await req.json();

    // Validate request payload
    if (!message) {
      return NextResponse.json(
        { error: 'No message provided' },
        { status: 400 }
      );
    }

    /**
     * 🔒 Keyword filter
     * Blocks questions that are not cybersecurity-related
     * before calling the OpenAI API.
     */
    const lower = message.toLowerCase();
    if (!allowedKeywords.some((k) => lower.includes(k))) {
      return NextResponse.json({
        reply:
          '⚠️ I can only answer questions related to cybersecurity, online safety, and data protection.',
      });
    }

    /**
     * 🧠 Store short-term memory
     * - Save user message
     * - Keep only the last 6 messages
     */
    conversationHistory.push({ role: 'user', content: message });
    if (conversationHistory.length > 6) {
      conversationHistory.shift();
    }

    /**
     * System prompt that strictly defines the assistant's role.
     * This prevents the model from answering unrelated topics.
     */
    const systemPrompt = `
You are a cybersecurity awareness assistant.
You ONLY answer questions related to cybersecurity, online safety,
data privacy, or information security.
If the question is unrelated, politely refuse.
    `;

    /**
     * Call OpenAI Chat Completion API
     * - Includes system prompt
     * - Includes short conversation memory
     */
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
      ],
      temperature: 0.6, // balanced creativity
      max_tokens: 150,  // short, concise replies
    });

    /**
     * Extract the assistant's reply.
     * Fallback to empty string if undefined.
     */
    const reply = response.choices[0].message.content ?? '';

    // Store assistant reply in memory
    conversationHistory.push({ role: 'assistant', content: reply });

    /**
     * Send reply back to frontend
     * Shape: { reply: string }
     */
    return NextResponse.json({ reply });
  } catch (err: unknown) {
    /**
     * Graceful error handling with safe error messages
     */
    const message =
      err instanceof Error ? err.message : 'Internal server error';

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
