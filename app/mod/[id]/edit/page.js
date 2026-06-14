import { redirect, notFound } from 'next/navigation'
import { createClient } from '../../../../utils/supabase/server'
import { getModById } from '../../../data/queries'
import { isAdmin } from '../../../data/admin'
import SellForm from '../../../components/SellForm'

export default async function EditModPage({ params }) {
  const { id } = await params

  const supabase = await createClient()
  let user = null
  try {
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch {
    // нет сессии
  }
  if (!user) redirect('/login')

  const mod = await getModById(id)
  if (!mod) notFound()
  // Редактировать может владелец или админ
  if (mod.seller_id !== user.id && !isAdmin(user)) redirect(`/mod/${id}`)

  return <SellForm mod={mod} />
}
