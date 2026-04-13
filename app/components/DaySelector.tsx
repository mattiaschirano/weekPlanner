

'use client'

import DayPill from './DayPill'

type Day = {
  date: string
}

export default function DaySelector({
  days,
  currentIndex,
  onSelect
}: {
  days: Day[]
  currentIndex: number
  onSelect: (index: number) => void
}) {
  const today = new Date()

const isSameDay = (d1: Date, d2: Date) =>
  d1.toDateString() === d2.toDateString()

  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        overflowX: 'auto',
        paddingLeft: 12,
        paddingTop: 2,
        paddingBottom: 2,
      }}
    >
      {days.map((day, index) => {
  const date = new Date(day.date)

  const today = new Date()
  const isSameDay = (d1: Date, d2: Date) =>
    d1.toDateString() === d2.toDateString()

  return (
    <DayPill
      key={day.date}
      day={date.getDate()}
      label={date
        .toLocaleDateString('it-IT', { weekday: 'short' })
        .replace('.', '')}
      isActive={index === currentIndex}
      isToday={isSameDay(date, today)}
      onClick={() => onSelect(index)}
    />
  )
})}
    </div>
  )
}