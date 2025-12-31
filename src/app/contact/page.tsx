'use client'
import React, { useState } from 'react'

const page = () => {
  const [showContact, setShowContact] = useState(false)
  return (
   
    
      
    <div>
      <button
    
  onClick={() => {
    setShowContact(!showContact)
  }}
  className="mt-4 px-6 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
>
     Contact Me
  {showContact && (
  <div className="mt-6 flex flex-col item-end gap-50 pr-6">
    
    {/* Instagram */}
    <a
      href="https://www.instagram.com/chmohsin.bhowana?igsh=ZXg3dDE2bzRqaXJp"
      target="_blank"
      rel="noopener noreferrer"
      className="block px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
    >
      📸 Instagram
    </a>

    {/* WhatsApp */}
    <a
      href="https://wa.me/923207886133?text=hi mohsin"
      target="_blank"
      rel="noopener noreferrer"
      className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
    >
      📱 WhatsApp
    </a>

    {/* Email */}
    <a
      href="mailto:mohsinbhowana302@gmail.com"
      className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
    >
      ✉️ Email
    </a>

  </div>
)}
</button>
</div>
  )
}

export default page