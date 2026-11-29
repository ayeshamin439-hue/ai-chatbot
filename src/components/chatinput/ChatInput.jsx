import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUserMessage, sendMessage } from "../../features/chat/chatSlice";
import "./ChatInput.css"


export default function ChatInput() {

    const [text, setText] = useState("")
    const textareaRef = useRef(null)

    const dispatch = useDispatch()
    const { loading } = useSelector((state) => state.chat)

    const handlesubmit = (e) => {
        e.preventDefault()

        if (!text.trim()) return

        dispatch(addUserMessage(text))
        dispatch(sendMessage())
        setText("")

    };



    const handleChange = (e) => {
        setText(e.target.value)

        const textarea = textareaRef.current
        textarea.style.height = "auto"
        textarea.style.height = textarea.scrollHeight + "px"
    }



    const handleKeyDown = (e) => {

        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handlesubmit(e)
        }
    }



    return (
        <form
            className="chat-input"
            onSubmit={handlesubmit}
        >

            <div className="input-wrapper">

                <textarea
                    ref={textareaRef}
                    placeholder="Ask me anything..."
                    value={text}
                    disabled={loading}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                />

                <button
                    type="submit"
                    className="send-btn"
                    disabled={loading || !text.trim()}
                >
                    {loading ? "..." : "➜"}
                </button>

            </div>

        </form>

    );

}