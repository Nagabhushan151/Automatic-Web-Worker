// Main chat page. We will write this together.
import { useEffect, useRef, useState } from "react";
import ChatInput from "../components/chat/ChatInput";
import MessageBubble from "../components/chat/MessageBubble";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const chatTitle =
    messages.length > 0
      ? messages.find((message) => message.role === "user")?.content.slice(0, 35) ||
        "New conversation"
      : "New conversation";

  function handleSendMessage() {
    const trimmedInput = input.trim();

    if (!trimmedInput) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: trimmedInput,
    };

    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content:
        "This is a temporary UI response. We will connect the local AI model later.",
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      assistantMessage,
    ]);

    setInput("");
  }

  return (
    <main className="chat-page">
      <header className="chat-header">
        <div>
          <h2>{chatTitle}</h2>
          <p>Local AI Assistant</p>
        </div>

        <button
          className="chat-header-button"
          type="button"
          aria-label="Chat options"
        >
          ⋯
        </button>
      </header>

      <section className="chat-content">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <div className="chat-welcome-icon">✦</div>
            <h1>What can I help you with?</h1>
            <p>Ask questions, explore ideas, or learn something new.</p>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                role={message.role}
                content={message.content}
              />
            ))}

            <div ref={messagesEndRef} />
          </div>
        )}
      </section>

      <footer className="chat-composer-area">
        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={handleSendMessage}
        />

        <p className="chat-disclaimer">
          Local AI can make mistakes. Verify important information.
        </p>
      </footer>
    </main>
  );
}

export default ChatPage;