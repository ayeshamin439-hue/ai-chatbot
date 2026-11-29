
import React from 'react'
import { useSelector } from 'react-redux'

export default function TypingIndicator() {
   const {loading} = useSelector((state)=>state.chat)
   if(!loading) return null

  return (
    <div className='typing-indicator'>
      <span></span>
      <span></span>
      <span></span>
    </div>
  )
}
