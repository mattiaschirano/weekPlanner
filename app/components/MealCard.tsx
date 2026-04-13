'use client'

type Ingredient = {
  name: string
  mattia: number
  silvia: number
}

type Meal = {
  meal_type: string
  ingredients: Ingredient[]
}

export default function MealCard({
  title,
  meals,
  color,
  onClick,
  isSelected
}: {
  title: string
  meals: Meal[]
  color: string
  onClick: () => void
  isSelected: boolean
}) {
  return (
    <div
      onClick={onClick}
      style={{
        height: '100%',
        borderRadius: '24px 24px 0 0',
        background: color,
        padding: 20,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h2 style={{ 
        fontSize: 40,
        fontWeight: 700, }}>{title}</h2>

      <div style={{ marginTop: 16 }}>
        {meals.map((meal, i) => (
          <div key={i}>
            {meal.ingredients.map((ing, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 20, }}>{ing.name}</span>

                <div style={{ display: 'flex', gap: 24, fontSize:16, fontWeight: 550, }}>
                  <span>👤 {ing.mattia}g</span>
                  <span>👤 {ing.silvia}g</span>
                </div>

                {index !== meal.ingredients.length - 1 && (
      <div
        style={{
          height: 1,
          background: 'rgba(0,0,0,0.15)',
          
        }}
      />
    )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}