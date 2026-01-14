"use client"

import { useEffect } from "react"

export function LoadingScreen({ onLoadingComplete }: { onLoadingComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete()
    }, 3500)

    return () => clearTimeout(timer)
  }, [onLoadingComplete])

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-rose-50 via-pink-50 to-white flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-rose-100 rounded-full blur-2xl opacity-20 animate-float-opposite"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <div className="relative inline-block">
          {/* Decorative hearts */}
          <div className="absolute -top-12 -left-8 text-4xl animate-bounce-slow">💗</div>
          <div className="absolute -top-8 -right-8 text-3xl animate-bounce-delayed">💕</div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-3xl animate-pulse-slow">✨</div>

          {/* Main text with glow effect */}
          <div className="relative">
            <h1
              className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 bg-clip-text text-transparent animate-ishika-main drop-shadow-lg"
              style={{
                textShadow: "0 0 30px rgba(244, 114, 182, 0.5)",
                filter: "drop-shadow(0 0 20px rgba(251, 113, 133, 0.3))",
              }}
            >
              Ishika
            </h1>
          </div>

          {/* Animated underline */}
          <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full animate-ishika-underline"></div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
        </div>
      </div>
    </div>
  )
}
