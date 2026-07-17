'use client'
import { useState } from 'react'
import Link from 'next/link'

type Role = 'talent' | 'company'

export default function AuthPage() {
  const [role, setRole] = useState<Role | null>(null)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('111111')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const login = () => {
    if (!role) return setError('请先选择登录身份')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('请输入有效邮箱地址')
    if (code !== '111111') return setError('演示验证码为 111111')
    localStorage.setItem('duduhire_logged_in', 'true')
    localStorage.setItem('duduhire_role', role)
    window.location.href = role === 'company' ? '/enterprise' : '/consulting'
  }

  return <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-900"><div className="mx-auto max-w-xl"><Link href="/" className="font-semibold">Duduhire 2.0</Link><div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"><p className="text-sm font-semibold text-blue-700">账号登录</p><h1 className="mt-2 text-3xl font-semibold">先选择你的身份</h1><p className="mt-2 text-sm leading-6 text-slate-600">不同角色拥有独立工作台、导航和业务流程，登录后不会混用。</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><button onClick={() => setRole('talent')} className={`rounded-xl border-2 p-5 text-left ${role === 'talent' ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}><p className="font-semibold">我是人才</p><p className="mt-2 text-sm leading-6 text-slate-600">解码原子技能，获得全职与微顾问机会</p></button><button onClick={() => setRole('company')} className={`rounded-xl border-2 p-5 text-left ${role === 'company' ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}><p className="font-semibold">我是企业</p><p className="mt-2 text-sm leading-6 text-slate-600">诊断业务痛点，匹配 Top 3 破局者</p></button></div><div className="mt-6"><label className="text-sm font-medium">邮箱地址</label><input value={email} onChange={e => setEmail(e.target.value)} placeholder={role === 'company' ? '请输入企业邮箱' : '请输入个人邮箱'} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" /></div>{sent && <div className="mt-4"><label className="text-sm font-medium">验证码</label><input value={code} onChange={e => setCode(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" /><p className="mt-1 text-xs text-slate-500">演示验证码：111111</p></div>}{error && <p className="mt-4 text-sm text-red-600">{error}</p>}{!sent ? <button onClick={() => role ? (setError(''), setSent(true)) : setError('请先选择登录身份')} className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-3 font-medium text-white">获取验证码</button> : <button onClick={login} className="mt-6 w-full rounded-lg bg-blue-700 px-4 py-3 font-medium text-white">登录并进入{role === 'company' ? '企业端' : '人才端'}</button>}</div></div></main>
}
