import { redirect } from 'next/navigation'
import { createClient } from '../../utils/supabase/server'
import SellForm from '../components/SellForm'

export default async function SellPage() {
  const supabase = await createClient()
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch {
    // нет сессии/бэкенда
  }
  if (!user) redirect('/login')

  return <SellForm />
}
