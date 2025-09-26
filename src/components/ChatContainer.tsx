'use client'

import { db } from '@/firebase'
import { collection, onSnapshot, orderBy, query, Timestamp } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import Message from './Message'

export type Messages ={
  id: string,
  message: string,
  userEmail: string,
  userPicture: string,
  userName: string,
  date: Timestamp
}

const ChatContainer = () => {

    const [messages, setmessages] = useState<Messages[]>([])

    useEffect(() =>{
      const q = query(collection(db, "messages"), orderBy("date", "asc"));
      const unsbscribe = onSnapshot(q, (snapshot) => {
        const msgs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        })) as Messages[]
        setmessages(msgs)

      })

      return () => unsbscribe()

    }, [])

  useEffect(() => {
    const container = document.getElementById('chat-scroll')
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }, [messages])

  return (
    <div className='border border-gray-900 w-[900px] h-[550px] p-4 rounded-3xl flex flex-col gap-3 overflow-y-auto bg-white' id='chat-scroll'>
        {messages.map((message) => <Message key={message.id} message={message} />)}
    </div>
  )
}

export default ChatContainer