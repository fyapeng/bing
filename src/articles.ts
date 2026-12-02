export interface TocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  toc: TocItem[];
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

export function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
}

function extractToc(md: string): TocItem[] {
  const items: TocItem[] = [];
  for (const line of md.split(/\r?\n/)) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].replace(/[*_`]/g, '').trim();
    items.push({ id: slugifyHeading(text), level, text });
  }
  return items;
}

const META: Array<{ slug: string; title: string; date: string; summary: string }> = [
  {
    "slug": "2026-12-01-assa-2027-healthecon-56-papers",
    "title": "ASSA 2027 健康经济学核心论文导览（56 篇）",
    "date": "2026-12-01",
    "summary": "梳理 ASSA 2027 会议日程中七大主题、56 篇核心健康经济学论文，涵盖医疗 AI、老龄照护、医保支付与医生行为。"
  },
  {
    "slug": "2026-11-29-health-economics-thirty-years",
    "title": "如此健康三十年：健康经济学的发展",
    "date": "2026-11-29",
    "summary": "以三十余年学科史为纵轴，串联 Arrow、Grossman、可信度革命、市场设计、中国医改以及医疗 AI 与 GLP-1 等前沿议题。"
  },
  {
    "slug": "2026-07-30-nber-si-health-economics",
    "title": "2026 NBER Summer Institute 健康经济学专题综述",
    "date": "2026-07-30",
    "summary": "系统梳理 2026 年 NBER Summer Institute 健康经济学专场 18 篇最新论文，聚焦医生认知负荷、医保纵向整合与诊疗规范。"
  },
  {
    "slug": "2026-06-16-chan-optimal-medical-liability-for-ai",
    "title": "AI 的最优医疗责任（Chan, 2026）",
    "date": "2026-06-16",
    "summary": "分析医疗 AI 进入临床决策后，侵权责任如何在医生、医院与算法开发者之间配置以平衡激励与患者安全。"
  },
  {
    "slug": "2026-05-13-ai-in-healthcare-nber",
    "title": "医疗健康领域的 AI 应用",
    "date": "2026-05-13",
    "summary": "综述近期 NBER 关于人工智能在临床分诊、影像识别、病历生成与医疗资源配置中的应用与制度挑战。"
  },
  {
    "slug": "2026-05-12-physicians-as-persuaders",
    "title": "当医生成为“说服者”：医保、激励与过度治疗",
    "date": "2026-05-12",
    "summary": "通过贝叶斯说服模型与中国医院理赔数据，揭示医保报销比例提高如何同时降低患者价格敏感度与对医生建议的怀疑。"
  },
  {
    "slug": "2026-04-06-moral-vs-behavioral-hazard",
    "title": "道德风险，还是行为风险？",
    "date": "2026-04-06",
    "summary": "区分传统医保道德风险与患者认知偏差导致的行为风险，讨论共付比例设计的福利后果。"
  },
  {
    "slug": "2026-04-04-ed-physicians-vs-np",
    "title": "急诊科医生和执业护士的生产率差异",
    "date": "2026-04-04",
    "summary": "利用急诊科随机排班数据，比较执业医生与高级执业护师（NP）在检查强度、住院率与患者结局上的生产率差异。"
  },
  {
    "slug": "2026-03-22-understanding-physician-decisions",
    "title": "理解医生的临床决策差异",
    "date": "2026-03-22",
    "summary": "拆解医生面对相同症状却开出迥异处方的内在原因：技能差异、风险偏好、防御性医疗与诊疗惯性。"
  },
  {
    "slug": "2026-01-27-how-doctors-think",
    "title": "《医生是如何思考的》（How Doctors Think）导读",
    "date": "2026-01-27",
    "summary": "为什么高明与平庸的医生差距在于临床认知习惯？读懂误诊心理与医患沟通，理解医学的不确定性。"
  },
  {
    "slug": "2026-01-11-assa-2026-healthecon",
    "title": "2026 ASSA 健康经济学论文简介",
    "date": "2026-01-11",
    "summary": "导览 2026 年美国经济学年会（ASSA）健康经济学分论坛重点论文，追踪医疗供给、医保定价与长期照护前沿。"
  },
  {
    "slug": "2025-11-05-china-urban-healthcare-evolution",
    "title": "中国城市医疗卫生体制的演变逻辑",
    "date": "2025-11-05",
    "summary": "回顾中国城市医疗卫生体制从公费劳保、市场化转型到全民医保、零加成与支付方式改革的演进逻辑。"
  },
  {
    "slug": "2025-11-03-drug-pricing-explained",
    "title": "当我们谈论药价时，我们究竟在谈论什么？",
    "date": "2025-11-03",
    "summary": "拆解药品从研发激励、专利保护、招标采购到医院加成的定价链条，厘清“药价虚高”背后的制度成因。"
  },
  {
    "slug": "2025-10-11-arrow-1963-uncertainty-welfare",
    "title": "Arrow (1963)：医疗服务的不确定性和福利经济学",
    "date": "2025-10-11",
    "summary": "重读 Kenneth Arrow (1963) 奠基论文：疾病不确定性与信息不对称如何使医疗市场注定偏离竞争均衡。"
  },
  {
    "slug": "2025-07-11-top5-healthecon-2020-2024",
    "title": "五大刊 2020–2024 年医药健康经济学论文盘点",
    "date": "2025-07-11",
    "summary": "盘点 2020–2024 年经济学五大刊发表的医药与健康经济学论文，观察研究议题与实证方法的转向。"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "summary": "介绍 Michael Grossman 健康人力资本模型：健康既是消费品也是投资品，并梳理后续半个世纪的理论扩展。"
  },
  {
    "slug": "2025-01-18-jep-classroom-healthecon",
    "title": "JEP 课堂：健康经济学经典文献推荐",
    "date": "2025-01-18",
    "summary": "整理 Journal of Economic Perspectives 面向课堂教学推荐的健康经济学经典文献与政策读本。"
  },
  {
    "slug": "2024-10-01-medical-bill-audits",
    "title": "医疗账单审计能否减少医疗支出浪费？",
    "date": "2024-10-01",
    "summary": "探讨医保理赔账单审计在遏制欺诈与过度医疗中的真实效果及行政摩擦成本。"
  },
  {
    "slug": "2024-08-09-physician-decision-survey",
    "title": "医生决策行为研究综述",
    "date": "2024-08-09",
    "summary": "梳理关于医生临床决策差异与诱导需求识别的经典及前沿实证文献脉络。"
  },
  {
    "slug": "2024-04-14-health-insurance-moral-hazard",
    "title": "医疗保险与道德风险：两篇核心文献",
    "date": "2024-04-14",
    "summary": "精读两篇关于医疗保险设计与事后道德风险识别的核心论文，理解价格弹性与临床必要性的边界。"
  },
  {
    "slug": "2024-02-07-bunching-reimbursement-cap",
    "title": "报销限额下的群聚行为（Bunching）",
    "date": "2024-02-07",
    "summary": "展示如何利用医保报销封顶线或起付线处的集聚效应（Bunching），识别患者与医疗机构的边际反应弹性。"
  },
  {
    "slug": "2026-11-28-what-is-health-economics-intro",
    "title": "如此健康三十年 · 序章：健康经济学研究些什么？",
    "date": "",
    "summary": "从阿罗与格罗斯曼的学科起点出发，解释为什么看病不能像买菜，以及健康经济学在真实诊室与制度中研究什么。"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  const body = stripFrontmatter(rawModules[key] || '');
  return { ...item, body, toc: extractToc(body) };
});
