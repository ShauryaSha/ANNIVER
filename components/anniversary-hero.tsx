"use client"

import { useEffect, useState } from "react"

export function AnniversaryHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute top-0 left-10 w-40 h-40 bg-rose-200 rounded-full blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-pink-200 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-rose-100 rounded-full blur-2xl opacity-20 animate-pulse"></div>

      <div className="text-center space-y-8 max-w-3xl relative z-10">
        {/* Main heading with enhanced animation */}
        <h1
          className="text-6xl md:text-8xl font-bold text-rose-600 leading-tight transition-all duration-1000"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          Happy <span className="text-pink-500 inline-block animate-bounce-slow">Anniversary</span>
        </h1>

        <p
          className="text-2xl md:text-3xl text-pink-500 font-light transition-all duration-1000"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "0.2s",
          }}
        >
          Forever with you
        </p>

        <div
          className="inline-block transition-all duration-1000 my-4"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "scale(1)" : "scale(0.5)",
            transitionDelay: "0.4s",
          }}
        >
          <div className="relative w-56 h-56 mx-auto">
            {/* Outer animated glow rings */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full blur-3xl opacity-40 animate-pulse"></div>
            <div className="absolute inset-4 bg-gradient-to-br from-pink-300 to-rose-300 rounded-full blur-2xl opacity-30 animate-pulse-slow"></div>

            {/* Main heart circle */}
            <div className="relative w-full h-full bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-rose-100 animate-spin-slow">
              <span className="text-7xl md:text-8xl animate-heartbeat">💕</span>
            </div>
          </div>
        </div>

        <div className="relative h-20 flex items-center justify-center">
          <span className="absolute left-0 text-3xl animate-float">✨</span>
          <span className="text-4xl animate-bounce-delayed">🌹</span>
          <span className="absolute right-0 text-3xl animate-float-opposite">✨</span>
        </div>

        {/* Main message with enhanced animation */}
        <p
          className="text-lg md:text-xl text-gray-600 mt-8 transition-all duration-1000 leading-relaxed"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "0.6s",
          }}
        >
          Every moment with you is a treasure. Here's to love, laughter, and a lifetime of beautiful memories together.
        </p>

        <div
          className="flex items-center justify-center gap-3 mt-12 transition-all duration-1000"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transitionDelay: "0.8s",
          }}
        >
          <span className="text-2xl animate-pulse">❤️</span>
          <p className="text-rose-600 font-semibold text-lg">Our Beautiful Journey Continues</p>
          <span className="text-2xl animate-pulse-delayed">❤️</span>
        </div>

        <div className="mt-16 transition-all duration-1000" style={{ transitionDelay: "1s" }}>
          <p className="text-sm text-gray-400 mb-2">Scroll to explore more</p>
          <div className="flex justify-center gap-1">
            <span className="text-rose-400 animate-bounce">↓</span>
            <span className="text-rose-400 animate-bounce-delayed">↓</span>
            <span className="text-rose-400 animate-bounce-slow">↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
