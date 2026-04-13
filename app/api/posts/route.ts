import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const business = searchParams.get('business')
  const limit = parseInt(searchParams.get('limit') || '20')

  const query = getSupabaseAdmin()
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (business) query.eq('business', business)

  const { data, error } = await query

  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  return NextResponse.json({ success: true, data })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { id } = body

  const { error } = await getSupabaseAdmin()
    .from('posts')
    .update({ posted_at: new Date().toISOString() })
    .eq('id', id)

  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
