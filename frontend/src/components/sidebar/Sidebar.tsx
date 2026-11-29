
import type { ChatSession } from "../../types/chat";

type SidebarProps = {
  chats: ChatSession[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
};

function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">✦</div>
        <h2>Automatic Worker</h2>
      </div>

      <button
        className="new-chat-button"
        type="button"
        onClick={onNewChat}
      >
        <span>＋</span>
        New chat
      </button>

      <div className="sidebar-section">
        <p className="sidebar-section-title">Recent chats</p>

        {chats.length === 0 ? (
          <div className="sidebar-empty-state">
            Your conversations will appear here.
          </div>
        ) : (
          <div className="sidebar-chat-list">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`sidebar-chat-item ${
                  activeChatId === chat.id ? "active" : ""
                }`}
              >
                <button
                  className="sidebar-chat-select"
                  type="button"
                  onClick={() => onSelectChat(chat.id)}
                  title={chat.title}
                >
                  {chat.title}
                </button>

                <button
                  className="sidebar-chat-delete"
                  type="button"
                  onClick={() => onDeleteChat(chat.id)}
                  aria-label={`Delete ${chat.title}`}
                  title="Delete chat"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="status-dot"></span>
          <div>
            <p>Local AI</p>
            <span>Powered by Ollama</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
