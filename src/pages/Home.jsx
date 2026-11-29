import {react , useEffect, useState} from 'react'
import Navbar from '../components/navbar/Navbar'
import ChatWindow from '../components/chatwindow/ChatWindow'
import ChatInput from '../components/chatinput/ChatInput'
import Sidebar from '../components/sidebar/Sidebar'
import { useSelector } from 'react-redux'

export default function Home() {
  const {chats} = useSelector((state)=> state.chat)

 const [darkMode, setDarkMode] = useState(() => {
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme && savedTheme !== "undefined") {
    try {
      return JSON.parse(savedTheme);
    } catch (e) {
      return false
    }
  }
  return false;
})

  useEffect(()=>{
    localStorage.setItem("chats",JSON.stringify(chats))
  },[chats])

  useEffect(()=>{
    localStorage.setItem("theme" , JSON.stringify(darkMode))
  },[darkMode])


  return (
    <div className={darkMode? "dark app" : "app"}>
        <Navbar darkMode={darkMode}  setDarkMode={setDarkMode} />
        <div className="home-layout">
          <Sidebar/>
        <main className='chat-container'>
            <ChatWindow/>
            <ChatInput/>
        </main>

        </div>
    </div>
  )
}
