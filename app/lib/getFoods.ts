import { supabase } from './supabaseClient'

export async function getFoods() {
  const { data, error } = await supabase
    .from('foods')
    .select(`
      name,
      food_categories (
        name
      )
    `)

  // 👇 INSERISCI QUI
  console.log('RAW DATA:', data)

  if (error) {
    console.error(error)
    return []
  }

  if (!data) return []

  return data.map((item: any) => ({
    name: item.name,
    category: item.food_categories?.name
  }))
}