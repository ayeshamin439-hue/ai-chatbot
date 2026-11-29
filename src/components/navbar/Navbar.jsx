import React from 'react'
import { useDispatch } from 'react-redux'
import { clearChat } from '../../features/chat/chatSlice'
import "./Navbar.css";

export default function Navbar({ darkMode, setDarkMode }) {

    const dispatch = useDispatch();

    return (

        <header className="navbar">

            <div className="navbar-left">

                <div className="logo">
                    🤖
                </div>

                <div className="logo-text">

                    <h2>AI Assistant</h2>

                    <p>Powered by Gemini</p>

                </div>

            </div>


            <div className="navbar-right">

                <button
                    className="nav-btn"
                    onClick={() => dispatch(clearChat())}
                >
                    🗑️ Clear Chat
                </button>


                <button
                    className="nav-btn"
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? "☀️" : "🌙"}
                </button>

            </div>

        </header>

    );

}