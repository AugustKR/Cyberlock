import Chatbot from '@/components/Chatbot';

export default function ChatbotPage() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Chatbot Test Page</h1>
      <p>If you see the 💬 button, the chatbot is mounted.</p>

      <Chatbot />
    </main>
  );
}
