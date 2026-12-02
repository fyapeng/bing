export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

const META: Array<{ slug: string; title: string; date: string; excerpt: string }> = [
  {
    "slug": "2026-12-01-assa-2027-healthecon-56-papers",
    "title": "ASSA 2027 健康经济学核心论文导览（56 篇）",
    "date": "2026-12-01",
    "excerpt": "整理自 ASSA 2027 Preliminary Program（2026 年 12 月 1 日官网快照），聚焦医疗服务、医保支付、医药、供给方行为与医疗 AI 等核心健康经济学论文，共收录 56 篇（已剔除 3 篇法务经济学医疗估值论文，并依官网页面补齐各分论坛首篇漏列的第一…"
  },
  {
    "slug": "2026-11-29-health-economics-thirty-years",
    "title": "如此健康三十年：健康经济学的发展",
    "date": "2026-11-29",
    "excerpt": "因为我们不知道死亡何时到达， 所以会把生命当作一座永不干枯的井。 然而，所有事物都只出现一定的次数， 并且很少，真的。 在社会科学的分析传统中，一般经济学长期以竞争市场作为理论基准。当商品品质可识别、价格信号充分反映边际成本、交易双方具备相近的信息集并能够通过反复试错调整决策时，…"
  },
  {
    "slug": "2026-07-30-nber-si-health-economics",
    "title": "2026 NBER Summer Institute 健康经济学专题综述",
    "date": "2026-07-30",
    "excerpt": "2026 年 NBER Summer Institute 的“健康经济学”（Economics of Health）专题于 7 月 29—30 日举行，两天各安排九篇论文，共十八篇。 本文依据两场 NBER 官方 YouTube 回放的自动字幕整理。 7 月 29 日 1. 思考…"
  },
  {
    "slug": "2026-06-16-chan-optimal-medical-liability-for-ai",
    "title": "AI 的最优医疗责任（Chan, 2026）",
    "date": "2026-06-16",
    "excerpt": "基本信息 | 项目 | 内容 | |---|---| | 论文标题 | Optimal Medical Liability for AI | | 作者 | Alex Chan | | 版本 | NBER Working Paper No. 35321, June 2026 | |…"
  },
  {
    "slug": "2026-05-13-ai-in-healthcare-nber",
    "title": "医疗健康领域的 AI 应用",
    "date": "2026-05-13",
    "excerpt": "2026 年春季 NBER 会议 人工智能在医疗健康领域的应用 Applications of Artificial Intelligence in Healthcare 日期： 2026 年 5 月 7–8 日 地点： Royal Sonesta 酒店 Charles A 会议…"
  },
  {
    "slug": "2026-05-12-physicians-as-persuaders",
    "title": "当医生成为“说服者”：医保、激励与过度治疗",
    "date": "2026-05-12",
    "excerpt": "封面：Edwina Pickles, _The Sydney Morning Herald_, “Bondi Beach Terror Attack,” Sydney, Australia, 14 December 2025. 2026 World Press Photo Con…"
  },
  {
    "slug": "2026-04-06-moral-vs-behavioral-hazard",
    "title": "道德风险，还是行为风险？",
    "date": "2026-04-06",
    "excerpt": "标准道德风险模型的一个基本含义是：由于共付额（copay）低于成本，人们会过度使用低价值的医疗服务。在这些模型中，仅凭需求曲线就可以做出福利判断——大量实证研究正是依赖于这一事实。然而，有充分证据表明，人们误用医疗服务还有另一个原因：错误，即\"行为风险\"（behavioral h…"
  },
  {
    "slug": "2026-04-04-ed-physicians-vs-np",
    "title": "急诊科医生和执业护士的生产率差异",
    "date": "2026-04-04",
    "excerpt": "The Productivity of Professions: Evidence from the Emergency Department David Chan (VA / UC Berkeley / NBER) Yiqun Chen (UIC / NBER) - • 期刊：…"
  },
  {
    "slug": "2026-03-22-understanding-physician-decisions",
    "title": "理解医生的临床决策差异",
    "date": "2026-03-22",
    "excerpt": "大量研究使用复杂的数学公式来解释最佳的医疗决策，但即使是这些公式的倡导者也承认公式无法反映实际的诊疗状况，或者不太可能在实践中应用这些公式。 临床医学专家一般会在接诊的20秒内，对患者的病情做出初步判断。面对高负荷的门诊量、海量的不确定信息以及极度紧迫的时间，医生必须依赖一种经济…"
  },
  {
    "slug": "2026-01-27-how-doctors-think",
    "title": "《医生是如何思考的》（How Doctors Think）导读",
    "date": "2026-01-27",
    "excerpt": "最近花时间看了一本很早之前老师就推荐的书 How Doctors Think ，但只看了一半还没有看完，中文译本的名字叫《医生最想让你读的书》，感觉是想让患者多了解医生在诊断决策时的思维方式，但作者在书中其实也提到这些思维方式反而也需要医生多加注意。所以应该是一本“最需要医生和患…"
  },
  {
    "slug": "2026-01-11-assa-2026-healthecon",
    "title": "2026 ASSA 健康经济学论文简介",
    "date": "2026-01-11",
    "excerpt": "美国经济学会年会（ASSA Annual Meeting）是全球规模最大、影响力最强的经济学学术会议之一。以下展示2026年ASSA中健康经济学相关论文。 Mental Health Care and Its Impacts 心理健康护理及其影响 A Danger to Self…"
  },
  {
    "slug": "2025-11-05-china-urban-healthcare-evolution",
    "title": "中国城市医疗卫生体制的演变逻辑",
    "date": "2025-11-05",
    "excerpt": "中国城市医疗卫生体制的演变逻辑 摘要：通过建立一个综合性理论框架, 阐释中国城市医疗卫生体制的演变逻辑发现, 新中国成立后形成的城市医疗卫生计划体制与当时的外部环境相适应, 且内部各组成要素之间协调互补。改革开放以来, 整体社会经济制度走向市场体制, 人口特征与疾病谱显著改变, …"
  },
  {
    "slug": "2025-11-03-drug-pricing-explained",
    "title": "当我们谈论药价时，我们究竟在谈论什么？",
    "date": "2025-11-03",
    "excerpt": "管制的内生性及其后果 以医药价格管制为例 内容提要 立足于中国医药价格管制的经验事实,本文证实了如下经济学命题：管制具有内生性,一旦被引入,管制便会呈现自我强化的趋势,其负面效果也会越来越严重。只要公立医院在医疗服务和药品零售市场上的行政垄断地位没有消除,现有的所有价格管制措施就…"
  },
  {
    "slug": "2025-10-11-arrow-1963-uncertainty-welfare",
    "title": "Arrow (1963)：医疗服务的不确定性和福利经济学",
    "date": "2025-10-11",
    "excerpt": "在_Kenneth J. Arrow_这篇论文发表之前，经济学界对医疗服务的分析，很大程度上是套用研究普通商品的框架。然而，这种分析方式常常无法解释医疗行业中诸多与传统市场规律看似不符的现象。为什么医生通常会遵守职业伦理，而非单纯追求利润最大化？为什么非营利性医院占据主导地位？为…"
  },
  {
    "slug": "2025-07-11-top5-healthecon-2020-2024",
    "title": "五大刊 2020–2024 年医药健康经济学论文盘点",
    "date": "2025-07-11",
    "excerpt": "◉▦◆ 封面︱中国摄影网作品《乌克兰喀尔巴阡山脉的高地居民》 ©Michael Dorohovich（乌克兰） 最近统计了一下经济学Top5期刊2020-2024年发表健康经济学相关的文章，发现健康与医药经济学依然是经济学研究中一个较为活跃和核心的领域，总计发表了90篇相关文章。…"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "excerpt": "◉▦◆ 文章概览 Grossman(1972)开发的健康需求人力资本模型（Michael Grossman model, MGM）为理解健康结果的决定因素提供了全新的理论范式，MGM将健康视为一种能够产生健康时间进而增加消费者效用的耐用资本，对医疗保健的消费应看作是对健康资本的投…"
  },
  {
    "slug": "2025-01-18-jep-classroom-healthecon",
    "title": "JEP 课堂：健康经济学经典文献推荐",
    "date": "2025-01-18",
    "excerpt": "▼◆■ 编辑︱YAPO 封图︱JEP官网 2010至2017年 - • Symposium: Health Insurance and Choice (Fall 2017) 研讨会： 医疗保险与选择 https://www.aeaweb.org/issues/488 - • Gr…"
  },
  {
    "slug": "2024-10-01-medical-bill-audits",
    "title": "医疗账单审计能否减少医疗支出浪费？",
    "date": "2024-10-01",
    "excerpt": "封图丨DailyBing 原文信息： Shi Maggie, 2024, “Monitoring for Waste: Evidence from Medicare Audits”, The Quarterly Journal of Economics, 139(2), 993—…"
  },
  {
    "slug": "2024-08-09-physician-decision-survey",
    "title": "医生决策行为研究综述",
    "date": "2024-08-09",
    "excerpt": "封图丨DailyBing.com 原文信息：First Do No Harm? Doctor Decision Making and Patient Outcomes. Janet Currie, W. Bentley MacLeod, and Kate Musen. _NBER…"
  },
  {
    "slug": "2024-04-14-health-insurance-moral-hazard",
    "title": "医疗保险与道德风险：两篇核心文献",
    "date": "2024-04-14",
    "excerpt": "1.降低自付费用与前瞻性医疗道德风险 原文信息：Naimi Johansson, Sonja C. de New, Johannes S. Kunz, Dennis Petrie, Mikael Svensson, 2023, “Reductions in out-of-pock…"
  },
  {
    "slug": "2024-02-07-bunching-reimbursement-cap",
    "title": "报销限额下的群聚行为（Bunching）",
    "date": "2024-02-07",
    "excerpt": "原文信息：Yi Lu, Julie Shi, Wanyu Yang. _Expenditure response to health insurance policies: Evidence from kinks in rural China_.Journal of Public…"
  },
  {
    "slug": "2026-11-28-what-is-health-economics-intro",
    "title": "如此健康三十年 · 序章：健康经济学研究些什么？",
    "date": "",
    "excerpt": "在诊室里，决定一个人能不能好起来的，往往不只是化验单和手术刀。当医学回答完“这种病该怎么治”，紧接着的便是另一串同样棘手的问题：谁来付钱、医生为什么这样开药、新药值不值得研发、人为什么在健康这件事上屡屡算不清账。 走进医院门诊大厅，每个人都会在几分钟内体会到一种奇特的无力感。 手…"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  return { ...item, body: stripFrontmatter(rawModules[key] || '') };
});
