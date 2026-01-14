"use client"

import { useState } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { AnniversaryHero } from "@/components/anniversary-hero"
import { MemoriesSection } from "@/components/memories-section"
import { CountdownTimer } from "@/components/countdown-timer"
import { LoveMessage } from "@/components/love-message"
import { LoadingScreen } from "@/components/loading-screen"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      <main
        className={`min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white overflow-hidden transition-opacity duration-500 ${isLoading ? "opacity-0" : "opacity-100"}`}
      >
        <FloatingHearts />
        <AnniversaryHero />
        <MemoriesSection />
        <CountdownTimer />
        <LoveMessage />
      </main>
    </>
  )
}
