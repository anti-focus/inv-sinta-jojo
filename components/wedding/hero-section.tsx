"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

export function HeroSection() {
  const [days, setDays] = useState(0)
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const weddingDate = new Date("2026-05-23T15:00:00")

    const updateCountdown = () => {
      const now = new Date()
      const diff = weddingDate.getTime() - now.getTime()

      if (diff > 0) {
        setDays(Math.floor(diff / (1000 * 60 * 60 * 24)))
        setHours(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
        setMinutes(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)))
        setSeconds(Math.floor((diff % (1000 * 60)) / 1000))
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-couple.jpg"
          alt="Sinta and Jojo"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-20">
        <p className="text-card/90 text-sm md:text-base tracking-[0.3em] uppercase mb-6 animate-fade-in">
          We&apos;re getting married
        </p>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-card mb-4 tracking-wide">
          Sinta
        </h1>

        <div className="flex items-center justify-center gap-4 my-4">
          <span className="w-16 md:w-24 h-px bg-card/50" />
          <Heart className="w-6 h-6 md:w-8 md:h-8 text-accent fill-accent" />
          <span className="w-16 md:w-24 h-px bg-card/50" />
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-card mb-8 tracking-wide">
          Jojo
        </h1>

        <p className="text-card text-lg md:text-xl font-light tracking-widest mb-12">
          May 23, 2026
        </p>

        {/* Countdown */}
        <div className="flex justify-center gap-4 md:gap-8">
          {[
            { value: days, label: "Days" },
            { value: hours, label: "Hours" },
            { value: minutes, label: "Minutes" },
            { value: seconds, label: "Seconds" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg bg-card/20 backdrop-blur-sm flex items-center justify-center mb-2 border border-card/30">
                <span className="font-serif text-2xl md:text-3xl font-semibold text-card">
                  {item.value.toString().padStart(2, "0")}
                </span>
              </div>
              <span className="text-card/80 text-xs md:text-sm tracking-wider uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#story" className="text-card/70 hover:text-card transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
