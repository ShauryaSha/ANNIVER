"use client"

import { useState } from "react"

export function LoveMessage() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <section className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-12">
          A Message from My <span className="text-pink-500">Heart</span>
        </h2>

        <div
          className="relative h-96 cursor-pointer perspective"
          onClick={() => setIsFlipped(!isFlipped)}
          style={{
            perspective: "1000px",
          }}
        >
          <div
            className="relative w-full h-full transition-transform duration-700"
            style={{
              transformStyle: "preserve-3d",
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* Front */}
            <div
              className="absolute w-full h-full bg-gradient-to-br from-rose-300 via-pink-300 to-red-300 rounded-2xl shadow-2xl p-8 flex items-center justify-center"
              style={{
                backfaceVisibility: "hidden",
              }}
            >
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">💌</div>
                <p className="text-white text-2xl font-bold">Click to read my message...</p>
              </div>
            </div>

            {/* Back */}
            <div
              className="absolute w-full h-full bg-white rounded-2xl shadow-2xl p-8 flex items-center justify-center"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="text-center space-y-6">
                <p className="text-gray-700 text-lg leading-relaxed">
                  You make every day an adventure. Your smile brightens my darkest days, and your love gives me strength
                  I never knew I had. Thank you for being my greatest blessing, my best friend, and my forever love. I'm
                  so grateful for every moment we share together.
                </p>
                <p className="text-rose-600 font-bold text-xl">All my love, always ❤️</p>
                <p className="text-gray-500 text-sm">Click again to flip back</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-gray-600">
          <p className="mb-6">Thank you for all the love and laughter</p>
          <div className="flex justify-center gap-4 text-4xl">
            <span className="animate-bounce" style={{ animationDelay: "0s" }}>
              💕
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
              🌹
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              💕
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
