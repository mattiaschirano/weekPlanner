import { DEFAULT_GRAMS } from './gramsConfig'

function getStartOfWeek() {
  const today = new Date()
  const day = today.getDay() // 0 = sunday, 1 = monday

  const diff = day === 0 ? -6 : 1 - day
  const monday = new Date(today)
  monday.setDate(today.getDate() + diff)

  return monday
}

const startOfWeek = getStartOfWeek()

const dayIndexMap: Record<string, number> = {
  monday: 0,
  tuesday: 1,
  wednesday: 2,
  thursday: 3,
  friday: 4,
  saturday: 5,
  sunday: 6
}


export function mapExcelToDays(rows: any[]) {
  const daysMap: Record<string, any> = {}

  rows.forEach(row => {
    const day = row.day?.toLowerCase()
    const meal = row.meal?.toLowerCase()
    const ingredient = row.ingredient
    let category = row.category?.toLowerCase().trim()

    if (category === 'veggie') category = 'veggies'
if (category === 'vegetable') category = 'veggies'
if (category === 'vegetables') category = 'veggies'
    

    // skip righe incomplete
    if (!day || !meal || !ingredient || !category) return

    // crea giorno
    if (!daysMap[day]) {
  const date = new Date(startOfWeek)
  date.setDate(startOfWeek.getDate() + dayIndexMap[day])

  daysMap[day] = {
    day,
    date: date.toISOString(), // ✅ FIX DATA
    meals: []
  }
}

    // cerca meal esistente
    let mealEntry = daysMap[day].meals.find(
      (m: any) => m.meal_type === meal
    )

    if (!mealEntry) {
      mealEntry = {
        meal_type: meal,
        ingredients: []
      }
      daysMap[day].meals.push(mealEntry)
    }

    // aggiungi ingrediente
    mealEntry.ingredients.push({
  name: ingredient,
  category,
 mattia: DEFAULT_GRAMS.mattia[category as keyof typeof DEFAULT_GRAMS.mattia] || 0,
silvia: DEFAULT_GRAMS.silvia[category as keyof typeof DEFAULT_GRAMS.silvia] || 0
})

})

  return Object.values(daysMap)
}