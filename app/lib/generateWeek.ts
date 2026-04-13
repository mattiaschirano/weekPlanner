import { getFoods } from './getFoods'

type Category = 'carbs' | 'protein' | 'veggies'


import { DEFAULT_GRAMS } from './gramsConfig'

export async function generateWeek() {
  const foods = await getFoods()

  function pick(category: Category, exclude: string[] = []) {
    const filtered = foods
      .filter(f => f.category === category)
      .filter(f => !exclude.includes(f.name))

    // fallback se finiamo le opzioni
    const pool = filtered.length > 0
      ? filtered
      : foods.filter(f => f.category === category)

    if (pool.length === 0) {
      return {
        name: 'Missing',
        mattia: 0,
        silvia: 0
      }
    }

    const random = pool[Math.floor(Math.random() * pool.length)]

    return {
      name: random.name,
      mattia: DEFAULT_GRAMS.mattia[category],
      silvia: DEFAULT_GRAMS.silvia[category]
    }
  }

  const week = []
  let previousDinner: any = null

  const today = new Date()
const day = today.getDay()

const daysUntilSunday = (7 - day) % 7
const daysToGenerate = daysUntilSunday + 1

for (let i = 0; i < daysToGenerate; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)

    // 🍱 LUNCH
    let lunch

    if (i === 0 || !previousDinner) {
      // primo giorno → random
      lunch = [
        pick('carbs'),
        pick('protein'),
        pick('veggies')
      ]
    } else {
      // copia cena precedente
      lunch = previousDinner
    }

    // 🚫 ingredienti già usati a pranzo
    const usedInLunch = lunch.map((i: any) => i.name)

    // 🍽 DINNER (evita duplicati con pranzo)
    const dinner = [
      pick('carbs', usedInLunch),
      pick('protein', usedInLunch),
      pick('veggies', usedInLunch)
    ]

    // salva per il giorno dopo
    previousDinner = dinner

    week.push({
      date: d.toISOString().split('T')[0],
      meals: [
        {
          meal_type: 'breakfast',
          ingredients: lunch
        },
        {
          meal_type: 'lunch',
          ingredients: lunch
        },
        {
          meal_type: 'dinner',
          ingredients: dinner
        }
      ]
    })
  }

  return week
}