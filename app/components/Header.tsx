'use client'

import DaySelector from './DaySelector'

export default function Header({
  days,
  currentIndex,
  setCurrentIndex,
  setDirection,
  setSelectedMeal
}: {
  days: { date: string }[]
  currentIndex: number
  setCurrentIndex: (i: number) => void
  setDirection: (d: number) => void
  setSelectedMeal: (m: any) => void
}) {
  const currentDay = days[currentIndex]
  const date = new Date(currentDay.date)

  const formattedDate = date.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long'
  })

  const weekday = date.toLocaleDateString('it-IT', {
    weekday: 'long'
  })

  return (
    <div
      style={{
        padding: '32px 0px 0px 0px',
      }}
    >
      {/* DATA */}
      <div style={{ marginBottom: 16 }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '-0.5px',
            paddingLeft: 16,
          }}
        >
          La tua settimana
        </h1>

      </div>

      {/* DAY SELECTOR */}
      <DaySelector
        days={days}
        currentIndex={currentIndex}
        onSelect={(i) => {
          setDirection(i > currentIndex ? 1 : -1)
          setCurrentIndex(i)
          setSelectedMeal(null)
        }}
      />
    </div>
  )
}