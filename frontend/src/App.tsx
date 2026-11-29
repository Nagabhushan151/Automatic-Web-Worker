
import { useEffect, useState } from "react";
import type { ChatSession } from "./types/chat";
import { loadChats, saveChats } from "./services/chatStorage";
import Sidebar from "./components/sidebar/Sidebar";
import ChatPage from "./pages/ChatPage";

function App() {
  const [chats, setChats] = useState<ChatSession[]>(loadChats);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      setActiveChatId(chats[0].id);
    }
  }, [chats, activeChatId]);

  function handleNewChat() {
    const newChat: ChatSession = {
      id: crypto.randomUUID(),
      title: "New conversation",
      messages: [],
    };

    setChats((previousChats) => [newChat, ...previousChats]);
    setActiveChatId(newChat.id);
  }

  function handleSelectChat(chatId: string) {
    setActiveChatId(chatId);
  }

  function handleDeleteChat(chatId: string) {
    setChats((previousChats) =>
      previousChats.filter((chat) => chat.id !== chatId)
    );

    if (activeChatId === chatId) {
      setActiveChatId(null);
    }
  }

  function handleUpdateChat(updatedChat: ChatSession) {
    setChats((previousChats) =>
      previousChats.map((chat) =>
        chat.id === updatedChat.id ? updatedChat : chat
      )
    );
  }

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) ?? null;

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
      />

      <ChatPage
        key={activeChat?.id ?? "no-chat"}
        chat={activeChat}
        onUpdateChat={handleUpdateChat}
        onNewChat={handleNewChat}
      />
    </div>
  );
}

export default App;
