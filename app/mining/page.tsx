'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const sampleResume = `张三
高级产品经理 | 5年经验
北京

工作经历：
2020-至今 某知名互联网公司 高级产品经理
负责增长策略制定与用户增长项目，带领团队实现月活用户增长30%

项目经历：
优惠券智能分发系统
- 设计并落地智能优惠券分发策略
- 通过A/B测试优化分发效率，提升转化率20%
- 搭建数据监控体系，实现实时效果追踪

用户增长体系搭建
- 从零到一搭建用户增长体系
- 整合多渠道数据，建立用户画像
- 设计并优化用户生命周期运营策略

技能：
产品设计、数据分析、增长策略、A/B测试、项目管理`

const extractedFacts = {
  basicInfo: {
    name: '张三',
    position: '高级产品经理',
    experience: '5年',
    location: '北京'
  },
  projects: [
    {
      name: '优惠券智能分发系统',
      company: '某知名互联网公司',
      actions: ['设计智能优惠券分发策略', 'A/B测试优化', '搭建数据监控体系'],
      results: ['转化率提升20%', '实时效果追踪']
    },
    {
      name: '用户增长体系搭建',
      company: '某知名互联网公司',
      actions: ['从零到一搭建用户增长体系', '整合多渠道数据', '设计用户生命周期运营策略'],
      results: ['建立用户画像', '优化运营策略']
    }
  ],
  skills: ['产品设计', '数据分析', '增长策略', 'A/B测试', '项目管理']
}

const minedSkills = [
  {
    name: '智能优惠券分发策略设计',
    source: '优惠券智能分发系统项目',
    reason: '具备完整的策略设计能力，从需求分析到落地实施',
    confidence: '高'
  },
  {
    name: 'A/B测试设计与执行',
    source: '优惠券智能分发系统项目',
    reason: '成功设计并执行A/B测试，提升转化率20%',
    confidence: '高'
  },
  {
    name: '用户增长策略制定',
    source: '整体工作经历',
    reason: '主导多个用户增长项目，具备从策略制定到数据复盘的完整能力',
    confidence: '高'
  },
  {
    name: '数据分析与决策',
    source: '整体工作经历',
    reason: '熟练使用数据分析进行决策支持，具备搭建数据监控体系的能力',
    confidence: '高'
  },
  {
    name: '产品设计与需求分析',
    source: '整体工作经历',
    reason: '5年产品经理经验，具备从0到1的产品设计能力',
    confidence: '中'
  }
]

type Step = 'input' | 'extracting' | 'extracted' | 'mining' | 'result'

export default function SkillMining() {
  const [step, setStep] = useState<Step>('input')
  const [userInput, setUserInput] = useState(sampleResume)
  const [selectedSkills, setSelectedSkills] = useState<number[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem('duduhire_logged_in') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  const handleStartExtract = () => {
    setStep('extracting')
    setTimeout(() => setStep('extracted'), 2000)
  }

  const handleStartMining = () => {
    setStep('mining')
    setTimeout(() => setStep('result'), 2000)
  }

  const toggleSkill = (index: number) => {
    setSelectedSkills(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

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
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
              step === 'input' || step === 'extracting' || step === 'extracted' || step === 'mining' || step === 'result'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-gray-100 text-gray-400 border border-gray-200'
            }`}>1</div>
            <div className={`h-1 flex-1 max-w-24 rounded-full transition-all ${step !== 'input' ? 'bg-gradient-to-r from-blue-500 to-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
              step === 'extracted' || step === 'mining' || step === 'result'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-gray-100 text-gray-400 border border-gray-200'
            }`}>2</div>
            <div className={`h-1 flex-1 max-w-24 rounded-full transition-all ${step === 'mining' || step === 'result' ? 'bg-gradient-to-r from-blue-500 to-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
              step === 'result' ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20' : 'bg-gray-100 text-gray-400 border border-gray-200'
            }`}>3</div>
          </div>
          <div className="flex items-center justify-center gap-8 text-sm text-gray-400">
            <span className={step !== 'input' ? 'text-gray-600 font-medium' : ''}>输入材料</span>
            <span className={step === 'extracted' || step === 'mining' || step === 'result' ? 'text-gray-600 font-medium' : ''}>信息抽取</span>
            <span className={step === 'result' ? 'text-gray-600 font-medium' : ''}>技能挖掘</span>
          </div>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {step === 'input' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">输入你的简历或项目经历</h2>
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="w-full h-64 px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-400 resize-none"
                placeholder="请粘贴你的简历内容、LinkedIn主页描述或项目经历..."
              />
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleStartExtract}
                  disabled={!userInput.trim()}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                    userInput.trim()
                      ? 'bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  开始抽取信息
                </button>
              </div>
            </div>
          )}

          {step === 'extracting' && (
            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-blue-500 text-3xl">📊</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">正在分析你的材料...</h3>
              <p className="text-gray-500">识别项目、职责、动作、结果等关键信息</p>
            </div>
          )}

          {step === 'extracted' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">已抽取的结构化信息</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-blue-600 mb-4">基础信息</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500">姓名</span>
                      <span className="font-medium text-gray-900">{extractedFacts.basicInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">职位</span>
                      <span className="font-medium text-gray-900">{extractedFacts.basicInfo.position}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">工作年限</span>
                      <span className="font-medium text-gray-900">{extractedFacts.basicInfo.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">所在城市</span>
                      <span className="font-medium text-gray-900">{extractedFacts.basicInfo.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-purple-600 mb-4">技能标签</h4>
                  <div className="flex flex-wrap gap-2">
                    {extractedFacts.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 bg-white text-gray-700 rounded-full text-sm border border-purple-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-500 mb-4">项目经历</h4>
                {extractedFacts.projects.map((project) => (
                  <div key={project.name} className="bg-gray-50 rounded-xl p-6 mb-4">
                    <h5 className="font-bold text-gray-900 mb-3">{project.name}</h5>
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-gray-400">关键动作</span>
                        <ul className="mt-1 space-y-1">
                          {project.actions.map((action) => (
                            <li key={action} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="text-blue-500">•</span>
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs text-gray-400">交付结果</span>
                        <ul className="mt-1 space-y-1">
                          {project.results.map((result) => (
                            <li key={result} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="text-green-500">•</span>
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleStartMining}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white rounded-xl font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15"
                >
                  开始挖掘技能
                </button>
              </div>
            </div>
          )}

          {step === 'mining' && (
            <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-indigo-500 text-3xl">💎</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">正在挖掘原子技能...</h3>
              <p className="text-gray-500">从结构化事实中提炼可复用的技能候选</p>
            </div>
          )}

          {step === 'result' && (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">挖掘结果 - 可原子化技能</h2>
              
              <div className="space-y-4 mb-8">
                {minedSkills.map((skill, index) => (
                  <div
                    key={skill.name}
                    onClick={() => toggleSkill(index)}
                    className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedSkills.includes(index)
                        ? 'bg-blue-50 border-blue-200'
                        : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h4 className="font-bold text-gray-900">{skill.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          skill.confidence === '高' ? 'bg-green-100 text-green-700' :
                          skill.confidence === '中' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {skill.confidence}置信度
                        </span>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedSkills.includes(index)
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedSkills.includes(index) && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">来源：</span>
                        <span className="text-sm text-gray-600">{skill.source}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-xs text-gray-400">理由：</span>
                        <span className="text-sm text-gray-600">{skill.reason}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep('input')}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                >
                  重新输入
                </button>
                <div className="flex items-center gap-4">
                  <span className="text-gray-500">已选择 {selectedSkills.length} 个技能</span>
                  <button
                    onClick={() => {}}
                    disabled={selectedSkills.length === 0}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                      selectedSkills.length > 0
                        ? 'bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 text-white hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/15'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    生成技能卡片
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}