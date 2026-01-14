"use client"

import { useEffect, useState } from "react"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeUntilNextAnniversary = () => {
      const today = new Date()
      const anniversaryDate = new Date(2026, 0, 15) // January 15th, 2026

      const timeDiff = anniversaryDate.getTime() - today.getTime()
      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }

    calculateTimeUntilNextAnniversary()
    const interval = setInterval(calculateTimeUntilNextAnniversary, 1000)

    return () => clearInterval(interval)
  }, [])

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 bg-gradient-to-br from-rose-300 to-pink-400 rounded-xl shadow-lg flex items-center justify-center group hover:shadow-2xl transition-shadow duration-300">
        <span className="text-3xl font-bold text-white">{String(value).padStart(2, "0")}</span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300"></div>
      </div>
      <p className="mt-3 text-sm font-semibold text-gray-600 uppercase tracking-wider">{label}</p>
    </div>
  )

  return (
    <section className="py-24 px-4 bg-gradient-to-r from-rose-50 to-pink-50">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">One Year Together</h2>
        <p className="text-gray-600 mb-12 text-lg">January 15th, 2025 → January 15th, 2026</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      </div>
    </section>
  )
}
