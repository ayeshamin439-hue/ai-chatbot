import React from 'react'
import { switchChat, newChat, deleteChat } from '../../features/chat/chatSlice'
import { useSelector,useDispatch } from 'react-redux'
import './Sidebar.css'


export default function SideBar() {
    const {chats , currentChatId} = useSelector((state) => state.chat)
    const dispatch = useDispatch()
    console.log(chats)
  return (
    <aside className="sidebar">
      <button className="new-chat-btn"
      onClick={()=>dispatch(newChat())}>
        + New Chat
      </button>

      <div className="chat-list">
        {chats.map((chat) =>(
           <div
    key={chat.id}
    className={
        chat.id === currentChatId
            ? "chat-item active"
            : "chat-item"
    }
>
    <div
        className="chat-info"
        onClick={() => dispatch(switchChat(chat.id))}
    >
        <span className="chat-icon">💬</span>

        <span className="chat-title">
            {chat.title}
        </span>
    </div>

    <button
        className="delete-btn"
        onClick={() => dispatch(deleteChat(chat.id))}
    >
        🗑️
    </button>
</div>
        ))}
      </div>
    </aside>
  )
}
