
import { useEffect, useRef, useState } from "react";
import type { ChatSession, ChatMessage } from "../types/chat";
import ChatInput from "../components/chat/ChatInput";
import MessageBubble from "../components/chat/MessageBubble";

type ChatPageProps = {
  chat: ChatSession | null;
  onUpdateChat: (chat: ChatSession) => void;
  onNewChat: () => void;
};

function ChatPage({
  chat,
  onUpdateChat,
  onNewChat,
}: ChatPageProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chat?.messages]);

  function handleSendMessage() {
    const trimmedInput = input.trim();

    if (!trimmedInput || !chat) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: trimmedInput,
    };

    const assistantMessage: ChatMessage = {
      id: Date.now() + 1,
      role: "assistant",
      content:
        "This is a temporary UI response. We will connect the local AI model later.",
    };

    const updatedChat: ChatSession = {
      ...chat,
      title:
        chat.messages.length === 0
          ? trimmedInput.slice(0, 35)
          : chat.title,
      messages: [
        ...chat.messages,
        userMessage,
        assistantMessage,
      ],
    };

    onUpdateChat(updatedChat);
    setInput("");
  }

  if (!chat) {
    return (
      <main className="chat-page">
        <div className="chat-welcome">
          <div className="chat-welcome-icon">✦</div>
          <h1>Welcome to Automatic Worker</h1>
          <p>Start a conversation with your local AI assistant.</p>

          <button
            className="welcome-new-chat-button"
            type="button"
            onClick={onNewChat}
          >
            ＋ Start new chat
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="chat-page">
      <header className="chat-header">
        <div>
          <h2>{chat.title}</h2>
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
        {chat.messages.length === 0 ? (
          <div className="chat-welcome">
            <div className="chat-welcome-icon">✦</div>
            <h1>What can I help you with?</h1>
            <p>Ask questions, explore ideas, or learn something new.</p>
          </div>
        ) : (
          <div className="message-list">
            {chat.messages.map((message) => (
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
