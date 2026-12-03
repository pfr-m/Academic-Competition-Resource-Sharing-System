export const PUBLIC_HOME_COPY = {
  productName: '学科竞赛综合服务系统',
  productNameEn: 'Competition Service Hub',
  eyebrow: '面向高校师生的一站式竞赛服务平台',
  title: '连接竞赛资源、经验交流与团队协作',
  description: '面向高校师生的一站式学科竞赛综合服务系统，整合资源共享、经验博客、沙龙预约与隐私组队，为赛前准备、参赛协作和经验沉淀提供完整支持。',
} as const

export const PUBLIC_FEATURES = [
  {
    key: 'resources',
    title: '竞赛资源库',
    description: '集中沉淀赛题、模板、备赛资料和优秀作品，支持分类检索与审核。',
  },
  {
    key: 'blog',
    title: '经验博客',
    description: '分享参赛复盘、技术路线与避坑经验，让高质量内容持续流动。',
  },
  {
    key: 'salon',
    title: '竞赛沙龙',
    description: '查看公开活动并预约交流，连接学长学姐、指导老师和参赛同学。',
  },
  {
    key: 'teams',
    title: '隐私组队',
    description: '按技能与需求匹配候选队友，双方确认后才开放必要联系方式。',
  },
] as const

export const TEAM_FLOW = [
  { step: '01', title: '完善竞赛画像', description: '补充能力方向、参赛目标和组队需求。' },
  { step: '02', title: '发现合适队友', description: '发布需求或浏览经过隐私处理的候选信息。' },
  { step: '03', title: '双向确认联系', description: '双方确认后开放必要信息并进入团队协作。' },
] as const

export const PRIVACY_ITEMS = [
  '个人信息按使用场景分级展示',
  '联系方式不在公共页面直接公开',
  '组队申请需要双方确认',
  '关键内容和操作受角色权限约束',
] as const

export function resolvePublicEntryAction(isLoggedIn: boolean) {
  return isLoggedIn ? 'workspace' : 'auth'
}
