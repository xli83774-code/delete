'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const skills = [
  {
    id: 1,
    name: '跨境广告合规审查',
    domain: '合规风控',
    description: '检测广告内容是否符合目标市场的文化禁忌和法规要求，识别高/中/低风险内容',
    accuracy: '98%',
    usage: '1,234次',
    inputFields: [
      { name: 'content', label: '广告内容', type: 'textarea', placeholder: '请输入广告内容文本' },
      { name: 'market', label: '目标市场', type: 'select', options: ['中东', 'EU', 'US', 'SEA', '其他'] },
      { name: 'ruleDomain', label: '合规目标', type: 'select', options: ['广告合规', '文化禁忌', '电商禁投'] }
    ],
    outputFields: ['风险等级', '风险详情', '修改建议', '置信度']
  },
  {
    id: 2,
    name: '简历质量评估',
    domain: '人力资源',
    description: '从ATS系统角度评估简历的关键词匹配度和结构化程度',
    accuracy: '94%',
    usage: '856次',
    inputFields: [
      { name: 'resume', label: '简历内容', type: 'textarea', placeholder: '请粘贴简历内容' },
      { name: 'jobDescription', label: '职位描述', type: 'textarea', placeholder: '请粘贴职位描述（可选）' }
    ],
    outputFields: ['匹配度评分', '关键词覆盖率', '优化建议']
  },
  {
    id: 3,
    name: '技术面试评分',
    domain: '技术评估',
    description: '根据候选人的技术回答进行结构化评分和建议',
    accuracy: '96%',
    usage: '523次',
    inputFields: [
      { name: 'question', label: '面试问题', type: 'textarea', placeholder: '请输入面试问题' },
      { name: 'answer', label: '候选人回答', type: 'textarea', placeholder: '请输入候选人回答' },
      { name: 'level', label: '期望级别', type: 'select', options: ['初级', '中级', '高级', '架构师'] }
    ],
    outputFields: ['评分', '维度分析', '改进建议']
  }
]

const mockResults = {
  '跨境广告合规审查': {
    riskLevel: '高风险',
    riskDetails: ['使用了绝对化用语"最好"', '违反广告法第9条规定'],
    suggestions: ['将"最好"改为"优秀"或"领先"', '添加具体数据支撑产品优势'],
    confidence: 95
  },
  '简历质量评估': {
    matchScore: 85,
    keywordCoverage: '78%',
    suggestions: ['增加项目量化成果', '补充技术栈关键词', '优化排版结构']
  },
  '技术面试评分': {
    score: 80,
    dimensionAnalysis: {
      '基础知识': '优秀',
      '深度理解': '良好',
      '实践经验': '中等',
      '问题解决': '良好'
    },
    improvement: ['加强系统设计能力', '增加实际项目经验', '提升算法复杂度分析']
  }
}

type Step = 'select' | 'input' | 'executing' | 'result'

