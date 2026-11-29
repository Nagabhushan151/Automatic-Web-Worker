
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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

      <div className="message-bubble">
        {role === "assistant" ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        ) : (
          <div className="user-message-content">{content}</div>
        )}
      </div>
    </div>
  );
}

export default MessageBubble;
