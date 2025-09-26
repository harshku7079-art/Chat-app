"use client"

import React, { useEffect, useState } from 'react'
import type { Messages } from './ChatContainer'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '@/firebase'

const Message = ({ message }: { message: Messages }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
    })
    return () => unsubscribe()
  }, [])

  const isUserOwnerOfMessage = user?.email === message.userEmail

  return (
    <div className={`flex gap-2 items-end ${isUserOwnerOfMessage ? 'justify-end' : 'justify-start'}`}>
      {!isUserOwnerOfMessage && (
        <img src={message.userPicture} width={30} height={30} alt={message.userName || 'User'} className='rounded-full' />
      )}
      <div className={`max-w-[70%] flex flex-col ${isUserOwnerOfMessage ? 'items-end' : 'items-start'}`}>
        <div className={`${isUserOwnerOfMessage ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-900'} px-3 py-2 rounded-2xl ${isUserOwnerOfMessage ? 'rounded-br-sm' : 'rounded-bl-sm'} shadow-sm`}> 
          <span className={`${isUserOwnerOfMessage ? 'text-white' : 'text-gray-900'} ${isUserOwnerOfMessage ? 'font-medium' : ''}`}>
            {message.message}
          </span>
        </div>
        <span className={`text-xs mt-1 ${isUserOwnerOfMessage ? 'text-gray-300' : 'text-gray-500'}`}>
          {message?.date && 'toDate' in message.date ? message.date.toDate().toLocaleString() : ''}
        </span>
      </div>
      {isUserOwnerOfMessage && (
        <img src={message.userPicture} width={30} height={30} alt={message.userName || 'User'} className='rounded-full' />
      )}
    </div>
  )
}

export default Message