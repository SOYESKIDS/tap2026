'use client';

import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Brain, Check, HeartHandshake, Scale, Sparkles, type LucideIcon } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

type Accent = 'sky' | 'rose' | 'indigo';

const accentStyles: Record<
  Accent,
  { badge: string; iconWrap: string; icon: string; cta: string; divider: string; stats: string }
> = {
  sky: {
    badge: 'bg-gradient-to-r from-sky-500 to-blue-600',
    iconWrap: 'bg-gradient-to-br from-sky-50 to-blue-100 ring-sky-200/40',
    icon: 'text-sky-600',
    cta: 'bg-slate-900 text-white hover:bg-slate-800 hover:-translate-y-0.5',
    divider: 'divide-slate-100',
    stats: 'bg-slate-50/80',
  },
  rose: {
    badge: 'bg-gradient-to-r from-rose-500 to-pink-600',
    iconWrap: 'bg-gradient-to-br from-rose-50 to-pink-100 ring-rose-200/40',
    icon: 'text-rose-500',
    cta: 'bg-gradient-to-b from-rose-500 to-pink-700 text-white shadow-md shadow-rose-900/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose-900/30',
    divider: 'divide-rose-100/60',
    stats: 'bg-gradient-to-r from-rose-50/60 to-pink-50/60',
  },
  indigo: {
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-700',
    iconWrap: 'bg-gradient-to-br from-indigo-50 to-indigo-100 ring-indigo-200/40',
    icon: 'text-indigo-600',
    cta: 'bg-gradient-to-r from-indigo-600 to-blue-700 text-white shadow-md shadow-indigo-900/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-900/30',
    divider: 'divide-indigo-100/60',
    stats: 'bg-gradient-to-r from-indigo-50/60 to-blue-50/60',
  },
};

type Plan = {
  id: string;
  icon: LucideIcon;
  accent: Accent;
  name: string;
  badge?: string;
  highlight?: boolean;
  tagline: string;
  meta: { label: string; value: string }[];
  features: string[];
  stats: { label: string; value: string }[];
};

const plans: Plan[] = [
  {
    id: 'balance-pack',
    icon: Scale,
    accent: 'sky',
    name: '밸런스팩',
    badge: '입문형',
    tagline: '신체+미술 융합, 균형·협응력을 키우는 8주 체험형 프로그램',
    meta: [
      { label: '기간', value: '8주 (체험형)' },
      { label: '대상', value: '4~6세' },
      { label: '구성', value: '신체 50% · 미술 30% · 키트 20%' },
    ],
    features: [
      "AI 아바타 '소예'의 5단계 수업 진행",
      'HTP 미술심리 진단 + 신체 활동량 측정',
      '월간 요약 리포트 (강점·개선점 1개씩)',
      '가정 미션 QR · 부모 가이드북',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
    ],
  },
  {
    id: 'art-care-pack',
    icon: HeartHandshake,
    accent: 'rose',
    name: '아트케어팩',
    badge: '인기',
    highlight: true,
    tagline: '미술치료 기반, 정서 안정과 자기표현을 집중 케어하는 16주 프로그램',
    meta: [
      { label: '기간', value: '16주 (밸런스팩 포함)' },
      { label: '대상', value: '4~8세' },
      { label: '구성', value: '미술 70% · 키트 30%' },
    ],
    features: [
      '밸런스팩의 모든 기능 포함',
      'HTP·KFD 기반 미술심리 진단 심화',
      '월간 성장 리포트 4회 (작품 해석 포함)',
      '정서·창의성 AI 분석 (색·형태 패턴)',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
    ],
  },
  {
    id: 'smart-art-play',
    icon: Brain,
    accent: 'indigo',
    name: '스마트 아트&플레이',
    badge: '통합형',
    tagline: 'AI가 분석하는 전인 통합 성장 리포트, 한 학기 24주 커리큘럼',
    meta: [
      { label: '기간', value: '24주 (아트케어팩 포함)' },
      { label: '대상', value: '4~8세' },
      { label: '구성', value: '미술 40% · 신체 40% · 키트 20%' },
    ],
    features: [
      '아트케어팩의 모든 기능 포함',
      '동작·포즈 AI 분석 + 통합 대시보드',
      '학기별 통합 키트 + QR 연계 영상',
      '월간 + 학기말 종합 성장 리포트',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '효율성', value: '3.2x' },
    ],
  },
];

export function PricingTable() {
  return (
    <section id="pricing" className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#F5F7FF] via-white to-white px-6 py-28">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose-200/20 blur-[80px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-200/20 blur-[80px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-200/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700"
          >
            <Sparkles size={14} className="text-blue-500" /> 3단계 상품 라인업
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            기관 규모에 맞춰 선택하는
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">가격 플랜</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-slate-500">
            밸런스팩으로 시작해 아트케어팩, 스마트 아트&amp;플레이까지 단계적으로 확장할 수 있습니다.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="grid items-stretch gap-6 lg:grid-cols-3"
        >
          {plans.map((plan) => {
            const a = accentStyles[plan.accent];
            return (
              <motion.div
                key={plan.id}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className={`relative flex flex-col rounded-3xl border p-8 transition-shadow ${
                  plan.highlight
                    ? 'border-rose-200/70 bg-white shadow-2xl shadow-rose-900/8 lg:-translate-y-3'
                    : 'border-slate-100 bg-white shadow-sm hover:shadow-lg hover:shadow-slate-900/6'
                }`}
              >
                {/* Highlight glow */}
                {plan.highlight && (
                  <div className="pointer-events-none absolute -inset-px rounded-3xl ring-1 ring-rose-300/40" />
                )}

                {/* Badge */}
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-md ${a.badge}`}
                  >
                    {plan.badge}
                  </span>
                )}

                {/* Icon */}
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${a.iconWrap}`}>
                  <plan.icon size={24} className={a.icon} />
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{plan.tagline}</p>

                {/* Pricing block */}
                <div className={`mt-5 rounded-2xl p-4 ${plan.highlight ? 'bg-rose-50/60 ring-1 ring-rose-100' : 'bg-slate-50/80'}`}>
                  <p className="text-xs font-semibold text-slate-400">이용료</p>
                  <p className="mt-1 text-xl font-black text-slate-900">맞춤 견적 안내</p>
                  <p className="mt-0.5 text-xs text-slate-400">기관 규모·운영 형태에 따라 산정</p>
                </div>

                {/* Meta */}
                <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {plan.meta.map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <dt className="font-medium text-slate-400">{item.label}</dt>
                      <dd className="font-semibold text-slate-700">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Features */}
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={16} className={`mt-0.5 flex-none ${a.icon}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Stats */}
                <div className={`mt-6 grid grid-cols-2 gap-2 rounded-2xl py-3.5 ${a.stats}`}>
                  {plan.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-base font-black text-slate-900">{stat.value}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`mt-6 flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center font-bold transition-all ${a.cta}`}
                >
                  상담 신청 <ArrowRight size={17} />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-10 text-center text-sm text-slate-400"
        >
          정확한 이용료는 기관 규모와 운영 형태에 따라 맞춤 견적으로 안내드립니다.
        </motion.p>
      </div>
    </section>
  );
}