export default function SkillRuntime() {
  const [step, setStep] = useState<Step>('select')
  const [selectedSkill, setSelectedSkill] = useState<typeof skills[0] | null>(null)
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [result, setResult] = useState<any>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem('duduhire_logged_in') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  const handleSelectSkill = (skill: typeof skills[0]) => {
    setSelectedSkill(skill)
    setStep('input')
    const initialInputs: Record<string, string> = {}
    skill.inputFields.forEach(field => {
      if (field.type === 'select' && field.options) {
        initialInputs[field.name] = field.options[0]
      } else {
        initialInputs[field.name] = ''
      }
    })
    setInputs(initialInputs)
  }

  const handleInputChange = (name: string, value: string) => {
    setInputs(prev => ({ ...prev, [name]: value }))
  }

  const handleExecute = () => {
    setStep('executing')
    setTimeout(() => {
      setResult(mockResults[selectedSkill!.name as keyof typeof mockResults])
      setStep('result')
    }, 2000)
  }

  const handleReset = () => {
    setStep('select')
    setSelectedSkill(null)
    setInputs({})
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-full blur-[120px]"></div>
      </div>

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

      <section className="pt-32 pb-8 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-4">技能调用执行</h1>
          <p className="text-gray-400">选择一个技能，输入参数，获取专业分析结果</p>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {step === 'select' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white mb-4">选择要调用的技能</h2>
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  onClick={() => handleSelectSkill(skill)}
                  className="bg-gradient-to-br from-white/5 to-white/2 rounded-2xl p-6 border-2 border-white/5 cursor-pointer hover:border-cyan-500/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                      <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/20">
                        {skill.domain}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">准确率 {skill.accuracy}</span>
                      <span className="text-sm text-gray-500">已调用 {skill.usage}</span>
                      <span className="text-cyan-400">→</span>
                    </div>
                  </div>
                  <p className="text-gray-400 mb-4">{skill.description}</p>
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-xs text-gray-500">输入：</span>
                      <span className="text-sm text-gray-300">{skill.inputFields.map(f => f.label).join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500">输出：</span>
                      <span className="text-sm text-gray-300">{skill.outputFields.join(', ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 'input' && selectedSkill && (
            <div className="bg-gradient-to-br from-white/5 to-white/2 rounded-2xl p-8 border border-white/5 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedSkill.name}</h2>
                  <p className="text-gray-400">{selectedSkill.description}</p>
                </div>
                <button
                  onClick={handleReset}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  返回选择
                </button>
              </div>

              <div className="space-y-6">
                {selectedSkill.inputFields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-400 mb-2">{field.label}</label>
                    {field.type === 'textarea' ? (
                      <textarea
                        value={inputs[field.name] || ''}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-500"
                        placeholder={field.placeholder}
                        rows={4}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={inputs[field.name] || ''}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                      >
                        {field.options?.map((option) => (
                          <option key={option} value={option} className="bg-slate-900">{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={inputs[field.name] || ''}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-500"
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-end">
                <button
                  onClick={handleExecute}
                  disabled={!Object.values(inputs).every(v => v.trim())}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                    Object.values(inputs).every(v => v.trim())
                      ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 text-white hover:opacity-90 hover:shadow-lg hover:shadow-cyan-500/20'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
                  }`}
                >
                  执行技能
                </button>
              </div>
            </div>
          )}

          {step === 'executing' && selectedSkill && (
            <div className="bg-gradient-to-br from-white/5 to-white/2 rounded-2xl p-12 border border-white/5 backdrop-blur-xl text-center">
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="w-24 h-24 border-4 border-white/10 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-cyan-400 text-3xl">⚡</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">正在执行技能...</h3>
              <p className="text-gray-400">{selectedSkill.name}</p>
            </div>
          )}

          {step === 'result' && selectedSkill && result && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-white/5 to-white/2 rounded-2xl p-8 border border-white/5 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-bold text-white">执行结果</h2>
                    <p className="text-gray-400">{selectedSkill.name}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/20">
                    执行成功
                  </span>
                </div>

                {selectedSkill.name === '跨境广告合规审查' && (
                  <div className="space-y-6">
                    <div className={`p-5 rounded-xl border ${
                      result.riskLevel === '高风险' ? 'bg-red-500/10 border-red-500/30' :
                      result.riskLevel === '中风险' ? 'bg-yellow-500/10 border-yellow-500/30' :
                      'bg-green-500/10 border-green-500/30'
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-medium text-gray-300">风险等级</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.riskLevel === '高风险' ? 'bg-red-500/30 text-red-300' :
                          result.riskLevel === '中风险' ? 'bg-yellow-500/30 text-yellow-300' :
                          'bg-green-500/30 text-green-300'
                        }`}>
                          {result.riskLevel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-300">置信度</span>
                        <span className="text-green-400 font-medium">{result.confidence}%</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-3">风险详情</h4>
                      <ul className="space-y-2">
                        {result.riskDetails.map((detail: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300">
                            <span className="text-red-400">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-3">修改建议</h4>
                      <ul className="space-y-2">
                        {result.suggestions.map((suggestion: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300">
                            <span className="text-green-400">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedSkill.name === '简历质量评估' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-green-500/10 rounded-xl border border-green-500/20">
                        <p className="text-sm text-gray-500 mb-1">匹配度评分</p>
                        <p className="text-3xl font-bold text-green-400">{result.matchScore}%</p>
                      </div>
                      <div className="p-5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                        <p className="text-sm text-gray-500 mb-1">关键词覆盖率</p>
                        <p className="text-3xl font-bold text-blue-400">{result.keywordCoverage}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-3">优化建议</h4>
                      <ul className="space-y-2">
                        {result.suggestions.map((suggestion: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300">
                            <span className="text-green-400">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {selectedSkill.name === '技术面试评分' && (
                  <div className="space-y-6">
                    <div className="p-5 bg-green-500/10 rounded-xl border border-green-500/20">
                      <p className="text-sm text-gray-500 mb-1">综合评分</p>
                      <p className="text-4xl font-bold text-green-400">{result.score}/100</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-3">维度分析</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(result.dimensionAnalysis).map(([dimension, level]) => {
                          const levelStr = level as string;
                          return (
                            <div key={dimension} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                              <span className="text-gray-300">{dimension}</span>
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                levelStr === '优秀' ? 'bg-green-500/30 text-green-300' :
                                levelStr === '良好' ? 'bg-blue-500/30 text-blue-300' :
                                levelStr === '中等' ? 'bg-yellow-500/30 text-yellow-300' :
                                'bg-red-500/30 text-red-300'
                              }`}>
                                {levelStr}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-3">改进建议</h4>
                      <ul className="space-y-2">
                        {result.improvement.map((suggestion: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300">
                            <span className="text-green-400">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-white/5 text-white rounded-xl font-semibold border border-white/10 hover:bg-white/10 transition-all"
                >
                  调用其他技能
                </button>
                <Link href="/factory">
                  <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/20">
                    创建新技能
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