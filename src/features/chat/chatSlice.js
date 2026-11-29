import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
import {v4 as uuid} from 'uuid'
import { sendMessageToAI } from "./chatAPI";

export const sendMessage = createAsyncThunk(
    "chat/sendMessage" ,
    async(_,{getState,dispatch,rejectWithValue})=>{
        try{
            const {chats ,currentChatId} = getState().chat

            const currentChat = chats.find((chat => chat.id === currentChatId))
            if(!currentChat){
                throw new Error("No active chat found")
            }
            const messages = currentChat.messages
            const reply = await sendMessageToAI(messages)

             return reply
        }
        catch(error){
            return rejectWithValue(error.message)
        }

    }
)




const createNewChat = () => ({
    id: uuid(),
    title: "New Chat",
    createdAt: new Date().toISOString(),
    messages: []
})

const savedChats = localStorage.getItem("chats")
let parsedChat = null
try {
     parsedChat = savedChats ? JSON.parse(savedChats) : null
}
catch(error){
    console.log("Invalid saved chats, resetting...")
    localStorage.removeItem("chats")
}

const firstChat = createNewChat()
const initialState = {
    chats: parsedChat?.length ? parsedChat : [firstChat],
    currentChatId: parsedChat?.length ? parsedChat[0].id : firstChat.id,
    loading: false,
    error: null,
};

const chatSlice = createSlice({
    name : 'chat',
    initialState,
    reducers:{
        addUserMessage :(state , action)=>{

            const currentChat = state.chats.find(
           (chat) => chat.id === state.currentChatId)
            
           if(!currentChat) return

           if(currentChat.title === 'New Chat'){
            currentChat.title = action.payload.slice(0,30)
           }

         currentChat.messages.push({
                id : uuid(),
                role : 'user',
                content : action.payload,
                createdAt : new Date().toISOString()
            })

        },
        addBotMessage : (state ,action)=>{

            const currentChat = state.chats.find(
           (chat) => chat.id === state.currentChatId)

            currentChat.messages.push({
                id : uuid(),
                role : 'assistant',
                content : action.payload,
                createdAt :new Date().toISOString()
            })
        },
        setLoading :(state ,action)=>{
            state.loading = action.payload
        }, 
        setError : (state , action)=>{
            state.error = action.payload
        }, 
        clearChat :(state)=>{

            const currentChat = state.chats.find(
           (chat) => chat.id === state.currentChatId)
             
           if(!currentChat)return
           currentChat.title = 'New Chat'
            currentChat.messages = []
        },
        switchChat : (state , action) => {
            state.currentChatId = action.payload
        },
        newChat : (state,action) => {
            const newChat = {
                id : uuid(),
                title : 'New Chat',
                createdAt : new Date().toISOString(),
                messages : []
            }
            state.chats.push(newChat)
            state.currentChatId = newChat.id 
        },
        deleteChat:(state, action)=>{
            const chatId = action.payload;

            state.chats = state.chats.filter(
                 chat => chat.id !== chatId)

           if(state.currentChatId === chatId){
                  state.currentChatId = state.chats.length > 0 
                  ? state.chats[0].id
                  : null}
        }
        
    },

    extraReducers:(builder)=>{
        builder
        .addCase(sendMessage.pending,(state)=>{
            state.loading = true
            state.error = null

        })
        .addCase(sendMessage.fulfilled,(state,action)=>{
            state.loading = false
            const currentChat = state.chats.find(chat => chat.id === state.currentChatId)
            currentChat.messages.push({
                id : uuid(),
                role : "assistant",
                content: action.payload,
                createdAt : new Date().toISOString()
            })
           

        })
        .addCase(sendMessage.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload
            const currentChat = state.chats.find(chat => chat.id === state.currentChatId)
            currentChat.messages.push({
                id : uuid(),
                role : "assistant",
                content: action.payload || "Unable to contact Gemini.",
                createdAt : new Date().toISOString()
            })
        })
    }

})

export const {addUserMessage,addBotMessage,setLoading,setError,clearChat,switchChat,newChat,deleteChat} = chatSlice.actions
export default chatSlice.reducer