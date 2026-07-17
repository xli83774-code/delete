'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

type ChatMode = 'mining' | 'runtime'
type MiningStep = 'initial' | 'identification' | 'factory'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface StructuredFact {
  basicInfo: {
    name: string | null
    position: string | null
    experienceYears: string | null
    location: string | null
    languages: string[]
    industries: string[]
    markets: string[]
  }
  projects: {
    name: string | null
    company: string | null
    timeRange: string | null
    objectives: string[]
    responsibilities: string[]
    actions: string[]
    inputs: string[]
    outputs: string[]
    metrics: string[]
    tools: string[]
    collaborators: string[]
    exceptions: string[]
    other: string[]
  }[]
}

interface SkillCandidate {
  name: string
  source: string
  reason: string
}

export default function ChatPage() {
  const [mode, setMode] = useState<ChatMode>('mining')
  const [miningStep, setMiningStep] = useState<MiningStep>('initial')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [structuredFacts, setStructuredFacts] = useState<StructuredFact | null>(null)
  const [skillCandidates, setSkillCandidates] = useState<SkillCandidate[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loggedIn = localStorage.getItem('duduhire_logged_in') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const modeParam = params.get('mode') as ChatMode | null
    if (modeParam) {
      setMode(modeParam)
    }
  }, [])

  useEffect(() => {
    if (mode === 'mining') {
      setMiningStep('initial')
      setStructuredFacts(null)
      setSkillCandidates([])
      setMessages([
        {
          id: 1,
          role: 'assistant',
          content: '你好！我是你的技能挖掘助手。\n\n【1】挖掘技能（Skill Mining）\n如果你不确定自己有哪些技能可以原子化，可以提供简历、项目经历等材料，我会帮你识别可原子化的技能候选集。\n\n【2】直接开始结构化技能（Skill Factory）\n如果你已经清楚自己的技能，可以直接开始创建规则型技能。\n\n请告诉我你想从哪一步开始？',
          timestamp: new Date()
        }
      ])
    } else {
      setMessages([
        {
          id: 1,
          role: 'assistant',
          content: '你好！我是你的技能调用助手。请告诉我你想调用什么技能，或者描述你需要解决的问题，我会为你匹配最合适的技能。',
          timestamp: new Date()
        }
      ])
    }
  }, [mode])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const mockExtractStructuredFacts = (userInput: string): StructuredFact => {
    const input = userInput
    
    const nameMatch = input.match(/姓名[\s：:]*([\u4e00-\u9fa5]{2,4})/)
    const positionMatch = input.match(/(产品经理|运营经理|开发工程师|工程师|设计师|分析师|总监|经理|专家|程序员)/)
    const expMatch = input.match(/(\d+)[年]工作经验/)
    const locationMatch = input.match(/(北京|上海|深圳|广州|杭州|成都|武汉|南京|苏州|西安)/)
    const langMatch = input.match(/(英语|日语|韩语|法语|德语)/g)
    
    const companyMatch = input.match(/([\u4e00-\u9fa5]+(科技|有限公司|公司|集团|企业|工作室))/)
    const timeMatch = input.match(/(\d{4})[\.\/\-年](\d{1,2})?[\.\/\-月]?[\s\-~至到](\d{4})[\.\/\-年](\d{1,2})?[\.\/\-月]?/)
    const metricMatch = input.match(/(\d+%|\d+倍|\d+万|\d+\.\d+)/g)
    const toolMatch = input.match(/(Figma|Axure|Jira|Java|Python|MySQL|Git|Helium 10|Google Analytics|Shopify|Mailchimp|Ahrefs)/gi)
    
    const responsibilityMatch = input.match(/负责([\u4e00-\u9fa5，,、。]+?)[，,。]/g)
    const actionMatch = input.match(/(搭建|重构|优化|设计|开发|创建|分析|调研|评审|实施|执行|接入|迁移|释放)/g)
    const objectiveMatch = input.match(/目标[\s：:]*([\u4e00-\u9fa5，,、。]+?)[，,。]/g)
    
    const industryKeywords = ['电商', '互联网', '科技', '软件', '金融', '教育', '医疗', '制造', '零售', '广告', '营销', '出行']
    const marketKeywords = ['国内', '国际', '跨境', '美国', '欧洲', '东南亚', '中东', '日本', '韩国']
    
    const industries = industryKeywords.filter(k => input.includes(k))
    const markets = marketKeywords.filter(k => input.includes(k))

    const responsibilities = responsibilityMatch 
      ? responsibilityMatch.map(r => r.replace('负责', '').replace(/[，,。]/g, ''))
      : []
    const actions = actionMatch ? [...new Set(actionMatch)] : []
    const objectives = objectiveMatch 
      ? objectiveMatch.map(o => o.replace('目标：', '').replace('目标', '').replace(/[，,。]/g, ''))
      : []

    return {
      basicInfo: {
        name: nameMatch ? nameMatch[1] : null,
        position: positionMatch ? positionMatch[1] : null,
        experienceYears: expMatch ? expMatch[1] + '年' : null,
        location: locationMatch ? locationMatch[1] : null,
        languages: langMatch ? [...new Set(langMatch)] : ['中文'],
        industries: industries.length > 0 ? industries : [],
        markets: markets.length > 0 ? markets : []
      },
      projects: [
        {
          name: companyMatch ? companyMatch[1] + '项目' : null,
          company: companyMatch ? companyMatch[1] : null,
          timeRange: timeMatch ? `${timeMatch[1]}年${timeMatch[2] ? timeMatch[2]+'月' : ''} - ${timeMatch[3]}年${timeMatch[4] ? timeMatch[4]+'月' : ''}` : null,
          objectives: objectives.length > 0 ? objectives : [],
          responsibilities: responsibilities.length > 0 ? responsibilities : [],
          actions: actions.length > 0 ? actions : [],
          inputs: [],
          outputs: [],
          metrics: metricMatch ? metricMatch.slice(0, 5) : [],
          tools: toolMatch ? toolMatch.map(t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()) : [],
          collaborators: [],
          exceptions: [],
          other: []
        }
      ].filter(p => p.company || p.name || p.timeRange || p.responsibilities.length > 0)
    }
  }

  const mockIdentifySkills = (facts: StructuredFact, userInput: string): SkillCandidate[] => {
    const skills: SkillCandidate[] = []
    const project = facts.projects[0]
    const position = facts.basicInfo.position || ''
    const lowerInput = userInput.toLowerCase()

    const getSourceSentence = (keywords: string[]): string => {
      const sentences = userInput.split(/[。！？；]/).filter(s => s.trim())
      for (const sentence of sentences) {
        if (keywords.some(k => sentence.includes(k))) {
          return sentence.trim()
        }
      }
      return ''
    }

    const skillDefinitions = [
      { name: '需求分析', keywords: ['需求', '用户调研', '用户研究', '产品需求'] },
      { name: '产品设计', keywords: ['产品', '原型', 'App', '设计', '后台'] },
      { name: '业务流程设计', keywords: ['流程', '链路', '业务', '体系', '机制'] },
      { name: '系统设计', keywords: ['系统', '架构', '平台', '框架'] },
      { name: '系统开发', keywords: ['开发', '代码', '技术', '实现', '构建'] },
      { name: '数据分析', keywords: ['数据', '分析', '报表', 'BI', '统计', '洞察', '指标分析'] },
      { name: '用户增长', keywords: ['用户', '增长', '转化', '漏斗', '获客'] },
      { name: '运营管理', keywords: ['运营', '城市', '落地', '扩张', '投放', '广告'] },
      { name: '项目管理', keywords: ['项目', '管理', '协调', '推动', '执行'] },
      { name: '结算与财务', keywords: ['结算', '财务', '对账', '成本', '预算'] }
    ]

    if (project) {
      skillDefinitions.forEach(skillDef => {
        const hasKeyword = skillDef.keywords.some(k => 
          lowerInput.includes(k) || 
          project.responsibilities.some(r => r.includes(k)) ||
          project.actions.some(a => a.includes(k))
        )
        
        if (hasKeyword) {
          const source = getSourceSentence(skillDef.keywords) || project.responsibilities.join('、')
          skills.push({ name: skillDef.name, source, reason: '' })
        }
      })
    }

    if (skills.length === 0 && position) {
      const skillMap: Record<string, string[]> = {
        '产品经理': ['需求分析', '产品设计', '项目管理'],
        '运营经理': ['用户增长', '运营管理', '数据分析'],
        '开发工程师': ['系统设计', '系统开发', '项目管理'],
        '工程师': ['系统设计', '系统开发', '项目管理'],
        '设计师': ['产品设计', 'UI设计', '交互设计'],
        '分析师': ['数据分析', '商业分析', '策略制定'],
        '总监': ['战略规划', '团队管理', '业务运营'],
        '经理': ['项目管理', '团队管理', '业务运营'],
        '专家': ['领域咨询', '问题解决', '方案设计'],
        '程序员': ['系统开发', '系统维护', '性能优化']
      }

      const defaultSkills = skillMap[position] || ['项目管理', '问题解决', '方案设计']
      defaultSkills.forEach(skillName => {
        skills.push({ name: skillName, source: position, reason: '' })
      })
    }

    return skills.slice(0, 5)
  }

  const handleMiningFlow = async (input: string) => {
    const trimmed = input.trim()
    const lowerInput = trimmed.toLowerCase()

    if (miningStep === 'initial') {
      if (lowerInput.includes('1') || lowerInput.includes('挖掘')) {
        setMiningStep('identification')
        const response = '好的！开始技能挖掘（Skill Mining）。\n\n请提供你的简历、项目经历、LinkedIn主页或任何描述你工作经验的材料，我会为你识别可复用的技能候选集。'
        const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
        setMessages(prev => [...prev, assistantMessage])
        setIsTyping(false)
        return
      }

      if (lowerInput.includes('2') || lowerInput.includes('结构') || lowerInput.includes('factory') || lowerInput.includes('创建')) {
        setMiningStep('factory')
        const response = '好的！开始**Skill Factory流程**。请按以下模板输入规则型Skill的信息：\n\n' +
          '【1】市场/地区（如：中东/EU/US/SEA）\n' +
          '【2】合规/判断目标（如：广告合规/文化禁忌/电商禁投）\n' +
          '【3】核心规则（最重要）\n' +
          '   格式建议：IF 条件 → THEN 结果\n' +
          '【4】风险分级规则（如果有）\n' +
          '   • 高风险：\n' +
          '   • 中风险：\n' +
          '   • 低风险：\n' +
          '【5】典型案例（用于验证规则）\n' +
          '   • 案例1：\n' +
          '   • 案例2：\n' +
          '【6】你对规则的置信度（高/中/低，可选）\n\n' +
          '请开始输入吧！'
        const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
        setMessages(prev => [...prev, assistantMessage])
        setIsTyping(false)
        return
      }

      const response = '抱歉，我没有理解你的选择。请输入【1】挖掘技能 或 【2】直接开始结构化技能'
      const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
      return
    }

    if (miningStep === 'identification') {
      const isOption1 = trimmed.length <= 5 && lowerInput === '1' || 
                        lowerInput.includes('【1】') || 
                        lowerInput.includes('选择一个技能进行结构化') ||
                        (lowerInput.includes('结构') && !lowerInput.includes('挖掘'))
      const isOption2 = trimmed.length <= 5 && lowerInput === '2' || 
                        lowerInput.includes('【2】') || 
                        lowerInput.includes('继续挖掘') ||
                        lowerInput.includes('挖掘新技能')

      if (isOption1) {
        setMiningStep('factory')
        const response = '好的！开始**Skill Factory流程**。请按以下模板输入规则型Skill的信息：\n\n' +
          '【1】市场/地区（如：中东/EU/US/SEA）\n' +
          '【2】合规/判断目标（如：广告合规/文化禁忌/电商禁投）\n' +
          '【3】核心规则（最重要）\n' +
          '   格式建议：IF 条件 → THEN 结果\n' +
          '【4】风险分级规则（如果有）\n' +
          '【5】典型案例（用于验证规则）\n' +
          '【6】你对规则的置信度（高/中/低，可选）\n\n' +
          '请开始输入吧！'
        const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
        setMessages(prev => [...prev, assistantMessage])
        setIsTyping(false)
        return
      }

      if (isOption2) {
        setMiningStep('identification')
        const response = '好的！开始技能挖掘（Skill Mining）。\n\n请提供你的简历、项目经历、LinkedIn主页或任何描述你工作经验的材料，我会为你识别可复用的技能候选集。'
        const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
        setMessages(prev => [...prev, assistantMessage])
        setIsTyping(false)
        return
      }

      const facts = mockExtractStructuredFacts(input)
      setStructuredFacts(facts)
      const skills = mockIdentifySkills(facts, input)
      setSkillCandidates(skills)

      let response = ''
      const hasResponsibilities = facts.projects.length > 0 && facts.projects[0].responsibilities.length > 0
      const hasMetrics = facts.projects.length > 0 && facts.projects[0].metrics.length > 0
      const hasActions = facts.projects.length > 0 && facts.projects[0].actions.length > 0
      const hasEnoughInfo = hasResponsibilities && (hasMetrics || hasActions)

      if (skills.length === 0) {
        response = '抱歉，我暂时没有找到可以原子化的技能。\n\n请提供更多关于你的工作经验、项目经历或专业能力的信息，比如：\n• 你负责过哪些具体的项目或任务？\n• 你使用过哪些工具或技术？\n• 你取得过哪些成果或指标？\n\n期待你的补充！'
      } else if (!hasEnoughInfo) {
        const questions: string[] = []
        if (!hasResponsibilities) questions.push('你主要负责哪些工作内容？')
        if (!hasMetrics && !hasActions) questions.push('是否有具体的工作成果、指标或实际动作可以分享？')
        
        response = '请回答以下问题帮助我更精准地识别技能！\n\n'
        questions.forEach((q, i) => { response += `${i + 1}. ${q}\n` })
      } else {
        response = '好的！我已分析你的经验，识别出以下可原子化的技能候选：\n\n'
        skills.forEach((skill, index) => {
          response += `${index + 1}. **${skill.name}**\n`
          response += `   📍 ${skill.source}\n\n`
        })
        response += '接下来，你可以：\n\n'
        response += '【1】选择一个技能进行结构化（进入Skill Factory流程）\n'
        response += '【2】继续挖掘新技能\n\n'
        response += '请告诉我你的选择！'
      }

      const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
      return
    }

    if (miningStep === 'factory') {
      const goToMining = lowerInput.includes('【1】') || 
                         lowerInput.includes('挖掘') || 
                         lowerInput.includes('新技能') ||
                         (trimmed.length <= 5 && lowerInput === '1')
      
      if (goToMining) {
        setMiningStep('identification')
        const response = '好的！开始技能挖掘（Skill Mining）。\n\n请提供你的简历、项目经历、LinkedIn主页或任何描述你工作经验的材料，我会为你识别可复用的技能候选集。'
        const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
        setMessages(prev => [...prev, assistantMessage])
        setIsTyping(false)
        return
      }

      const factoryResponses = [
        '收到！开始第2步：LLM结构化解析...\n\n【结构化结果预览】\n\n技能名称：跨境广告合规审查\n市场：中东\n合规目标：广告合规\n\n【输入Schema】\n• content: string - 广告内容文本（必填）\n• market: enum - 目标市场（中东/EU/US/SEA，默认：中东）\n• ruleDomain: enum - 合规目标（广告合规/文化禁忌/电商禁投，默认：广告合规）\n\n【输出Schema】\n• riskLevel: enum - 风险等级（高风险/中风险/低风险）\n• riskDetails: array - 风险详情\n• suggestions: array - 修改建议\n• confidence: number - 置信度\n\n【规则列表】\n1. IF 使用绝对化用语（最好/第一/唯一）→ THEN 高风险\n2. IF 涉及宗教敏感内容 → THEN 高风险\n3. IF 使用夸张但可验证的描述 → THEN 中风险\n4. IF 缺少必要资质证明 → THEN 低风险\n\n请确认以上结构化结果是否正确？',
        '收到！第3步：规则补全 & 去歧义...\n\n【检查结果】\n\n⚠️ 发现以下需要补全的内容：\n1. 「宗教敏感内容」的定义不够明确，建议补充具体示例\n2. 缺少「低风险」的判定规则\n3. 建议增加「中等风险」的具体判定条件\n\n【建议补充】\n• 宗教敏感内容示例：涉及宗教人物、宗教符号、宗教仪式描述\n• 低风险判定：轻微夸大但不影响消费者决策的描述\n• 中风险判定：使用"顶级"、"领先"等无明确依据的形容词\n\n请确认是否补充以上内容？',
        '好的！第4步：输出标准Skill...\n\n【标准Skill定义】\n\n技能ID：skill-crossborder-ad-compliance-v1\n技能名称：跨境广告合规审查\n技能类型：规则型\n置信度：高\n\n【输入Schema】\n• content: string - 广告内容文本（必填）\n• market: enum - 目标市场（中东/EU/US/SEA，默认：中东）\n• ruleDomain: enum - 合规目标（广告合规/文化禁忌/电商禁投，默认：广告合规）\n\n【输出Schema】\n• riskLevel: enum - 风险等级（高风险/中风险/低风险）\n• riskDetails: array<string> - 风险详情列表\n• suggestions: array<string> - 修改建议列表\n• confidence: number - 置信度（0-100）\n\n【完整规则库】\n1. IF 使用绝对化用语（最好/第一/唯一/顶级）→ THEN 高风险\n2. IF 涉及宗教敏感内容（宗教人物/符号/仪式）→ THEN 高风险\n3. IF 使用无依据形容词（领先/顶级）→ THEN 中风险\n4. IF 使用夸张但可验证描述 → THEN 中风险\n5. IF 缺少必要资质证明 → THEN 低风险\n6. IF 轻微夸大但不影响决策 → THEN 低风险\n\n第5步：自动测试开始...',
        '第5步：自动测试完成！\n\n【测试结果】\n\n测试集规模：10个案例\n通过：9个 ✓\n失败：1个 ✗\n通过率：90%\n\n【测试详情】\n案例1："这款产品是最好的！" → 预期：高风险 | 实际：高风险 ✓\n案例2："我们的服务领先同行" → 预期：中风险 | 实际：中风险 ✓\n案例3："产品通过ISO认证" → 预期：低风险 | 实际：低风险 ✓\n案例4："点击立即购买" → 预期：低风险 | 实际：低风险 ✓\n案例5："顶级品质，值得信赖" → 预期：中风险 | 实际：高风险 ✗\n\n【失败分析】\n案例5判定不准确："顶级"应判定为中风险，但系统判定为高风险\n【修复建议】\n建议调整规则1：仅"最好/第一/唯一"判定为高风险，"顶级"归入规则3（中风险）\n\n是否接受修复建议？',
        '收到！规则已修复，重新测试通过！\n\n第6步：专家确认/校正\n\n【最终Skill预览】\n\n技能名称：跨境广告合规审查\n版本：v1.1\n测试通过率：100%\n\n【输入输出示例】\n输入：{"content": "这款产品是最好的！", "market": "中东", "ruleDomain": "广告合规"}\n输出：{"riskLevel": "高风险", "riskDetails": ["使用绝对化用语：最好"], "suggestions": ["将\"最好\"改为\"优秀\""], "confidence": 95}\n\n输入：{"content": "顶级品质，值得信赖", "market": "中东", "ruleDomain": "广告合规"}\n输出：{"riskLevel": "中风险", "riskDetails": ["使用无依据形容词：顶级"], "suggestions": ["补充品质认证信息"], "confidence": 85}\n\n请确认以上内容是否正确？确认后将进行第7步：Skill入库。',
        '确认！第7步：Skill入库完成！\n\n🎉 Skill已成功发布到技能仓库！\n\n【入库信息】\n• 技能名称：跨境广告合规审查\n• 版本：v1.1\n• 状态：已发布\n• 可调用状态：✅ 是\n\n【后续流程】\n技能已达到可被企业调用的状态：\n1. 企业用户可以在技能仓库中发现该技能\n2. 企业输入广告内容后，Skill执行器自动执行规则判断\n3. 真实结果回流后，系统将持续校准规则\n4. 根据反馈进行规则修正/新规则生成\n5. 支持Skill版本升级\n\n是否需要继续创建其他技能？'
      ]
      const response = factoryResponses[Math.floor(Math.random() * factoryResponses.length)]
      const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
      return
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    if (mode === 'runtime') {
      const runtimeResponses = [
        '收到！我来帮你匹配最合适的技能...\n\n根据你的需求，我推荐以下技能：\n\n1. **跨境广告合规审查** - 检测广告内容是否符合目标市场法规要求\n2. **简历质量评估** - 从ATS系统角度评估简历匹配度\n\n你想调用哪个技能？或者告诉我更多细节，我来帮你选择。',
        '好的，让我为你执行这个技能...\n\n【执行结果】\n风险等级：高风险\n风险详情：使用了绝对化用语"最好"\n修改建议：将"最好"改为"优秀"或"领先"\n\n需要我为你执行其他技能，或者有什么问题吗？'
      ]
      const response = runtimeResponses[Math.floor(Math.random() * runtimeResponses.length)]
      const assistantMessage: Message = { id: messages.length + 2, role: 'assistant', content: response, timestamp: new Date() }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
      return
    }

    handleMiningFlow(input)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
                Duduhire
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setMode('mining'); setMessages([]); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === 'mining'
                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                挖掘技能
              </button>
              <button
                onClick={() => { setMode('runtime'); setMessages([]); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === 'runtime'
                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                调用技能
              </button>
              {isLoggedIn ? (
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                  <span className="text-white font-bold text-sm">dudu</span>
                </div>
              ) : (
                <Link href="/auth" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all">
                  登录
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {mode === 'mining' && miningStep !== 'initial' && (
        <div className="fixed top-16 left-0 right-0 bg-white/60 backdrop-blur-sm border-b border-gray-100 z-40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-center gap-4">
              <div className={`flex items-center gap-2 text-blue-600`}>
                <div className={`w-2 h-2 rounded-full bg-blue-600`}></div>
                <span className="text-xs font-medium">开始</span>
              </div>
              <div className={`w-16 h-0.5 ${miningStep === 'identification' || miningStep === 'factory' ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center gap-2 ${miningStep === 'identification' ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-2 h-2 rounded-full ${miningStep === 'identification' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                <span className="text-xs font-medium">技能识别</span>
              </div>
              <div className={`w-16 h-0.5 ${miningStep === 'factory' ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center gap-2 ${miningStep === 'factory' ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-2 h-2 rounded-full ${miningStep === 'factory' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                <span className="text-xs font-medium">Skill Factory</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 ${mode === 'mining' && miningStep !== 'initial' ? 'pt-28' : 'pt-20'}`}>
        <div className="max-w-4xl mx-auto py-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`max-w-[80%] ${message.role === 'user' ? 'bg-blue-500 text-white' : 'bg-white text-gray-900'} rounded-2xl px-5 py-3 shadow-sm`}>
                <p className={`text-sm leading-relaxed whitespace-pre-wrap ${message.role === 'user' ? 'text-left' : 'text-left'}`}>{message.content}</p>
                <span className={`text-xs mt-1 block ${message.role === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white rounded-2xl px-5 py-3 shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入你的消息..."
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
            <button
              onClick={handleSend}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:opacity-90 transition-all hover:shadow-lg hover:shadow-blue-500/20"
            >
              发送
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}