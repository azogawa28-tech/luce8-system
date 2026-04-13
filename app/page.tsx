'use client'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fdf6f0 0%, #f5ebe8 50%, #fdf0f5 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 20px',
      fontFamily: "'Noto Sans JP', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Noto+Sans+JP:wght@300;400;500&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .card { animation: fadeUp 0.6s ease both; cursor: pointer; background: rgba(255,255,255,0.85); border-radius: 24px; padding: 36px 28px; width: 100%; max-width: 320px; border: 1px solid rgba(138,106,106,0.12); transition: all 0.3s ease; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(138,106,106,0.15); }
        .card-green { border-color: rgba(74,124,106,0.15); }
        .card-green:hover { box-shadow: 0 12px 40px rgba(74,124,106,0.15); }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.4em', color: '#c9a96e', marginBottom: 10 }}>LUCE8 · SYSTEM</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 32, color: '#8a6a6a', letterSpacing: '0.05em', lineHeight: 1.3 }}>SNS運用<br />ダッシュボード</h1>
        <div style={{ width: 36, height: 1, background: '#c9a96e', margin: '16px auto', opacity: 0.5 }} />
        <p style={{ fontSize: 12, color: '#8a6a6a', opacity: 0.7 }}>どちらの投稿を作りますか？</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', maxWidth: 320 }}>
        {/* ネイルサロン */}
        <div className="card" style={{ animationDelay: '0.1s' }} onClick={() => router.push('/nail')}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>💅</div>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#c9a96e', marginBottom: 6 }}>NAIL SALON</p>
          <h2 style={{ fontSize: 20, fontWeight: 400, color: '#4a3a3a', marginBottom: 8 }}>luce_otto_nail</h2>
          <p style={{ fontSize: 12, color: '#8a6a6a', lineHeight: 1.7, fontWeight: 300 }}>キャプション・ハッシュタグ・リール台本を生成</p>
        </div>

        {/* キッチンカー */}
        <div className="card card-green" style={{ animationDelay: '0.2s' }} onClick={() => router.push('/kitchen')}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🚚</div>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 11, letterSpacing: '0.3em', color: '#4a7c6a', marginBottom: 6 }}>KITCHEN CAR</p>
          <h2 style={{ fontSize: 20, fontWeight: 400, color: '#4a3a3a', marginBottom: 8 }}>olive_kitchen_car</h2>
          <p style={{ fontSize: 12, color: '#6a8a7a', lineHeight: 1.7, fontWeight: 300 }}>出店告知・メニュー投稿・集客文を生成</p>
        </div>

        {/* 投稿履歴 */}
        <div className="card" style={{ animationDelay: '0.3s', background: 'rgba(255,255,255,0.5)' }} onClick={() => router.push('/dashboard')}>
          <div style={{ fontSize: 28, marginBottom: 10 }}>📊</div>
          <h2 style={{ fontSize: 18, fontWeight: 400, color: '#4a3a3a', marginBottom: 6 }}>投稿履歴・管理</h2>
          <p style={{ fontSize: 12, color: '#8a6a6a', lineHeight: 1.7, fontWeight: 300 }}>過去の投稿を確認・重複チェック</p>
        </div>

        {/* 出店依頼ページ */}
        <div className="card card-green" style={{ animationDelay: '0.4s', background: 'rgba(255,255,255,0.5)' }} onClick={() => router.push('/inquiry')}>
          <div style={{ fontSize: 28, marginBottom: 10 }}>📋</div>
          <h2 style={{ fontSize: 18, fontWeight: 400, color: '#4a3a3a', marginBottom: 6 }}>出店依頼フォーム</h2>
          <p style={{ fontSize: 12, color: '#6a8a7a', lineHeight: 1.7, fontWeight: 300 }}>主催者向けページ・依頼管理</p>
        </div>
      </div>
    </div>
  )
}
