'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type Step = 'input' | 'structuring' | 'structured' | 'testing' | 'confirmed'

export default function SkillFactory() {
  const [step, setStep] = useState<Step>('input')
  const [skillName, setSkillName] = useState('')
  const [market, setMarket] = useState('')
  const [ruleDomain, setRuleDomain] = useState('')
  const [coreRules, setCoreRules] = useState('')
  const [riskLevels, setRiskLevels] = useState('')
  const [cases, setCases] = useState('')
  const [confidence, setConfidence] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem('duduhire_logged_in') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  const structuredSkill = {
    name: skillName || '跨境广告合规审查',
    domain: ruleDomain || '广告合规',
    market: market || '中东',
    inputSchema: [
      { name: 'content', type: 'string', required: true, description: '广告内容文本' },
      { name: 'market', type: 'enum', required: true, description: '目标市场', options: ['中东', 'EU', 'US', 'SEA'] },
      { name: 'ruleDomain', type: 'enum', required: true, description: '合规目标', options: ['广告合规', '文化禁忌', '电商禁投'] }
    ],
    outputSchema: [
      { name: 'riskLevel', type: 'enum', description: '风险等级', options: ['高风险', '中风险', '低风险'] },
      { name: 'riskDetails', type: 'array', description: '风险详情' },
      { name: 'suggestions', type: 'array', description: '修改建议' },
      { name: 'confidence', type: 'number', description: '置信度' }
    ],
    rules: [
      { condition: '使用绝对化用语（如"最好"、"第一"、"唯一"）', result: '高风险' },
      { condition: '涉及宗教敏感内容', result: '高风险' },
      { condition: '使用夸张但可验证的描述', result: '中风险' },
      { condition: '缺少必要的资质证明', result: '低风险' }
    ]
  }

  const testResults = [
    { case: '这款产品是最好的！', expected: '高风险', actual: '高风险', passed: true },
    { case: '我们的服务领先同行', expected: '中风险', actual: '中风险', passed: true },
    { case: '产品通过ISO认证', expected: '低风险', actual: '低风险', passed: true },
    { case: '点击立即购买', expected: '低风险', actual: '低风险', passed: true }
  ]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
                Duduhire
              </span>
            </Link>
            {isLoggedIn ? (
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                <span className="text-white font-bold text-sm">dudu</span>
              </div>
            ) : (
              <Link href="/auth" className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-blue-500/20">
                登录
              </Link>
            )}
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  step === 'input' && num <= 1 ||
                  step === 'structuring' && num <= 2 ||
                  step === 'structured' && num <= 3 ||
                  step === 'testing' && num <= 4 ||
                  step === 'confirmed' && num <= 5
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
                }`}>
                  {num}
                </div>
                {num < 5 && (
                  <div className={`h-1 ml-6 w-8 rounded-full transition-all ${
                    step === 'input' && num <= 0 ||
                    step === 'structuring' && num <= 1 ||
                    step === 'structured' && num <= 2 ||
                    step === 'testing' && num <= 3 ||
                    step === 'confirmed' && num <= 4
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
                      : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
            <span className={step !== 'input' ? 'text-gray-600 font-medium' : ''}>规则输入</span>
            <span className={step === 'structuring' || step === 'structured' || step === 'testing' || step === 'confirmed' ? 'text-gray-600 font-medium' : ''}>结构化</span>
            <span className={step === 'structured' || step === 'testing' || step === 'confirmed' ? 'text-gray-600 font-medium' : ''}>补全校验</span>
            <span className={step === 'testing' || step === 'confirmed' ? 'text-gray-600 font-medium' : ''}>自动测试</span>
            <span className={step === 'confirmed' ? 'text-gray-600 font-medium' : ''}>发布</span>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {step === 'input' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-8">输入技能规则</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">技能名称</label>
                  <input
                    type="text"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    placeholder="例如：跨境广告合规审查"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">目标市场</label>
                    <select
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option value="">请选择</option>
                      <option value="中东">中东</option>
                      <option value="EU">EU</option>
                      <option value="US">US</option>
                      <option value="SEA">SEA</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">合规目标</label>
                    <select
                      value={ruleDomain}
                      onChange={(e) => setRuleDomain(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option value="">请选择</option>
                      <option value="广告合规">广告合规</option>
                      <option value="文化禁忌">文化禁忌</option>
                      <option value="电商禁投">电商禁投</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">核心规则（最重要）</label>
                  <textarea
                    value={coreRules}
                    onChange={(e) => setCoreRules(e.target.value)}
                    className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-none"
                    placeholder="请写清楚什么情况下会违规/风险&#10;格式建议：IF 条件 → THEN 结果"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">风险分级规则（如果有）</label>
                  <textarea
                    value={riskLevels}
                    onChange={(e) => setRiskLevels(e.target.value)}
                    className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-none"
                    placeholder="高风险：&#10;中风险：&#10;低风险："
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">典型案例（用于验证规则）</label>
                  <textarea
                    value={cases}
                    onChange={(e) => setCases(e.target.value)}
                    className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-none"
                    placeholder="案例1：&#10;案例2："
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">你对规则的置信度</label>
                  <div className="flex gap-4">
                    {['高', '中', '低'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setConfidence(level)}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${
                          confidence === level
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <button
                  onClick={() => setStep('structuring')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15"
                >
                  开始结构化
                </button>
              </div>
            </div>
          )}

          {step === 'structuring' && (
            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-indigo-500 text-3xl">🧠</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">正在结构化技能...</h3>
              <p className="text-gray-500">将文字规则转换为统一的JSON结构</p>
            </div>
          )}

          {step === 'structured' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-8">结构化结果预览</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-blue-600 mb-4">输入 Schema</h4>
                  <div className="space-y-3">
                    {structuredSkill.inputSchema.map((field) => (
                      <div key={field.name} className="bg-white rounded-lg p-4 border border-blue-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{field.description}</span>
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded-full">{field.type}</span>
                        </div>
                        {field.options && (
                          <div className="flex flex-wrap gap-1">
                            {field.options.map((opt) => (
                              <span key={opt} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{opt}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-purple-600 mb-4">输出 Schema</h4>
                  <div className="space-y-3">
                    {structuredSkill.outputSchema.map((field) => (
                      <div key={field.name} className="bg-white rounded-lg p-4 border border-purple-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{field.description}</span>
                          <span className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full">{field.type}</span>
                        </div>
                        {field.options && (
                          <div className="flex flex-wrap gap-1">
                            {field.options.map((opt) => (
                              <span key={opt} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{opt}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-500 mb-4">规则列表</h4>
                <div className="space-y-3">
                  {structuredSkill.rules.map((rule, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <span className="text-blue-500 font-bold">IF</span>
                        <span className="text-gray-600 flex-1">{rule.condition}</span>
                        <span className="text-green-600 font-bold">THEN</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rule.result === '高风险' ? 'bg-red-100 text-red-700' :
                          rule.result === '中风险' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>{rule.result}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep('input')}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  返回修改
                </button>
                <button
                  onClick={() => setStep('testing')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15"
                >
                  开始自动测试
                </button>
              </div>
            </div>
          )}

          {step === 'testing' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-8">自动测试结果</h2>
              
              <div className="space-y-4 mb-8">
                {testResults.map((test, index) => (
                  <div key={index} className={`p-4 rounded-xl border-2 ${
                    test.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">测试案例 {index + 1}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        test.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {test.passed ? '✅ 通过' : '❌ 失败'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">"{test.case}"</div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">预期：</span>
                        <span className={`px-2 py-0.5 rounded ${
                          test.expected === '高风险' ? 'bg-red-100 text-red-600' :
                          test.expected === '中风险' ? 'bg-yellow-100 text-yellow-600' :
                          'bg-green-100 text-green-600'
                        }`}>{test.expected}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">实际：</span>
                        <span className={`px-2 py-0.5 rounded ${
                          test.actual === '高风险' ? 'bg-red-100 text-red-600' :
                          test.actual === '中风险' ? 'bg-yellow-100 text-yellow-600' :
                          'bg-green-100 text-green-600'
                        }`}>{test.actual}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">4</p>
                  <p className="text-sm text-gray-500">通过</p>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-400">0</p>
                  <p className="text-sm text-gray-500">失败</p>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">100%</p>
                  <p className="text-sm text-gray-500">通过率</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep('structured')}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  返回修改规则
                </button>
                <button
                  onClick={() => setStep('confirmed')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15"
                >
                  确认发布
                </button>
              </div>
            </div>
          )}

          {step === 'confirmed' && (
            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 mx-auto mb-8 bg-green-50 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">技能发布成功！</h3>
              <p className="text-gray-500 mb-8">技能 "{structuredSkill.name}" 已成功入库，可以被企业调用</p>
              
              <div className="flex items-center justify-center gap-4">
                <Link href="/">
                  <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                    返回首页
                  </button>
                </Link>
                <Link href="/runtime">
                  <button className="px-8 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15">
                    调用技能
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}