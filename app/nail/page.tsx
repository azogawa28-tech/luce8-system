'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const COLORS = ['ピンク系', 'ベージュ・ヌード', 'ホワイト', 'ブルー・パープル', 'レッド', 'グリーン', 'ブラウン', 'グレー']
const STYLES = ['シンプル', 'ニュアンス', 'フレンチ', 'グラデーション', 'ミラー・オーロラ', 'フラワー', 'ストーン', '大人っぽい', '可愛い']
const SEASONS = ['春', '夏', '秋', '冬', 'オールシーズン']
const POST_TYPES = [
  { val: 'design', label: 'デザイン紹介', icon: '💅' },
  { val: 'reel', label: 'リール用', icon: '🎬' },
  { val: 'campaign', label: 'キャンペーン', icon: '🎁' },
  { val: 'daily', label: '日常・サロン', icon: '🐱' },
]
const TONES = [
  { val: '上品・大人っぽい', icon: '✨', desc: '洗練された言葉遣い' },
  { val: 'やさしい・ほっこり', icon: '🌿', desc: '温かみのある文体' },
  { val: 'トレンド・おしゃれ', icon: '🔥', desc: '今どきの言い回し' },
  { val: '親しみやすい', icon: '💬', desc: '話しかけるような文体' },
]

export default function NailPage() {
  const router = useRouter()
  const [colors, setColors] = useState<string[]>([])
  const [styles, setStyles] = useState<string[]>([])
  const [season, setSeason] = useState('')
  const [postType, setPostType] = useState('design')
  const [tone, setTone] = useState('上品・大人っぽい')
  const [memo, setMemo] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<Record<string, boolean>>({})

  const toggle = (val: string, list: string[], setList: (v: string[]) => void) => {
    setList(list.includes(val) ? list.filter(v => v !== val) : [...list, val])
  }

  const handleGenerate = async () => {
    if (colors.length === 0 && styles.length === 0) { setError('色またはスタイルを選択してください'); return }
    setLoading(true); setResult(null); setError('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business: 'nail', params: { colors, styles, season, postType, tone, memo } }),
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

  const handlePosted = async () => {
    if (!result?.id) return
    await fetch('/api/posts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: result.id }) })
    alert('投稿済みとして記録しました✅')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fdf6f0 0%, #f5ebe8 50%, #fdf0f5 100%)', padding: '24px 16px 80px', fontFamily: "'Noto Sans JP', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Noto+Sans+JP:wght@300;400;500&display=swap');
        .chip { cursor:pointer; padding:7px 14px; border-radius:100px; border:1px solid rgba(138,106,106,0.2); font-size:12px; background:white; color:#4a3a3a; transition:all 0.2s; user-select:none; display:inline-block; }
        .chip:hover { background:#f5e6e6; } .chip.on { background:#8a6a6a; color:white; border-color:#8a6a6a; }
        .tone-btn { cursor:pointer; padding:12px; border-radius:12px; border:1px solid rgba(138,106,106,0.2); background:white; text-align:center; transition:all 0.2s; }
        .tone-btn:hover { background:#f5e6e6; } .tone-btn.on { background:#fdf0f0; border-color:#8a6a6a; }
        .ptype-btn { cursor:pointer; padding:10px 14px; border-radius:12px; border:1px solid rgba(138,106,106,0.2); background:white; text-align:center; transition:all 0.2s; }
        .ptype-btn:hover { background:#f5e6e6; } .ptype-btn.on { background:#8a6a6a; color:white; border-color:#8a6a6a; }
        .gen-btn { width:100%; padding:16px; background:#8a6a6a; color:white; border:none; border-radius:14px; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:18px; letter-spacing:0.1em; cursor:pointer; transition:all 0.3s; }
        .gen-btn:hover { background:#6d5050; transform:translateY(-1px); } .gen-btn:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
        .copy-btn { cursor:pointer; display:inline-flex; align-items:center; gap:6px; padding:7px 14px; border-radius:100px; border:1px solid rgba(138,106,106,0.2); background:white; font-size:11px; color:#8a6a6a; transition:all 0.2s; margin-top:10px; }
        .copy-btn:hover { background:#f5e6e6; } .copy-btn.done { background:#8a6a6a; color:white; }
        .dot { display:inline-block; width:6px; height:6px; border-radius:50%; background:#e8c4c4; margin:0 3px; animation:bounce 1.2s infinite ease-in-out; }
        .dot:nth-child(2){animation-delay:0.2s} .dot:nth-child(3){animation-delay:0.4s}
        @keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.5s ease both; }
      `}</style>

      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {/* ヘッダー */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
          <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, marginRight: 12, color: '#8a6a6a' }}>←</button>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 10, letterSpacing: '0.3em', color: '#c9a96e' }}>NAIL SALON</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 22, color: '#8a6a6a' }}>投稿コンテンツ生成</h1>
          </div>
        </div>

        {/* 投稿タイプ */}
        <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 24, marginBottom: 14, border: '1px solid rgba(138,106,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#c9a96e', marginBottom: 14 }}>01 · 投稿タイプ</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {POST_TYPES.map(t => (
              <div key={t.val} className={`ptype-btn${postType === t.val ? ' on' : ''}`} onClick={() => setPostType(t.val)}>
                <span style={{ fontSize: 18 }}>{t.icon}</span>
                <p style={{ fontSize: 12, marginTop: 4 }}>{t.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* デザイン情報 */}
        <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 24, marginBottom: 14, border: '1px solid rgba(138,106,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#c9a96e', marginBottom: 14 }}>02 · デザイン情報</p>
          <p style={{ fontSize: 11, color: '#8a6a6a', marginBottom: 8, fontWeight: 300 }}>色系統</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {COLORS.map(c => <span key={c} className={`chip${colors.includes(c) ? ' on' : ''}`} onClick={() => toggle(c, colors, setColors)}>{c}</span>)}
          </div>
          <p style={{ fontSize: 11, color: '#8a6a6a', marginBottom: 8, fontWeight: 300 }}>スタイル</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {STYLES.map(s => <span key={s} className={`chip${styles.includes(s) ? ' on' : ''}`} onClick={() => toggle(s, styles, setStyles)}>{s}</span>)}
          </div>
          <p style={{ fontSize: 11, color: '#8a6a6a', marginBottom: 8, fontWeight: 300 }}>季節</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {SEASONS.map(s => <span key={s} className={`chip${season === s ? ' on' : ''}`} onClick={() => setSeason(season === s ? '' : s)}>{s}</span>)}
          </div>
          <p style={{ fontSize: 11, color: '#8a6a6a', marginBottom: 8, fontWeight: 300 }}>こだわり・メモ（任意）</p>
          <textarea value={memo} onChange={e => setMemo(e.target.value)} placeholder="例：結婚式向け、短い爪でも映えるよう工夫" rows={2} style={{ width: '100%', padding: '10px 14px', border: '1px solid rgba(138,106,106,0.2)', borderRadius: 10, fontFamily: "'Noto Sans JP',sans-serif", fontSize: 13, color: '#4a3a3a', background: 'white', resize: 'none', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        {/* トーン */}
        <div style={{ background: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 24, marginBottom: 20, border: '1px solid rgba(138,106,106,0.12)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#c9a96e', marginBottom: 14 }}>03 · トーン</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {TONES.map(t => (
              <div key={t.val} className={`tone-btn${tone === t.val ? ' on' : ''}`} onClick={() => setTone(t.val)}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{t.icon}</div>
                <div style={{ fontSize: 11, color: '#4a3a3a' }}>{t.val}</div>
                <div style={{ fontSize: 10, color: '#8a6a6a', opacity: 0.7, marginTop: 2 }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <button className="gen-btn" onClick={handleGenerate} disabled={loading}>
          {loading ? <span><span className="dot" /><span className="dot" /><span className="dot" /></span> : '✦ AIがトレンドを調べて生成する'}
        </button>
        {error && <p style={{ textAlign: 'center', fontSize: 12, color: '#c06060', marginTop: 10 }}>{error}</p>}

        {/* 結果 */}
        {result && (
          <div className="fade-up" style={{ marginTop: 20, background: 'rgba(255,255,255,0.9)', borderRadius: 20, padding: 24, border: '1px solid rgba(138,106,106,0.12)' }}>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#c9a96e', marginBottom: 20 }}>Generated Result</p>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#c9a96e', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· Caption ·</p>
              <div style={{ background: '#fdf0f5', borderRadius: 12, padding: '14px 16px', fontSize: 13, lineHeight: 2, color: '#4a3a3a', whiteSpace: 'pre-wrap', fontWeight: 300 }}>{result.caption}</div>
              <button className={`copy-btn${copied.caption ? ' done' : ''}`} onClick={() => handleCopy('caption', result.caption)}>{copied.caption ? '✓ コピーしました' : '📋 コピーする'}</button>
            </div>

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#c9a96e', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· Hashtags ·</p>
              <div style={{ background: '#f5f0eb', borderRadius: 12, padding: '14px 16px', fontSize: 12, lineHeight: 2, color: '#6a5a5a', fontWeight: 300 }}>{result.hashtags}</div>
              <button className={`copy-btn${copied.hashtags ? ' done' : ''}`} onClick={() => handleCopy('hashtags', result.hashtags)}>{copied.hashtags ? '✓ コピーしました' : '📋 コピーする'}</button>
            </div>

            {result.reel_script && postType === 'reel' && (
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#c9a96e', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· リール台本 ·</p>
                <div style={{ background: '#f0f0f5', borderRadius: 12, padding: '14px 16px', fontSize: 13, lineHeight: 1.9, color: '#4a3a3a', whiteSpace: 'pre-wrap', fontWeight: 300 }}>{result.reel_script}</div>
                <button className={`copy-btn${copied.reel ? ' done' : ''}`} onClick={() => handleCopy('reel', result.reel_script)}>{copied.reel ? '✓ コピーしました' : '📋 コピーする'}</button>
              </div>
            )}

            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.25em', color: '#c9a96e', marginBottom: 8, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>· 投稿アドバイス ·</p>
              {result.advice?.split('\n').filter(Boolean).map((a: string, i: number) => (
                <p key={i} style={{ fontSize: 13, lineHeight: 1.8, color: '#4a3a3a', marginBottom: 6, fontWeight: 300 }}>{a}</p>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button className="gen-btn" onClick={handleGenerate} disabled={loading} style={{ flex: 1, fontSize: 14 }}>↺ 別パターン</button>
              <button onClick={handlePosted} style={{ flex: 1, padding: '14px', background: 'white', border: '1px solid rgba(138,106,106,0.3)', borderRadius: 14, fontSize: 13, color: '#8a6a6a', cursor: 'pointer' }}>✅ 投稿済みにする</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
