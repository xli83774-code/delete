'use client'

import { useState } from 'react'
import Link from 'next/link'

const allSkills = [
  {
    name: '跨境广告合规审查',
    industry: '跨境电商',
    usage: '1,234',
    heat: 5,
    description: '检测广告内容是否符合目标市场法规要求，识别合规风险'
  },
  {
    name: '简历质量评估',
    industry: '人力资源',
    usage: '856',
    heat: 4,
    description: '从ATS系统角度评估简历匹配度，优化简历内容'
  },
  {
    name: '技术面试评分',
    industry: '技术招聘',
    usage: '523',
    heat: 4,
    description: '标准化评估技术候选人能力，生成面试评分报告'
  },
  {
    name: '合同风险审查',
    industry: '法律服务',
    usage: '342',
    heat: 3,
    description: '识别合同条款中的潜在风险，提供风险预警和建议'
  },
  {
    name: '财务报表分析',
    industry: '金融',
    usage: '289',
    heat: 3,
    description: '分析财务报表数据，识别财务健康状况和潜在问题'
  },
  {
    name: '用户研究报告',
    industry: '互联网',
    usage: '156',
    heat: 2,
    description: '收集和分析用户反馈，生成用户研究报告'
  },
  {
    name: '产品需求分析',
    industry: '产品',
    usage: '721',
    heat: 4,
    description: '分析产品需求，梳理需求优先级和实现路径'
  },
  {
    name: '市场竞争分析',
    industry: '市场',
    usage: '456',
    heat: 3,
    description: '分析竞争对手动态，提供市场竞争策略建议'
  },
  {
    name: 'SEO优化建议',
    industry: '营销',
    usage: '634',
    heat: 4,
    description: '分析网站SEO状况，提供优化建议和关键词策略'
  },
  {
    name: '数据可视化设计',
    industry: '数据',
    usage: '234',
    heat: 2,
    description: '设计数据可视化方案，提升数据传达效果'
  },
  {
    name: '供应链风险评估',
    industry: '供应链',
    usage: '189',
    heat: 3,
    description: '评估供应链风险，提供风险应对策略'
  },
  {
    name: '品牌定位策略',
    industry: '品牌',
    usage: '321',
    heat: 3,
    description: '分析品牌现状，制定品牌定位和传播策略'
  }
]

const industries = ['全部', '跨境电商', '人力资源', '技术招聘', '法律服务', '金融', '互联网', '产品', '市场', '营销', '数据', '供应链', '品牌']

export default function SkillsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('全部')
  const [activeSkill, setActiveSkill] = useState<string | null>(null)

  const filteredSkills = allSkills.filter(skill => {
    const matchSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        skill.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchIndustry = selectedIndustry === '全部' || skill.industry === selectedIndustry
    return matchSearch && matchIndustry
  })

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-b border-gray-100 z-50">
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
            <Link href="/chat?mode=mining" className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-blue-500/20">
              开始挖掘技能
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">技能仓库</h1>
              <p className="text-gray-500">共 {filteredSkills.length} 个技能可供调用</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 shadow-sm mb-8">
            <div className="relative mb-4">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="搜索技能名称或描述..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedIndustry === industry
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className={`group bg-white rounded-2xl p-6 border cursor-pointer transition-all duration-300 ${
                    activeSkill === skill.name
                      ? 'border-blue-300 shadow-lg shadow-blue-500/10'
                      : 'border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5'
                  }`}
                  onMouseEnter={() => setActiveSkill(skill.name)}
                  onMouseLeave={() => setActiveSkill(null)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                      {skill.industry}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className={`text-xs transition-all duration-300 ${
                            i <= skill.heat
                              ? 'opacity-100 scale-100 text-orange-500'
                              : 'opacity-15 scale-75 text-gray-300'
                          }`}
                        >
                          🔥
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {skill.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-400">已调用 <span className="font-semibold text-gray-600">{skill.usage}</span> 次</span>
                    </div>
                    <Link
                      href="/chat?mode=runtime"
                      className="flex items-center gap-1 text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                    >
                      <span>立即调用</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">未找到匹配的技能</h3>
                <p className="text-gray-500">请尝试其他关键词或筛选条件</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}