'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const MENUS = ['ブラジリアン生ソーセージ', '牛タン串', 'ステーキ丼', 'ドリンク', '全メニュー']
const POST_TYPES = [
  { val: 'event', label: '出店告知', icon: '📍' },
  { val: 'menu', label: 'メニュー紹介', icon: '🍖' },
  { val: 'daily', label: '日常・雰囲気', icon: '☀️' },
  { val: 'appeal', label: '出店依頼募集', icon: '📢' },
]

export default function KitchenPage() {
  const router = useRouter()
  const [postType, setPostType] = useState('event')
  const [eventName, setEventName] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [menuFocus, setMenuFocus] = useState('全メニュー')
  const [memo, setMemo] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<Record<string, boolean>>({})

  const handleGenerate = async () => {
    setLoading(true); setResult(null); setError('')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business: 'kitchen', params: { postType, eventName, location, date, menuFocus, memo } }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setResult(data.data)
    } catch (e: any) {
      setError('生成に失敗しました。もう一度お試しください。')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(prev => ({ ...prev, [key]: true }))
    setTimeout(() => setCopied(prev => ({ ...prev, [key]: false })), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0f5f2 0%, #e8f0ec 50%, #f5f0e8 100%)', padding: '24px 16px 80px', fontFamily: "'Noto Sans JP', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Noto+Sans+JP:wght@300;400;500&display=swap');
        .chip-g { cursor:pointer; padding:7px 14px; border-radius:100px; border:1px solid rgba(74,124,106,0.2); font-size:12px; background:white; color:#3a4a3a; transition:all 0.2s; user-select:none; display:inline-block; }
        .chip-g:hover { background:#e8f0ec; } .chip-g.on { background:#4a7c6a; color:white; border-color:#4a7c6a; }
        .ptype-btn { cursor:pointer; padding:12px; border-radius:12px; border:1px solid rgba(74,124,106,0.2); background:white; text-align:center; transition:all 0.2s; }
        .ptype-btn:hover { background:#e8f0ec; } .ptype-btn.on { background:#4a7c6a; color:white; }
        .gen-btn-g { width:100%; padding:16px; background:#4a7c6a; color:white; border:none; border-radius:14px; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:18px; letter-spacing:0.1em; cursor:pointer; transition:all 0.3s; }
        .gen-btn-g:hover { background:#3a6a58; transform:translateY(-1px); } .gen-btn-g:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
        .copy-btn { cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:7px 14px; border-radius:100px; border:1px solid rgba(74,124,106,0.2); background:white; font-size:11px; color:#4a7c6a; transition:all 0.2s; margin-top:10px; }
        .copy-btn:hover { background:#e8f0ec; } .copy-btn.done { background:#4a7c6a; color:white; }
        .field { width:100%; padding:10px 14px; border:1px solid rgba(74,124,106,0.2); border-radius:10px; font-family:'Noto Sans JP',sans-serif; font-size:13px; color:#3a4a3a; background:white; outline:none; box-sizing:border-box; }
        .dot { display:inline-block; width:6px; height:6px; border-radius:50%; background:#a8c4b8; margin:0 3px; animation:bounce 1.2s infinite ease-in-out; }
        .dot:nth-child(2){animation-delay:0.2s} .dot:nth-child(3){animation-delay:0.4s}
        @keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.5s ease both; }
      `}</style>

      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
          <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, marginRight: 12, color: '#4a7c6a' }}>←</button>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 10, letterSpacing: '0.3em', color: '#4a7c6a' }}>KITCHEN CAR</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 22, color: '#3a5a4a' }}>投稿コンテンツ生成</h1>
          </div>
        </div>

        {/* 投稿タイプ */}
        <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: 24, marginBottom: 14, border: '1px solid rgba(74,124,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#4a7c6a', marginBottom: 14 }}>01 · 投稿タイプ</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {POST_TYPES.map(t => (
              <div key={t.val} className={`ptype-btn${postType === t.val ? ' on' : ''}`} onClick={() => setPostType(t.val)}>
                <span style={{ fontSize: 20 }}>{t.icon}</span>
                <p style={{ fontSize: 12, marginTop: 4 }}>{t.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 出店情報 */}
        <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: 24, marginBottom: 14, border: '1px solid rgba(74,124,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#4a7c6a', marginBottom: 14 }}>02 · 出店情報</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: '#4a7c6a', marginBottom: 6, fontWeight: 300 }}>イベント名（任意）</p>
              <input className="field" value={eventName} onChange={e => setEventName(e.target.value)} placeholder="例：岡崎城下家康くんまつり" />
            </div>
            <div>
              <p style={{ fontSize: 11, color: '#4a7c6a', marginBottom: 6, fontWeight: 300 }}>場所</p>
              <input className="field" value={location} onChange={e => setLocation(e.target.value)} placeholder="例：岡崎市・岡崎公園" />
            </div>
            <div>
              <p style={{ fontSize: 11, color: '#4a7c6a', marginBottom: 6, fontWeight: 300 }}>日時</p>
              <input className="field" value={date} onChange={e => setDate(e.target.value)} placeholder="例：4/20(土)・21(日) 10:00〜16:00" />
            </div>
          </div>
        </div>

        {/* メニュー・メモ */}
        <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(74,124,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#4a7c6a', marginBottom: 14 }}>03 · メニュー・メモ</p>
          <p style={{ fontSize: 11, color: '#4a7c6a', marginBottom: 8, fontWeight: 300 }}>フォーカスするメニュー</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {MENUS.map(m => <span key={m} className={`chip-g${menuFocus === m ? ' on' : ''}`} onClick={() => setMenuFocus(m)}>{m}</span>)}
          </div>
          <p style={{ fontSize: 11, color: '#4a7c6a', marginBottom: 6, fontWeight: 300 }}>メモ・特記事項（任意）</p>
          <textarea className="field" value={memo} onChange={e => setMemo(e.target.value)} placeholder="例：限定メニューあり、雨天中止の場合あり" rows={2} style={{ resize: 'none' }} />
        </div>

        <button className="gen-btn-g" onClick={handleGenerate} disabled={loading}>
          {loading ? <span><span className="dot" /><span className="dot" /><span className="dot" /></span> : '✦ AIがトレンドを調べて生成する'}
        </button>
        {error && <p style={{ textAlign: 'center', fontSize: 12, color: '#c06060', marginTop: 10 }}>{error}</p>}

        {result && (
          <div className="fade-up" style={{ marginTop: 20, background: 'rgba(255,255,255,0.9)', borderRadius: 20, padding: 24, border: '1px solid rgba(74,124,106,0.12)' }}>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#4a7c6a', marginBottom: 20 }}>Generated Result</p>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#4a7c6a', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· Caption ·</p>
              <div style={{ background: '#e8f5ee', borderRadius: 12, padding: '14px 16px', fontSize: 13, lineHeight: 2, color: '#3a4a3a', whiteSpace: 'pre-wrap', fontWeight: 300 }}>{result.caption}</div>
              <button className={`copy-btn${copied.caption ? ' done' : ''}`} onClick={() => handleCopy('caption', result.caption)}>{copied.caption ? '✓ コピーしました' : '📋 コピーする'}</button>
            </div>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#4a7c6a', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· Hashtags ·</p>
              <div style={{ background: '#f0f5eb', borderRadius: 12, padding: '14px 16px', fontSize: 12, lineHeight: 2, color: '#4a5a3a', fontWeight: 300 }}>{result.hashtags}</div>
              <button className={`copy-btn${copied.hashtags ? ' done' : ''}`} onClick={() => handleCopy('hashtags', result.hashtags)}>{copied.hashtags ? '✓ コピーしました' : '📋 コピーする'}</button>
            </div>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#4a7c6a', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· 投稿アドバイス ·</p>
              {result.advice?.split('\n').filter(Boolean).map((a: string, i: number) => (
                <p key={i} style={{ fontSize: 13, lineHeight: 1.8, color: '#3a4a3a', marginBottom: 6, fontWeight: 300 }}>{a}</p>
              ))}
            </div>

            <button className="gen-btn-g" onClick={handleGenerate} disabled={loading} style={{ fontSize: 15 }}>↺ 別パターンを生成する</button>
          </div>
        )}
      </div>
    </div>
  )
}
