import React from 'react'

const page = () => {
  return (
    <div>{/* AI Pages Section */}
<div className="w-full max-w-6xl mx-auto mt-20">

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

    {[
      {
        title: "Page 1",
        text: "This page focuses on AI-powered chatbots that understand user intent and generate intelligent responses."
      },
      {
        title: "Page 2",
        text: "This page demonstrates AI image generation from text prompts using modern diffusion models."
      },
      {
        title: "Page 3",
        text: "This section covers AI voice synthesis that converts text into natural human-like speech."
      },
      {
        title: "Page 4",
        text: "This page highlights AI video generation using images and text-based prompts."
      },
      {
        title: "Page 5",
        text: "This page explains AI code generation tools for faster and smarter development."
      },
      {
        title: "Page 6",
        text: "This page showcases AI data analysis for insights, predictions, and trends."
      },
      {
        title: "Page 7",
        text: "This page focuses on AI automation systems that optimize workflows."
      },
      {
        title: "Page 8",
        text: "This page demonstrates AI recommendation engines for personalized content."
      },
      {
        title: "Page 9",
        text: "This page explains AI security systems for threat detection and prevention."
      },
      {
        title: "Page 10",
        text: "This page represents future AI experiments and innovations."
      }
    ].map((item, index) => (
      <div
        key={index}
        className="bg-[#0b1220] border border-[#6c7cff] rounded-2xl p-6
        shadow-[0_0_30px_#6c7cff30]"
      >
        <h3 className="text-lg font-bold text-[#6c7cff] mb-3">
          {item.title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed">
          {item.text}
        </p>
      </div>
    ))}

  </div>

</div>
</div>
  )
}

export default page