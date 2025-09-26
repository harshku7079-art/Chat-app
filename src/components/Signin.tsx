'use client'

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { auth } from "../firebase";
import { useState } from "react";

const SignIn = () => {

  const [isSigningIn, setIsSigningIn] = useState(false)

  const handleSignIn = async ()=>{
    if (isSigningIn) return;
    setIsSigningIn(true)
    try{
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log(result.user);
    } catch (e: any) {
      if (e?.code === 'auth/cancelled-popup-request' || e?.code === 'auth/popup-closed-by-user') {
        console.warn(e.code)
      } else {
        console.error(e)
      }
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to FlashStack Chat</h2>
      <button 
        className="rounded-full border-2 border-gray-300 hover:border-gray-400 px-8 py-3 mx-auto cursor-pointer bg-white hover:bg-gray-50 transition-colors shadow-sm font-medium text-gray-700 hover:text-gray-900" 
        onClick={handleSignIn}
        disabled={isSigningIn}
      >
        {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
      </button>
    </div>
  )
}

export default SignIn