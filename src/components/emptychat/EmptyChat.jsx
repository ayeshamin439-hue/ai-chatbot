import "./EmptyChat.css";
import { useDispatch } from "react-redux";
import { addUserMessage, sendMessage } from "../../features/chat/chatSlice";

const suggestions = [
  "⚛ Explain React Hooks",
  "🐍 Write a Python function",
  "📝 Summarize this article",
  "🐞 Help me debug JavaScript",
];

export default function EmptyChat() {
  const dispatch = useDispatch();

  const handleSuggestion = (text) => {
    dispatch(addUserMessage(text));
    dispatch(sendMessage());
  };

  return (
    <div className="empty-chat">

      <div className="empty-logo">
        🤖
      </div>

      <h1>How can I help today?</h1>

      <p>
        Ask me anything about programming,
        learning, debugging, or writing.
      </p>

      <div className="suggestion-grid">
        {suggestions.map((item) => (
          <button
            key={item}
            className="suggestion-card"
            onClick={() => handleSuggestion(item)}
          >
            {item}
          </button>
        ))}
      </div>

    </div>
  );
}