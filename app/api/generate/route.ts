import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

const client = new Anthropic()

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { business, params } = body

    // 過去30件の投稿を取得（重複防止）
    const { data: recentPosts } = await getSupabaseAdmin()
      .from('posts')
      .select('caption, tags')
      .eq('business', business)
      .order('created_at', { ascending: false })
      .limit(30)

    const recentSummary = recentPosts?.map(p => p.tags?.join(',') || '').join(' / ') || 'なし'

    const systemPrompt = business === 'nail'
      ? buildNailPrompt(params, recentSummary)
      : buildKitchenPrompt(params, recentSummary)

    const message = await (client.messages.create as any)({
      model: 'claude-opus-4-5',
      max_tokens: 1500,
      tools: [{
        type: 'web_search_20250305',
        name: 'web_search',
      }],
      messages: [{
        role: 'user',
        content: systemPrompt,
      }],
    })

    const textContent = message.content.find((b: any) => b.type === 'text') as any
    if (!textContent) {
      throw new Error('No text response')
    }

    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('JSON parse error')
    const result = JSON.parse(jsonMatch[0])

    // 投稿履歴を保存
    await getSupabaseAdmin().from('posts').insert({
      business,
      caption: result.caption,
      hashtags: result.hashtags,
      post_type: params.postType || 'general',
      tags: result.tags || [],
    })

    return NextResponse.json({ success: true, data: result })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ success: false, error: e.message }, { status: 500 })
  }
}

function buildNailPrompt(params: any, recentSummary: string) {
  return `あなたはネイルサロンのInstagramマーケティング専門家です。
Web検索ツールを使って「${params.season || '現在'}のネイルトレンド」を検索し、最新情報を反映した投稿を作成してください。

【サロン情報】
- サロン名：Luce8（ルーチェオット）
- 場所：愛知県岩倉市・岩倉駅徒歩10分
- 特徴：30代ママネイリスト、猫とうさぎのいるプライベートサロン、駐車場あり
- 予約：LINE・ネイルブック・ネイリー

【今回の投稿情報】
- 投稿タイプ：${params.postType}
- 色系統：${params.colors?.join('、') || '未指定'}
- スタイル：${params.styles?.join('、') || '未指定'}
- 季節：${params.season || '未指定'}
- トーン：${params.tone}
- メモ：${params.memo || 'なし'}

【直近30件の投稿傾向（重複禁止）】
${recentSummary}

以下のJSON形式のみで返してください：
{"caption":"（絵文字あり・200文字前後・毎回異なる書き出し・LINE予約誘導）","hashtags":"（スペース区切り28個・地域系・デザイン系・ターゲット系バランスよく）","reel_script":"（リール台本：シーン1〜3の撮影メモ・テロップ案・推奨BGMジャンル）","advice":"（投稿を伸ばすアドバイス3点・改行区切り）","tags":["タグ1","タグ2","タグ3"]}`
}

function buildKitchenPrompt(params: any, recentSummary: string) {
  return `あなたはキッチンカーのInstagramマーケティング専門家です。
Web検索ツールを使って「キッチンカー Instagram 集客 ${new Date().getFullYear()}」を検索し、最新のトレンドを反映してください。

【キッチンカー情報】
- 屋号：Olive Kitchen
- エリア：岩倉市→愛知・岐阜
- メニュー：ブラジリアン生ソーセージ、牛タン串、ステーキ丼、各種ドリンク
- オーナー：ママオーナー
- 特徴：週末中心・レアな出没型キッチンカー

【今回の投稿情報】
- 投稿タイプ：${params.postType}
- イベント名：${params.eventName || '未定'}
- 場所：${params.location || '未定'}
- 日時：${params.date || '未定'}
- メニューフォーカス：${params.menuFocus || '全メニュー'}
- メモ：${params.memo || 'なし'}

【直近30件の投稿傾向（重複禁止）】
${recentSummary}

以下のJSON形式のみで返してください：
{"caption":"（絵文字あり・200文字前後・毎回異なる書き出し・場所・日時・メニューを自然に含める）","hashtags":"（スペース区切り28個・地域系・フード系・イベント系バランスよく）","advice":"（投稿を伸ばすアドバイス3点・改行区切り）","tags":["タグ1","タグ2","タグ3"]}`
}
