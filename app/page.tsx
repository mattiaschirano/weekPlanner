'use client'

import { useState } from 'react'
import { generateWeek } from './lib/generateWeek'
import Header from './components/Header'
import MealCard from './components/MealCard'
import { parseExcel } from './lib/parseExcel'
import { mapExcelToDays } from './lib/mapExcelToDays'

const orderedTypes = ['breakfast', 'lunch', 'dinner']

const labels: Record<string, string> = {
  breakfast: 'Colazione',
  lunch: 'Pranzo',
  dinner: 'Cena'
}

const colors: Record<string, string> = {
  breakfast: '#E6D3A3',
  lunch: '#A5C3B7',
  dinner: '#FF6501'
}

export default function Home() {
  const [days, setDays] = useState<any[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null)

  const [direction, setDirection] = useState(0)

  const handleGenerate = async () => {
    const data = await generateWeek()
    setDays(data)
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (!file) return

  const rows = await parseExcel(file)

  const mappedDays = mapExcelToDays(rows)

  console.log('MAPPED:', mappedDays)

  setDays(mappedDays)
}


  const goPrev = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0))
    setSelectedMeal(null)
  }

  const goNext = () => {
    setCurrentIndex(prev => Math.min(prev + 1, days.length - 1))
    setSelectedMeal(null)
  }

  const currentDay = days[currentIndex]

  if (days.length === 0) {
    return (
      <main style={{ padding: 40 }}>
        <h2>Nessun piano</h2>
        <button onClick={handleGenerate}>Genera settimana</button>
        <input
  type="file"
  accept=".xlsx, .xls"
  onChange={handleImport}
  style={{ marginTop: 20 }}
/>
      </main>
    )
  }

  const mealsByType = currentDay.meals.reduce((acc: any, meal: any) => {
    if (!acc[meal.meal_type]) acc[meal.meal_type] = []
    acc[meal.meal_type].push(meal)
    return acc
  }, {})

  return (
    <main
  style={{
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }}
>
      <Header
  days={days}
  currentIndex={currentIndex}
  setCurrentIndex={setCurrentIndex}
  setDirection={setDirection}
  setSelectedMeal={setSelectedMeal}
/>

      <div
  style={{
    flex: 1,
    position: 'relative',
    marginTop: 32, 
  }}
>
        {orderedTypes.map((type, index) => {
          const meals = mealsByType[type]
          if (!meals) return null

          const isSelected = selectedMeal === type
          const isHidden = selectedMeal && selectedMeal !== type

          const height = isSelected
            ? '100%'
            : `calc(100% - ${index * 80}px)`

          return (
            <div
              key={type}
              style={{
              position: 'absolute',
                bottom: -24,
                left: 0,
                right: 0,
                height,
                overflow: 'hidden',
                zIndex: isSelected ? 10 : index,

                transform: isSelected
                  ? 'translateY(-24px) scale(1)'
                  : isHidden
                  ? 'translateY(120%) '
                  : `translateY(${index * 12}px) `,

                opacity: 1,

                transition: isSelected
                  ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',

                willChange: 'transform'
}}
            >
              <MealCard
                title={labels[type]}
                meals={meals}
                color={colors[type]}
                onClick={() => {
                  if (!selectedMeal) setSelectedMeal(type)
                }}
                isSelected={isSelected}
              />
            </div>
          )
        })}
      </div>

      {selectedMeal && (
        <button
          onClick={() => setSelectedMeal(null)}
          style={{
            position: 'fixed',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 70,
            height: 70,
            borderRadius: '50%',
            background: '#1F2A1F',
            color: '#D7FF2F',
            border: 'none',
            fontSize: 24,
            zIndex:9999
          }}
        >
          ×
        </button>
      )}
    </main>
  )
}