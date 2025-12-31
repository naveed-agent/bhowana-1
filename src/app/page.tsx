'use client'
import React, { useState } from 'react'

const page = () => {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <div><figure className="flex flex-col items-center text-center
 w-full min-h-screen bg-slate-100 bg-[url('/blk.png')] bg-cover bg-center rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-42 h-42 rounded-full object-cover mb-6" src="/one.png" alt="" width="384" height="512"/>
  <h2 className="text-2xl font-bold text-white mt-2">AI ONE</h2>
  <button
  onClick={() => setShowLogin(true)}
  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
  Login
</button>
{showLogin && (
  <div className="mt-6 bg-black p-6 rounded-lg shadow-lg w-full max-w-sm">
    
    <h3 className="text-xl font-bold mb-4 text-black text-center">
      Login
    </h3>

    <input
      type="text"
      placeholder="Email or Username"
      className="w-full mb-3 px-4 py-2 border rounded-lg"
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full mb-4 px-4 py-2 border rounded-lg"
    />

    <button
      className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
    >
      Login
    </button>

    {/* Social Login */}
    <div className="mt-4 space-y-2">
      <button className="w-full py-2 bg-red-500 text-white rounded-lg">
        Continue with Google
      </button>

      <button className="w-full py-2 bg-blue-800 text-white rounded-lg">
        Continue with Facebook
      </button>
    </div>

  </div>
)}
   <p className="text-lg text-slate-200"></p>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-EXTRALARGE">
        
      </p>
    </blockquote>
   {/* Services Section */}
<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

  {/* AI Automation */}
  <div className="group p-6 rounded-2xl 
  bg-gradient-to-b from-[#0b1220] to-[#0a1020]
  border border-[#1f2a44]
  hover:border-[#6c7cff]
  hover:shadow-[0_0_40px_#6c7cff30]
  transition-all duration-300">
    
    <h3 className="text-lg font-semibold text-[#6c7cff] mb-2">
      AI Automation
    </h3>
    <p className="text-slate-400 text-sm">
      Smart workflows to save time and boost productivity.
    </p>
  </div>

  {/* Chatbots */}
  <div className="group p-6 rounded-2xl 
  bg-gradient-to-b from-[#0b1220] to-[#0a1020]
  border border-[#1f2a44]
  hover:border-[#6c7cff]
  hover:shadow-[0_0_40px_#6c7cff30]
  transition-all duration-300">
    
    <h3 className="text-lg font-semibold text-[#6c7cff] mb-2">
      Chatbots
    </h3>
    <p className="text-slate-400 text-sm">
      Modern chatbots for websites and businesses.
    </p>
  </div>

  {/* Agentic AI */}
  <div className="group p-6 rounded-2xl 
  bg-gradient-to-b from-[#0b1220] to-[#0a1020]
  border border-[#1f2a44]
  hover:border-[#6c7cff]
  hover:shadow-[0_0_40px_#6c7cff30]
  transition-all duration-300">
    
    <h3 className="text-lg font-semibold text-[#6c7cff] mb-2">
      Agentic AI
    </h3>
    <p className="text-slate-400 text-sm">
      AI agents that think, plan, and act.
    </p>
  </div>

</div>


    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        
      </div>
       
    </figcaption>
  </div>
</figure></div>
  )
}

export default page