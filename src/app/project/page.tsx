import React from 'react'

const page = () => {
  return (
    
<div className="min-h-screen bg-blue">
    <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/sarah-dayan.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
       
      </p>
    </blockquote>
    {/* Projects Heading Box */}
<div className="mt-16 mb-14 w-full max-w-4xl 
bg-gradient-to-r from-[#0b1220] to-[#0a1020]
border border-[#6c7cff]
rounded-2xl p-8 text-center
shadow-[0_0_50px_#6c7cff40]">

  <h2 className="text-2xl font-bold text-[#6c7cff] tracking-widest">
    PROJECTS
  </h2>

  <p className="mt-4 text-slate-400 text-sm leading-relaxed">
    This section highlights a curated collection of innovative AI-driven
    projects developed to explore real-world problem solving through
    intelligent systems. Each project represents a unique experiment in
    automation, data intelligence, and modern AI workflows.
    <br /><br />
    The goal of these projects is to demonstrate practical applications of
    artificial intelligence while maintaining simplicity, scalability, and
    performance. From smart chatbots to autonomous AI agents, these solutions
    reflect a forward-thinking approach to technology.
  </p>

</div>


{/* Projects Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
gap-8 w-full max-w-6xl mb-20">

  {Array.from({ length: 10 }).map((_, index) => (
    <div
      key={index}
      className="group p-6 rounded-2xl 
      bg-gradient-to-b from-[#0b1220] to-[#0a1020]
      border border-[#1f2a44]
      hover:border-[#6c7cff]
      hover:shadow-[0_0_40px_#6c7cff30]
      hover:-translate-y-2
      transition-all duration-300"
    >
      <h3 className="text-lg font-semibold text-[#6c7cff] mb-2">
        Project {index + 1}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed">
        This project focuses on building an intelligent AI-based solution
        designed to improve automation, efficiency, and user experience.
      </p>
    </div>
  ))}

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