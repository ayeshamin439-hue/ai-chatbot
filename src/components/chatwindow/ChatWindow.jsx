import { useSelector } from "react-redux";
import { useEffect, useRef } from "react";
import MessageBubble from "../messagebubble/MessageBubble";
import TypingIndicator from "../TypingIndicator";
import "./ChatWindow.css"
import EmptyChat from "../emptychat/EmptyChat";

function ChatWindow() {
  const { chats, currentChatId, loading  } = useSelector((state) => state.chat);
  const currentChat = chats.find((chat)=> chat.id === currentChatId)
  const messages = currentChat ?.messages || []
  
  const bottomRef = useRef(null)
  const messagesRef = useRef(null);

useEffect(() => {

    const container = messagesRef.current;

    if (!container) return;

    const isNearBottom =
        container.scrollHeight -
        container.scrollTop -
        container.clientHeight < 100;

    if (isNearBottom) {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }

}, [messages]);

const isEmpty = messages.length === 0;
  return (
    <div className="chat-window">

      {isEmpty ? (<EmptyChat/>) : (
         <div className="messages" ref={messagesRef}>
        {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
        />
      ))}
      <TypingIndicator/>
      <div ref={bottomRef}></div>
      </div>
    
      )}
     </div>
  );
}

export default ChatWindow;