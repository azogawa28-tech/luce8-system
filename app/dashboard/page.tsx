'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<any[]>([])
  const [filter, setFilter] = useState<'all' | 'nail' | 'kitchen'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/posts')
      .then(r => r.json())
      .then(d => { if (d.success) setPosts(d.data) })
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? posts : posts.filter(p => p.business === filter)

  const formatDate = (d: string) => {
    const date = new Date(d)
    return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fdf6f0 0%, #f5ebe8 100%)', padding: '24px 16px 80px', fontFamily: "'Noto Sans JP', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Noto+Sans+JP:wght@300;400&display=swap');`}</style>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
          <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, marginRight: 12, color: '#8a6a6a' }}>←</button>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 10, letterSpacing: '0.3em', color: '#c9a96e' }}>HISTORY</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 22, color: '#8a6a6a' }}>投稿履歴</h1>
          </div>
        </div>

        {/* フィルター */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {(['all', 'nail', 'kitchen'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '8px 18px', borderRadius: 100, border: '1px solid rgba(138,106,106,0.2)', background: filter === f ? '#8a6a6a' : 'white', color: filter === f ? 'white' : '#8a6a6a', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s' }}>
              {f === 'all' ? '全て' : f === 'nail' ? '💅 ネイル' : '🚚 キッチンカー'}
            </button>
          ))}
        </div>

        {loading && <p style={{ textAlign: 'center', color: '#8a6a6a', opacity: 0.6, fontSize: 13, padding: 40 }}>読み込み中...</p>}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#8a6a6a', opacity: 0.5 }}>
            <p style={{ fontSize: 32, marginBottom: 12 }}>📭</p>
            <p style={{ fontSize: 14 }}>まだ投稿履歴がありません</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(post => (
            <div key={post.id} style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 16, padding: 20, border: `1px solid ${post.business === 'nail' ? 'rgba(138,106,106,0.12)' : 'rgba(74,124,106,0.12)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 11, color: post.business === 'nail' ? '#8a6a6a' : '#4a7c6a', fontWeight: 500 }}>
                  {post.business === 'nail' ? '💅 ネイル' : '🚚 キッチンカー'}
                </span>
                <span style={{ fontSize: 10, color: '#8a6a6a', opacity: 0.6 }}>{formatDate(post.created_at)}</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: '#4a3a3a', fontWeight: 300, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {post.caption}
              </p>
              {post.posted_at && (
                <span style={{ fontSize: 10, color: '#4a7c6a', background: '#e8f5ee', padding: '3px 10px', borderRadius: 100 }}>✅ 投稿済み</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
