type Props = {
  day: number
  label: string
  isActive: boolean
  isToday: boolean
  onClick: () => void
}

export default function DayPill({
  day,
  label,
  isActive,
  isToday,
  onClick
}: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        minWidth: 64,
        height: 84,
        borderRadius: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        border: isActive ? '2px solid #000000' : '1px solid #D0D0D0',
        background: '#F5F3F1',
              

        transform: isActive ? 'scale(1.02)' : 'scale(1)',
        transition: 'all 0.2s ease'
      }}
    >
      {/* Numero */}
      <span
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: '#111'
        }}
      >
        {day}
      </span>

      {/* Giorno */}
      <span
        style={{
          fontSize: 12,
          opacity: isActive ? 0.8 : 0.6
        }}
      >
        {label}
      </span>

      {/* Dot per TODAY */}
      <div
        style={{
          marginTop: 6,
          width: 6,
          height: 6,
          borderRadius: '50%',

          background: isActive ? '#FF6501' : '#FF6501',

          opacity: isToday ? 1 : 0, // 👈 appare solo se oggi
          transform: isToday ? 'scale(1)' : 'scale(0.5)',

          transition: 'all 0.2s ease'
        }}
      />
    </div>
  )
}