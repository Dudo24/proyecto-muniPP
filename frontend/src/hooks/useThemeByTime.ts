"use client"

import { useState, useEffect } from "react"

type TimeTheme = "day" | "afternoon" | "night"

export const useThemeByTime = () => {
  const [theme, setTheme] = useState<TimeTheme>("day")

  useEffect(() => {
    const updateTheme = () => {
      const hour = new Date().getHours()

      if (hour >= 5 && hour < 12) {
        setTheme("day")
      } else if (hour >= 12 && hour < 18) {
        setTheme("afternoon")
      } else {
        setTheme("night")
      }
    }

    updateTheme()
    const interval = setInterval(updateTheme, 60000) // Actualizar cada minuto

    return () => clearInterval(interval)
  }, [])

  return { theme }
}
