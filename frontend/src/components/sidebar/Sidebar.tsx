type SidebarProps = {
  onNewChat: () => void;
};

function Sidebar({ onNewChat }: SidebarProps) {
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
        <div className="sidebar-empty-state">
          Your conversations will appear here.
        </div>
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