'use client'

import { signOut, User } from 'firebase/auth'
import React, { useState } from 'react'
import { auth, db } from '../firebase'
import ChatContainer from './ChatContainer'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

const ChatApp = ({user}: {user:User}) => {
  const [inputtext, setInputtext] = useState("");
  const [loading, setloading] = useState(false);

  const handleSignOut = async () =>{
    await signOut(auth);
  }

  const handleSendMessage = async () => {
    if (!inputtext.trim()) return;
    try{
        setloading(true);

      await addDoc(collection(db, "messages"), {
        message: inputtext,
        userEmail: user.email,
        userPicture: user.photoURL,
        userName: user.displayName,
        date: serverTimestamp()
      }) 

      setInputtext("")
    } catch(e) {
        console.error(e)
    } finally {
       setloading(false)
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleSendMessage();
    }
  }

  return (
    <div className="flex flex-col gap-2 mx-auto max-w-7xl items-center">
        <ChatContainer />

        <div className='w-[900px] border border-gray-900 flex bg-white rounded-xl overflow-hidden shadow-sm'>
           <input type="text" placeholder='Type your message...' className='w-full px-4 py-3 outline-none' value= {inputtext} onChange={(e) => setInputtext(e.target.value)} onKeyDown={handleKeyDown}/>
           <button className='px-4 py-2 bg-indigo-700 text-white cursor-pointer disabled:bg-gray-500 disabled:cursor-not-allowed' onClick={handleSendMessage} disabled={loading}>
             {loading ? 'Sending...' : 'Send'}
           </button>
        </div>
        
        <button className="rounded-full border border-gray-900 px-4 py-2 rounded-2xl cursor-pointer w-fit" onClick={handleSignOut}>Sign Out</button>
    </div>
  )
}

export default ChatApp