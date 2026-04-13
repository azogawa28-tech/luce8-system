import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Luce8 SNS運用システム',
  description: 'ネイルサロン・キッチンカーのSNS運用自動化',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
