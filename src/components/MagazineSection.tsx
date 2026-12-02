import { useState } from 'react';
import { Activity, Brain, HeartPulse, Microscope, ShieldAlert, Stethoscope, Wind } from 'lucide-react';

interface BodySystem {
  id: string;
  name: string;
  en: string;
  icon: typeof HeartPulse;
  overview: string;
  conditions: Array<{
    name: string;
    mechanism: string;
    clinical: string;
    econLink: string;
  }>;
}

const BODY_SYSTEMS: BodySystem[] = [
  {
    id: 'cardio',
    name: '心血管系统',
    en: 'Cardiovascular System',
    icon: HeartPulse,
    overview: '由心脏、动脉、静脉与毛细血管构成，负责氧合血与营养物质循环，也是急性医疗资源配置最敏感的领域之一。',
    conditions: [
      {
        name: '急性冠脉综合征 (ACS / AMI)',
        mechanism: '冠状动脉粥样硬化斑块破裂伴血栓形成，导致心肌急性缺血坏死，血清肌钙蛋白（cTn）动态升高。',
        clinical: '典型表现为压榨性胸痛放射至左肩/下颌，强调“时间就是心肌”的门-球时间（D2B < 90 min）再灌注救治。',
        econLink: '涉及胸痛中心急救网络布局、DRG 支付下的患者选择性收治与救治延迟的死亡率弹性。',
      },
      {
        name: '原发性高血压',
        mechanism: '肾素-血管紧张素-醛固酮系统（RAAS）激活、交感神经张力升高与血管内皮功能障碍共同推高外周阻力。',
        clinical: '早期常无症状，长期未控可致左心室肥厚、脑卒中与慢性肾脏病。',
        econLink: '慢病长期用药依从性、基层门诊报销比例与心脑血管远期住院费用替代效应。',
      },
    ],
  },
  {
    id: 'neuro',
    name: '神经系统',
    en: 'Nervous System',
    icon: Brain,
    overview: '中枢与外周神经网络主导感知、运动、记忆与自主调节，其代谢高耗能特征使其对缺血与蛋白稳态失衡高度敏感。',
    conditions: [
      {
        name: '急性缺血性脑卒中',
        mechanism: '脑动脉栓塞或原位血栓导致局部脑血流中断，核心梗死区周围存在可挽救的“缺血半暗带”。',
        clinical: '遵循 FAST 识别原则，强调 4.5 小时静脉溶栓与机械取栓时间窗。',
        econLink: '急救转运效率、区域卒中中心分级诊疗与卒中后长期失能照护负担。',
      },
      {
        name: '偏头痛与慢性应激障碍',
        mechanism: '三叉神经血管系统激活与 CGRP 神经肽释放，常与 HPA 轴长期应激交互放大。',
        clinical: '单侧搏动性头痛伴畏光/畏声，需与紧张性头痛及继发性颅内病变鉴别。',
        econLink: '隐性出勤主义（Presenteeism）造成的劳动生产率损失。',
      },
    ],
  },
  {
    id: 'resp',
    name: '呼吸系统',
    en: 'Respiratory System',
    icon: Wind,
    overview: '从上呼吸道到肺泡-毛细血管膜完成气体交换，直接暴露于大气颗粒物、病原体与烟草等外部环境冲击。',
    conditions: [
      {
        name: '慢性阻塞性肺疾病 (COPD)',
        mechanism: '气道慢性炎症与肺实质破坏导致不可逆气流受限，蛋白酶-抗蛋白酶失衡加速肺泡弹性回缩力丧失。',
        clinical: '表现为进行性呼吸困难、慢性咳嗽咳痰，肺功能检查 FEV1/FVC < 0.70 为诊断金标准。',
        econLink: '空气污染健康成本测度、控烟税率弹性与急性加重住院的季节性波动。',
      },
    ],
  },
  {
    id: 'endo',
    name: '内分泌与代谢',
    en: 'Endocrine & Metabolism',
    icon: Activity,
    overview: '通过激素反馈轴精准调控血糖、脂质、甲状腺素与能量稳态，是现代代谢性疾病与创新药物密集突破的核心战场。',
    conditions: [
      {
        name: '2 型糖尿病与 GLP-1 靶点',
        mechanism: '外周胰岛素抵抗伴胰岛 β 细胞分泌代偿不足，糖脂毒性损伤微血管与大血管内皮。',
        clinical: '以空腹血糖、OGTT 与 HbA1c 评估控制水平，GLP-1 受体激动剂兼具降糖、减重与心肾获益。',
        econLink: '高价创新慢病药物的跨期成本效果（ICER）、医保谈判准入与劳动力产出外溢。',
      },
    ],
  },
  {
    id: 'gi',
    name: '消化系统',
    en: 'Gastrointestinal System',
    icon: Stethoscope,
    overview: '涵盖食管、胃肠、肝胆胰等器官，承担营养吸收、解毒代谢与人体最大的黏膜免疫屏障功能。',
    conditions: [
      {
        name: '幽门螺杆菌感染与消化性溃疡',
        mechanism: '幽门螺杆菌分泌尿素酶中和胃酸并破坏胃黏膜屏障，与胃酸/胃蛋白酶失衡共同诱发溃疡。',
        clinical: '碳 13/14 呼气试验无创诊断，标准四联疗法根除可显著降低远期胃癌风险。',
        econLink: '基层早筛早治的长期癌症预防收益（Cost-saving 筛查策略）。',
      },
    ],
  },
  {
    id: 'immune',
    name: '免疫与血液系统',
    en: 'Immune & Hematologic',
    icon: ShieldAlert,
    overview: '区分“自我”与“非我”，在抗感染防御、肿瘤免疫监视与自身免疫耐受之间维持精密平衡。',
    conditions: [
      {
        name: '自身免疫性疾病与生物制剂',
        mechanism: 'T/B 淋巴细胞免疫耐受打破，TNF-α、IL-6 等促炎细胞因子级联放大导致靶器官慢性损伤。',
        clinical: '需结合自身抗体谱、炎症指标与影像学综合评估，靶向生物制剂显著改善关节与脏器预后。',
        econLink: '生物类似药（Biosimilars）竞争降价与罕见/慢病高值药可及性。',
      },
    ],
  },
];

