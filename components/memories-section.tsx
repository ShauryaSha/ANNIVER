"use client"

import { useState } from "react"

const memories = [
  { emoji: "🎓", title: "First Met", description: "8th class - where it all started" },
  { emoji: "💘", title: "Confessed", description: "December 14, 2024 - the day you became mine" },
  { emoji: "🎵", title: "Our Song", description: "First Song Blue - the soundtrack to us" },
  { emoji: "💕", title: "First Date", description: "January 15, 2025 - unforgettable night" },
]

export function MemoriesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-rose-600 mb-16">
        Our Beautiful <span className="text-pink-500">Journey</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {memories.map((memory, idx) => (
          <div
            key={idx}
            className="group relative cursor-pointer"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div
              className="p-8 bg-white rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl"
              style={{
                transform: hoveredIndex === idx ? "translateY(-12px) scale(1.05)" : "translateY(0) scale(1)",
              }}
            >
              <div className="text-5xl mb-4 transition-transform duration-500 group-hover:scale-110 inline-block">
                {memory.emoji}
              </div>
              <h3 className="text-xl font-bold text-rose-600 mb-2">{memory.title}</h3>
              <p className="text-gray-600">{memory.description}</p>
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-br from-rose-200 to-pink-200 rounded-2xl opacity-0 transition-opacity duration-500 -z-10"
              style={{
                opacity: hoveredIndex === idx ? 0.3 : 0,
              }}
            ></div>
          </div>
        ))}
      </div>
    </section>
  )
}
