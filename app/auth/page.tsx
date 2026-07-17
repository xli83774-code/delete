'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('111111')
  const [step, setStep] = useState<'input' | 'verifying'>('input')
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSendCode = async () => {
    if (!email) {
      setError('请输入邮箱地址')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('请输入有效的邮箱地址')
      return
    }

    setError('')
    setStep('verifying')
    setCountdown(60)
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    await new Promise(resolve => setTimeout(resolve, 500))
  }

  const handleVerify = () => {
    if (!code) {
      setError('请输入验证码')
      return
    }
    if (code.length !== 6) {
      setError('验证码必须为6位')
      return
    }

    if (code !== '111111') {
      setError('验证码不正确，请使用 111111')
      return
    }

    setError('')
    setSuccess(true)
    
    localStorage.setItem('duduhire_logged_in', 'true')
    
    setTimeout(() => {
      window.location.href = '/'
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/15">
              <span className="text-white font-bold text-2xl">D</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Duduhire
          </h1>
          <p className="text-gray-500 mt-2">让经验产生复利，让技能永不失业</p>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
          {success ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">登录成功</h3>
              <p className="text-gray-500">正在跳转...</p>
            </div>
          ) : (
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">邮箱地址</label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400"
                    placeholder="请输入邮箱地址"
                    disabled={step === 'verifying'}
                  />
                  <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {step === 'verifying' && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">验证码</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400"
                      placeholder="请输入6位验证码"
                    />
                    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <p className="text-xs text-blue-500 mt-2">演示验证码：111111</p>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              {step === 'input' ? (
                <button
                  type="button"
                  onClick={handleSendCode}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-blue-500/15"
                >
                  获取验证码
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleVerify}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-blue-500/15"
                >
                  验证登录
                </button>
              )}

              {step === 'verifying' && (
                <div className="flex items-center justify-center gap-2">
                  {countdown > 0 ? (
                    <span className="text-gray-400 text-sm">
                      验证码已发送，{countdown}秒后可重新发送
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setCode('')
                        handleSendCode()
                      }}
                      className="text-blue-600 text-sm hover:text-blue-700 transition-colors font-medium"
                    >
                      重新发送验证码
                    </button>
                  )}
                </div>
              )}
            </form>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          © 2026 Duduhire. All rights reserved.
        </p>
      </div>
    </div>
  )
}