'use client'
import { useState } from 'react'

export default function InquiryPage() {
  const [form, setForm] = useState({ name: '', organization: '', email: '', phone: '', event_name: '', event_date: '', event_location: '', expected_visitors: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const update = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.event_name || !form.event_date || !form.event_location) {
      setError('必須項目をすべて入力してください'); return
    }
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setDone(true)
    } catch { setError('送信に失敗しました。メールでご連絡ください。') }
    finally { setLoading(false) }
  }

  const menus = [
    { name: 'ブラジリアン生ソーセージ', desc: 'ブラジル直輸入の本格生ソーセージ。ジューシーで香ばしい一品。', icon: '🌭' },
    { name: '牛タン串', desc: '厚切り牛タンを豪快に串焼き。柔らかく旨みたっぷり。', icon: '🍢' },
    { name: 'ステーキ丼', desc: '厳選牛肉を使ったボリューム満点のステーキ丼。', icon: '🥩' },
    { name: '各種ドリンク', desc: 'ソフトドリンク各種。フードに合わせてどうぞ。', icon: '🥤' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #1a2a1f 0%, #2a3a2a 40%, #1f3028 100%)', padding: '0 0 80px', fontFamily: "'Noto Sans JP', sans-serif", color: 'white' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Noto+Sans+JP:wght@300;400;500&display=swap');
        .field { width:100%; padding:12px 16px; border:1px solid rgba(255,255,255,0.15); border-radius:10px; font-family:'Noto Sans JP',sans-serif; font-size:13px; color:white; background:rgba(255,255,255,0.08); outline:none; box-sizing:border-box; transition:border-color 0.2s; }
        .field:focus { border-color:rgba(201,169,110,0.5); background:rgba(255,255,255,0.12); }
        .field::placeholder { color:rgba(255,255,255,0.3); }
        .submit-btn { width:100%; padding:16px; background:linear-gradient(135deg, #c9a96e, #a8885a); color:white; border:none; border-radius:14px; font-family:'Cormorant Garamond',serif; font-style:italic; font-size:18px; letter-spacing:0.1em; cursor:pointer; transition:all 0.3s; }
        .submit-btn:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(201,169,110,0.3); }
        .submit-btn:disabled { opacity:0.5; cursor:not-allowed; transform:none; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.6s ease both; }
      `}</style>

      {/* ヒーロー */}
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '60px 24px 48px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 12, letterSpacing: '0.5em', color: '#c9a96e', marginBottom: 12 }}>OLIVE KITCHEN CAR</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 'clamp(28px,7vw,44px)', letterSpacing: '0.05em', lineHeight: 1.2, marginBottom: 20 }}>出店依頼<br />受付フォーム</h1>
        <p style={{ fontSize: 13, lineHeight: 1.9, color: 'rgba(255,255,255,0.7)', maxWidth: 400, margin: '0 auto' }}>
          フェス・マルシェ・企業イベントなど各種イベントへの出店承ります。<br />まずはお気軽にお問い合わせください。
        </p>
      </div>

      <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 20px' }}>

        {/* メニュー紹介 */}
        <div style={{ marginTop: 48, marginBottom: 48 }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.4em', color: '#c9a96e', textAlign: 'center', marginBottom: 24 }}>OUR MENU</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {menus.map(m => (
              <div key={m.name} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '20px 16px', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)' }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{m.icon}</div>
                <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, color: 'rgba(255,255,255,0.9)' }}>{m.name}</p>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontWeight: 300 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 実績 */}
        <div style={{ marginBottom: 48, background: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.4em', color: '#c9a96e', marginBottom: 20 }}>TRACK RECORD</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['岩倉桜まつり ミニSLマーケット', '小牧祥雲寺 ご縁日', 'Meiko\'s Fes ASOBERU', '鍋フェス in いわくら', 'Dance Gourmet'].map(e => (
              <div key={e} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 300 }}>
                <span style={{ color: '#c9a96e', fontSize: 10 }}>▷</span>{e}
              </div>
            ))}
          </div>
        </div>

        {/* フォーム */}
        {done ? (
          <div className="fade-up" style={{ textAlign: 'center', padding: '60px 20px', background: 'rgba(255,255,255,0.06)', borderRadius: 20, border: '1px solid rgba(201,169,110,0.3)' }}>
            <p style={{ fontSize: 40, marginBottom: 16 }}>✅</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 24, marginBottom: 12, color: '#c9a96e' }}>お問い合わせありがとうございます</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.9, fontWeight: 300 }}>内容を確認の上、3営業日以内にご連絡いたします。<br />しばらくお待ちください。</p>
          </div>
        ) : (
          <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 20, padding: 28, border: '1px solid rgba(255,255,255,0.08)' }}>
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.4em', color: '#c9a96e', marginBottom: 24 }}>INQUIRY FORM</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>お名前 <span style={{ color: '#c9a96e' }}>*</span></p>
                <input className="field" value={form.name} onChange={e => update('name', e.target.value)} placeholder="山田 太郎" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>団体・会社名</p>
                <input className="field" value={form.organization} onChange={e => update('organization', e.target.value)} placeholder="〇〇実行委員会" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>メールアドレス <span style={{ color: '#c9a96e' }}>*</span></p>
                <input className="field" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="email@example.com" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>電話番号</p>
                <input className="field" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="090-0000-0000" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>イベント名 <span style={{ color: '#c9a96e' }}>*</span></p>
                <input className="field" value={form.event_name} onChange={e => update('event_name', e.target.value)} placeholder="〇〇マルシェ2025" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>開催日時 <span style={{ color: '#c9a96e' }}>*</span></p>
                <input className="field" value={form.event_date} onChange={e => update('event_date', e.target.value)} placeholder="2025年6月14日(土) 10:00〜16:00" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>開催場所 <span style={{ color: '#c9a96e' }}>*</span></p>
                <input className="field" value={form.event_location} onChange={e => update('event_location', e.target.value)} placeholder="愛知県〇〇市〇〇公園" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>予想来場者数</p>
                <input className="field" value={form.expected_visitors} onChange={e => update('expected_visitors', e.target.value)} placeholder="500〜1000人" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 6, fontWeight: 300 }}>その他・ご要望</p>
                <textarea className="field" value={form.message} onChange={e => update('message', e.target.value)} placeholder="電源の有無、スペースのサイズ、その他ご要望など" rows={4} style={{ resize: 'none' }} />
              </div>
              {error && <p style={{ fontSize: 12, color: '#f09090', textAlign: 'center' }}>{error}</p>}
              <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
                {loading ? '送信中...' : '✦ 出店依頼を送信する'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
