'use client'

import Link from 'next/link'
import { useState } from 'react'

const candidates = [
  { name: '林安', role: '中东增长负责人', score: 92, evidence: '完成沙特 TikTok 内容本地化拆解', status: '建议试单' },
  { name: '周晴', role: '跨境内容策略师', score: 86, evidence: '完成达人筛选与投放预算任务', status: '建议面谈' },
  { name: '陈默', role: '独立站增长顾问', score: 78, evidence: '具备中东市场项目经历', status: '补充验证' },
]

export default function EnterprisePage() {
  const [submitted, setSubmitted] = useState(false)
  return <main className="min-h-screen bg-slate-50 text-slate-900"><Header /><div className="mx-auto max-w-6xl px-5 py-9"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-blue-700">企业能力拼图</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">不用写 JD，说清业务卡在哪里</h1><p className="mt-2 text-slate-600">AI 将模糊痛点翻译为原子技能组合，再匹配最合适的 Top 3 人才。</p></div><button onClick={() => setSubmitted(true)} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white">开始业务痛点诊断</button></div>
  {submitted && <div className="mt-6 rounded-xl border border-blue-200 bg-white p-5"><p className="text-sm font-semibold text-blue-700">AI 痛点诊断结果</p><p className="mt-2 font-medium">“想在印尼做 TikTok，但内容持续被限流”</p><div className="mt-4 flex flex-wrap gap-2">{['#印尼内容合规', '#TikTok流量诊断', '#本地化素材策略', '#达人投放'].map(x => <span key={x} className="rounded bg-blue-50 px-3 py-1.5 text-sm text-blue-700">{x}</span>)}</div><p className="mt-4 text-sm text-slate-600">已匹配 Top 3，可选择全职沟通或微顾问破局。</p><button onClick={() => setSubmitted(false)} className="mt-3 text-sm font-medium text-blue-700">收起结果</button></div>}
  <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.4fr]"><aside className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm font-semibold">当前项目</p><div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4"><span className="text-xs font-medium text-blue-700">验证进行中 · 第 4 天</span><h2 className="mt-2 font-semibold">沙特 TikTok Shop 增长项目</h2><p className="mt-2 text-sm leading-6 text-slate-600">目标：验证候选人是否能完成阿语内容、本地达人与转化链路的第一轮诊断。</p><div className="mt-4 flex items-center justify-between text-sm"><span className="text-slate-500">验证进度</span><span className="font-medium text-blue-700">3 / 5 人完成</span></div><div className="mt-2 h-2 overflow-hidden rounded bg-blue-100"><div className="h-full w-3/5 rounded bg-blue-600" /></div></div><div className="mt-5 border-t border-slate-100 pt-4 text-sm"><p className="text-slate-500">试单预算</p><p className="mt-1 font-semibold">¥8,000 – ¥15,000</p></div></aside>
  <section className="rounded-xl border border-slate-200 bg-white"><div className="border-b border-slate-100 p-5"><h2 className="font-semibold">候选人能力报告</h2><p className="mt-1 text-sm text-slate-500">排序依据：验证任务得分、业务相关性与交付清晰度</p></div><div className="divide-y divide-slate-100">{candidates.map((person) => <div key={person.name} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex items-center gap-2"><h3 className="font-semibold">{person.name}</h3><span className="text-sm text-slate-500">{person.role}</span></div><p className="mt-2 text-sm text-slate-600">验证证据：{person.evidence}</p></div><div className="flex items-center gap-3"><div className="text-right"><p className="text-lg font-semibold text-slate-950">{person.score}</p><p className="text-xs text-slate-500">能力匹配分</p></div><button className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">{person.status}</button></div></div>)}</div></section></div></div></main>
}

function Header() { return <nav className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"><Link href="/" className="font-semibold">Duduhire 企业端</Link><div className="flex gap-4 text-sm"><Link className="font-medium text-blue-700" href="/enterprise">能力拼图</Link><a href="#candidates">Top 3 人才</a><Link className="text-slate-500" href="/consulting">切换到人才端</Link></div></div></nav> }
