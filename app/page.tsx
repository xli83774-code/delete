'use client'

import Link from 'next/link'
import { useState } from 'react'

const cases = [
  { market: '中东 · 沙特', title: 'TikTok Shop 上新转化低', need: '需要懂阿语内容、本地达人和履约链路的人才', tag: '增长验证', budget: '¥8,000 起' },
  { market: '欧洲 · 德国', title: '独立站进入合规审核', need: '需要 GDPR 与广告素材合规经验的专家', tag: '合规诊断', budget: '¥6,000 起' },
  { market: '东南亚 · 印尼', title: '本地团队招聘效率不足', need: '需要有印尼招聘与雇主品牌实战经验的人才', tag: '组织搭建', budget: '¥5,000 起' },
]

const stages = [
  ['01', '提交真实问题', '企业用一页表单明确市场、目标、约束和预算。'],
  ['02', '验证匹配能力', '围绕问题设计 3–7 天微型验证任务，输出可比较的能力证据。'],
  ['03', '启动付费试单', '以小项目开始合作；交付可复用，人才价值也被沉淀。'],
]

export default function Home() {
  const [audience, setAudience] = useState<'company' | 'talent'>('company')

  return (
    <main className="min-h-screen bg-[#fbfcfe] text-slate-900">
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-sm text-white">D</span>
            <span>Duduhire <em className="not-italic text-blue-700">2.0</em></span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#how">如何运作</a>
            <Link href="/enterprise">企业问题池</Link>
            <Link href="/consulting">求职咨询</Link>
          </div>
          <Link href={audience === 'company' ? '/enterprise' : '/talent'} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            {audience === 'company' ? '发布问题' : '建立画像'}
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-24">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800">出海人才价值重塑 · MVP Demo</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            让真实业务问题，找到<br /><span className="text-blue-700">被验证过的人才能力</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Duduhire 先把项目经历拆解为可验证的原子技能，再连接出海企业的紧急问题与具备实战能力的人才。先完成能力验证，再从小额付费试单开始。</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setAudience('company')} className={`rounded-lg px-4 py-2.5 text-sm font-medium ${audience === 'company' ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700'}`}>我是出海企业</button>
            <button onClick={() => setAudience('talent')} className={`rounded-lg px-4 py-2.5 text-sm font-medium ${audience === 'talent' ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700'}`}>我是出海人才</button>
          </div>
          <div className="mt-5 flex items-center gap-4 text-sm text-slate-600">
            <Link className="font-medium text-blue-700" href={audience === 'company' ? '/enterprise' : '/talent'}>{audience === 'company' ? '提交一个真实业务问题 →' : '建立我的能力画像 →'}</Link>
            <Link href="/consulting">先做求职诊断</Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4"><div><p className="text-sm font-medium">本周能力验证看板</p><p className="mt-1 text-xs text-slate-500">面向出海企业的真实问题</p></div><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">运行中</span></div>
          <div className="grid grid-cols-3 gap-3 py-5"><Stat value="18" label="开放问题" /><Stat value="42" label="验证中人才" /><Stat value="6" label="付费试单" /></div>
          <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs font-medium text-slate-500">最新匹配</p><p className="mt-2 font-medium">沙特 TikTok 增长项目</p><p className="mt-1 text-sm leading-6 text-slate-600">3 位候选人已完成本地化内容拆解任务，等待企业查看能力报告。</p><Link href="/enterprise" className="mt-3 inline-block text-sm font-medium text-blue-700">查看项目进度 →</Link></div>
        </div>
      </section>

      <section id="how" className="border-y border-slate-200 bg-white py-16"><div className="mx-auto max-w-6xl px-5"><p className="text-sm font-semibold text-blue-700">核心闭环</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">不只推荐人，先让能力被看见</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{stages.map(([number, title, text]) => <div key={number} className="rounded-xl border border-slate-200 p-6"><span className="text-sm font-semibold text-blue-700">{number}</span><h3 className="mt-7 text-lg font-semibold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></div>)}</div></div></section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-sm font-semibold text-blue-700">平台底层能力</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">技能原子化，让经验可以被验证、被匹配、被复用</h2><p className="mt-4 leading-7 text-slate-600">不是把人才贴上笼统标签，而是把真实项目拆成清晰的市场、任务、方法和可衡量结果，形成可调用的能力单元。</p><Link href="/talent" className="mt-6 inline-block text-sm font-medium text-blue-700">查看我的技能拆解 →</Link></div><div className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm font-medium">从经历到能力报告</p><div className="mt-5 grid gap-3 sm:grid-cols-4"><Flow title="项目经历" text="沙特 TikTok 上新" /><Flow title="原子技能" text="阿语内容本地化" /><Flow title="验证任务" text="拆解 3 条素材" /><Flow title="能力报告" text="匹配分 92" /></div></div></section>

      <section className="mx-auto max-w-6xl px-5 py-16"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-blue-700">企业问题池</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">用真实业务问题筛选真正能解决问题的人</h2></div><Link href="/enterprise" className="text-sm font-medium text-blue-700">进入企业工作台 →</Link></div><div className="mt-8 grid gap-5 lg:grid-cols-3">{cases.map(item => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex justify-between gap-3"><span className="text-sm text-slate-500">{item.market}</span><span className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">{item.tag}</span></div><h3 className="mt-5 text-lg font-semibold">{item.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{item.need}</p><div className="mt-5 border-t border-slate-100 pt-4 text-sm font-medium text-slate-700">试单预算 {item.budget}</div></article>)}</div></section>

      <section className="bg-slate-950 py-16 text-white"><div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2"><div><p className="text-sm font-semibold text-blue-300">同时服务人才成长</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">从求职咨询，走向可证明的出海能力</h2><p className="mt-4 max-w-xl leading-7 text-slate-300">AI 初步诊断简历与目标岗位，专家复核给出行动建议；进入能力验证后，报告成为可被企业理解的工作证据。</p></div><div className="flex items-center md:justify-end"><Link href="/consulting" className="rounded-lg bg-white px-5 py-3 text-sm font-medium text-slate-950">体验求职咨询流程 →</Link></div></div></section>
    </main>
  )
}

function Stat({ value, label }: { value: string; label: string }) { return <div><p className="text-2xl font-semibold text-slate-950">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div> }
function Flow({ title, text }: { title: string; text: string }) { return <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs font-medium text-blue-700">{title}</p><p className="mt-2 text-sm font-medium leading-5">{text}</p></div> }
