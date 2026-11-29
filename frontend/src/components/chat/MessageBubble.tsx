type MessageBubbleProps = {
  role: "user" | "assistant";
  content: string;
};

function MessageBubble({ role, content }: MessageBubbleProps) {
  return (
    <div className={`message-row ${role}`}>
      <div className="message-avatar">
        {role === "user" ? "You" : "AI"}
      </div>

      <div className="message-bubble">{content}</div>
    </div>
  );
}

export default MessageBubble;