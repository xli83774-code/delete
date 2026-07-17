import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Duduhire 2.0｜出海人才价值重塑',
  description: '连接出海企业真实问题与被验证过的人才能力。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>
}
