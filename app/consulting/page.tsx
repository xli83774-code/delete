'use client'
import Link from 'next/link'
import { useState } from 'react'

const skills = [
  ['#阿语内容本地化', '92', '完成沙特上新内容重构'],
  ['#达人投放拆解', '88', '建立达人分层与预算模型'],
  ['#转化链路诊断', '81', '定位落地页转化断点'],
]

export default function ConsultingPage() {
  const [generated, setGenerated] = useState(false)
  return <main className="min-h-screen bg-slate-50 text-slate-900"><Header /><div className="mx-auto max-w-4xl px-5 py-12"><div className="text-center"><p className="text-sm font-semibold text-blue-700">AI 能力解码</p><h1 className="mt-2 text-3xl font-semibold">生成我的原子技能护照</h1><p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">上传简历，或描述你最强的一段出海/AI实战经历，让AI翻译Title背后的隐性价值。</p></div>{!generated ? <section className="mx-auto mt-8 max-w-2xl rounded-xl border border-slate-200 bg-white p-6"><label className="text-sm font-medium">用一句话描述最强实战经历</label><div className="mt-2 min-h-28 rounded-lg border border-slate-300 p-4 text-sm leading-6 text-slate-500">我负责沙特 TikTok Shop 从0到1，重做阿语内容、达人筛选和落地页，三个月把转化率提升了42%……</div><div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">也可以上传 PDF / Word 简历，或使用语音描述</div><button onClick={() => setGenerated(true)} className="mt-5 w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-medium text-white">免费生成3–5个隐性原子技能</button></section> : <section className="mx-auto mt-8 max-w-3xl rounded-xl border border-slate-200 bg-white"><div className="border-b border-slate-100 p-6"><p className="text-sm font-medium text-blue-700">嘟嘟嗨 · 原子技能护照</p><h2 className="mt-1 text-xl font-semibold">林安｜中东增长破局者</h2><p className="mt-1 text-sm text-slate-500">AI解码结果 · 可由行业顾问复核</p></div><div className="grid gap-4 p-6 md:grid-cols-3">{skills.map(([name, score, proof]) => <div key={name} className="rounded-lg bg-slate-50 p-4"><p className="font-medium text-blue-700">{name}</p><p className="mt-3 text-3xl font-semibold">{score}</p><p className="mt-2 text-xs leading-5 text-slate-600">{proof}</p></div>)}</div><div className="border-t border-slate-100 p-6"><p className="font-medium">双轨变现方向</p><p className="mt-2 text-sm text-slate-600">全职跃升：中东增长负责人　·　微顾问：沙特内容与转化诊断</p><div className="mt-5 flex gap-3"><Link href="/talent" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white">保存图谱并加入人才库</Link><button onClick={() => setGenerated(false)} className="text-sm text-slate-500">重新解码</button></div></div></section>}</div></main>
}
function Header(){return <nav className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"><Link href="/" className="font-semibold">Duduhire 人才端</Link><div className="flex gap-4 text-sm"><Link className="font-medium text-blue-700" href="/consulting">能力解码</Link><Link href="/talent">我的技能护照</Link><Link className="text-slate-500" href="/enterprise">切换到企业端</Link></div></div></nav>}
