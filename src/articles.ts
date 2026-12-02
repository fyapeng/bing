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
  wordCount: number;
  readingMinutes: number;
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

function countWords(md: string): number {
  const clean = md.replace(/[#>*`$\[\]()!|_-]/g, ' ').replace(/\s+/g, '');
  return clean.length;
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
    "summary": "如此健康三十年：健康经济学的发展"
  },
  {
    "slug": "2026-07-30-nber-si-health-economics",
    "title": "2026 NBER Summer Institute 健康经济学专题综述",
    "date": "2026-07-30",
    "summary": "2026 NBER Summer Institute 健康经济学专题综述"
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
    "summary": "医疗健康领域的 AI 应用"
  },
  {
    "slug": "2026-05-12-physicians-as-persuaders",
    "title": "当医生成为“说服者”：医保、激励与过度治疗",
    "date": "2026-05-12",
    "summary": "当医生成为“说服者”：医保、激励与过度治疗"
  },
  {
    "slug": "2026-04-06-moral-vs-behavioral-hazard",
    "title": "道德风险，还是行为风险？",
    "date": "2026-04-06",
    "summary": "道德风险，还是行为风险？"
  },
  {
    "slug": "2026-04-04-ed-physicians-vs-np",
    "title": "急诊科医生和执业护士的生产率差异",
    "date": "2026-04-04",
    "summary": "急诊科医生和执业护士的生产率差异"
  },
  {
    "slug": "2026-03-22-understanding-physician-decisions",
    "title": "理解医生的临床决策差异",
    "date": "2026-03-22",
    "summary": "理解医生的临床决策差异"
  },
  {
    "slug": "2026-01-27-how-doctors-think",
    "title": "《医生是如何思考的》（How Doctors Think）导读",
    "date": "2026-01-27",
    "summary": "《医生是如何思考的》（How Doctors Think）导读"
  },
  {
    "slug": "2026-01-11-assa-2026-healthecon",
    "title": "2026 ASSA 健康经济学论文简介",
    "date": "2026-01-11",
    "summary": "2026 ASSA 健康经济学论文简介"
  },
  {
    "slug": "2025-11-05-china-urban-healthcare-evolution",
    "title": "中国城市医疗卫生体制的演变逻辑",
    "date": "2025-11-05",
    "summary": "中国城市医疗卫生体制的演变逻辑"
  },
  {
    "slug": "2025-11-03-drug-pricing-explained",
    "title": "当我们谈论药价时，我们究竟在谈论什么？",
    "date": "2025-11-03",
    "summary": "当我们谈论药价时，我们究竟在谈论什么？"
  },
  {
    "slug": "2025-10-11-arrow-1963-uncertainty-welfare",
    "title": "Arrow (1963)：医疗服务的不确定性和福利经济学",
    "date": "2025-10-11",
    "summary": "Arrow (1963)：医疗服务的不确定性和福利经济学"
  },
  {
    "slug": "2025-07-11-top5-healthecon-2020-2024",
    "title": "五大刊 2020–2024 年医药健康经济学论文盘点",
    "date": "2025-07-11",
    "summary": "五大刊 2020–2024 年医药健康经济学论文盘点"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "summary": "Grossman 健康需求人力资本模型及其后续演进"
  },
  {
    "slug": "2025-01-18-jep-classroom-healthecon",
    "title": "JEP 课堂：健康经济学经典文献推荐",
    "date": "2025-01-18",
    "summary": "JEP 课堂：健康经济学经典文献推荐"
  },
  {
    "slug": "2024-10-01-medical-bill-audits",
    "title": "医疗账单审计能否减少医疗支出浪费？",
    "date": "2024-10-01",
    "summary": "医疗账单审计能否减少医疗支出浪费？"
  },
  {
    "slug": "2024-08-09-physician-decision-survey",
    "title": "医生决策行为研究综述",
    "date": "2024-08-09",
    "summary": "医生决策行为研究综述"
  },
  {
    "slug": "2024-04-14-health-insurance-moral-hazard",
    "title": "医疗保险与道德风险：两篇核心文献",
    "date": "2024-04-14",
    "summary": "医疗保险与道德风险：两篇核心文献"
  },
  {
    "slug": "2024-02-07-bunching-reimbursement-cap",
    "title": "报销限额下的群聚行为（Bunching）",
    "date": "2024-02-07",
    "summary": "报销限额下的群聚行为（Bunching）"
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
  const wordCount = countWords(body);
  const readingMinutes = Math.max(2, Math.round(wordCount / 420));
  return { ...item, body, toc: extractToc(body), wordCount, readingMinutes };
});