export function MagazineSection() {
  const [sysId, setSysId] = useState<string>('cardio');
  const [search, setSearch] = useState('');

  const activeSystem = BODY_SYSTEMS.find((s) => s.id === sysId) || BODY_SYSTEMS[0];

  const filteredSystems = search.trim()
    ? BODY_SYSTEMS.filter((s) =>
        `${s.name} ${s.en} ${s.conditions.map((c) => `${c.name} ${c.mechanism}`).join(' ')}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      )
    : BODY_SYSTEMS;

  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-[#F0EFEA] border border-black/10 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#1A464E]">
              <Microscope className="w-4 h-4" />
              <span>BODY SYSTEMS ATLAS · 参考《默克诊疗手册》</span>
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">
              全身各系统疾病机制查询（v1 原型）
            </h2>
            <p className="text-[14.5px] leading-[1.78] text-[#575652]">
              围绕人体器官系统梳理生物化学机制、临床核心表现与医疗制度对照（仅作知识学习与跨学科研究参考，不作临床诊疗建议）。
            </p>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="按系统或疾病关键词筛选..."
            className="w-full lg:w-64 px-4 py-2 rounded-full bg-white border border-black/10 text-[13px] focus:outline-none focus:border-[#1A464E]"
          />
        </div>

        {/* System Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {filteredSystems.map((sys) => {
            const Icon = sys.icon;
            const active = sys.id === activeSystem.id;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setSysId(sys.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A464E] text-[#FAF9F5]'
                    : 'bg-white text-[#141413] border border-black/10 hover:border-black/30'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sys.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active System Detail */}
        <div className="rounded-2xl bg-[#FAF9F5] border border-black/8 p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 border-b border-black/8 pb-4">
            <div className="font-mono-tab text-[12px] uppercase tracking-wider text-[#1A464E]">{activeSystem.en}</div>
            <h3 className="font-editorial text-[24px] font-bold">{activeSystem.name}</h3>
            <p className="text-[14.5px] leading-[1.78] text-[#575652]">{activeSystem.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {activeSystem.conditions.map((c) => (
              <div key={c.name} className="rounded-2xl bg-[#F0EFEA] p-6 space-y-3 border border-black/6">
                <h4 className="font-editorial text-[19px] font-bold text-[#141413]">{c.name}</h4>
                <div className="space-y-2 text-[13.5px] leading-[1.72] text-[#3F3E3B]">
                  <p>
                    <span className="font-semibold text-[#1A464E]">生物化学与病理：</span>
                    {c.mechanism}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1A464E]">临床要点：</span>
                    {c.clinical}
                  </p>
                  <p>
                    <span className="font-semibold text-[#C96442]">制度与经济学对照：</span>
                    {c.econLink}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
