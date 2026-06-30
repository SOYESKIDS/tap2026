'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Check,
  Minus,
  HelpCircle,
  Scale,
  HeartHandshake,
  Brain,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const planHeaders = [
  { icon: <Scale size={22} className="text-blue-600" />, name: '밸런스팩', badge: '입문형' },
  { icon: <HeartHandshake size={22} className="text-blue-600" />, name: '아트케어팩', badge: '인기' },
  { icon: <Brain size={22} className="text-blue-600" />, name: '스마트 아트&플레이', badge: '통합형' },
];

type CellValue = boolean | string;

const featureRows: { label: string; values: [CellValue, CellValue, CellValue] }[] = [
  { label: '프로그램 기간', values: ['8주 (단기 집중형)', '16주 (밸런스팩 포함)', '24주 한 학기 (아트케어팩 포함)'] },
  { label: '대상 연령', values: ['4~6세', '4~8세', '4~8세'] },
  { label: '수업 시간', values: ['주 1회 50분', '주 1회 50분', '주 1회 50분'] },
  { label: '활동 구성 비중', values: ['신체 50%·미술 30%·키트 20%', '미술 70%·키트 30%', '미술 40%·신체 40%·키트 20%'] },
  { label: "AI 아바타 '소예'의 5단계 수업 진행", values: [true, true, true] },
  { label: 'HTP·KFD 미술심리 진단', values: [true, true, true] },
  { label: '동작·포즈 AI 분석', values: [true, false, true] },
  { label: '성장 리포트 형식', values: ['월간 요약 1회', '월간 성장 리포트 4회 (작품 해석 포함)', '월간 리포트 + 학기말 종합 리포트'] },
  { label: '통합 대시보드 · 아동 데이터 관리', values: [false, false, true] },
  { label: '가정 연계 (부모 가이드·홈미션)', values: [true, true, true] },
];

const faqs = [
  {
    q: '계약 기간은 어떻게 되나요?',
    a: '학기 단위 또는 연 단위 계약이 가능하며, 기관 운영 일정에 맞춰 유연하게 조정해드립니다.',
  },
  {
    q: '강사가 변경되면 수업 품질이 달라지나요?',
    a: '모든 강사는 동일한 검증 절차와 커리큘럼 교육을 거치며, 변경 시에도 동일한 품질의 수업이 이어지도록 인수인계를 진행합니다.',
  },
  {
    q: '아이들의 활동 데이터는 안전하게 관리되나요?',
    a: '모든 데이터는 암호화되어 저장되며, 보호자와 기관 운영진 외에는 접근할 수 없습니다.',
  },
  {
    q: '플랜은 중간에 변경할 수 있나요?',
    a: '학기 전환 시점에 상담을 통해 상위/하위 플랜으로 자유롭게 변경하실 수 있습니다.',
  },
];

function Cell({ value }: { value: CellValue }) {
  if (typeof value === 'string') {
    return <span className="text-sm font-semibold text-slate-700">{value}</span>;
  }
  return value ? (
    <Check size={20} className="mx-auto text-blue-600" />
  ) : (
    <Minus size={20} className="mx-auto text-slate-300" />
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={18} /> 메인으로
          </Link>
          <div className="flex items-center gap-2.5">
            <Image src="/images/logo-horizontal.png" alt="소예키즈" width={140} height={32} className="h-6 w-auto" />
            <span className="border-l border-slate-200 pl-2.5 text-sm font-bold text-slate-500">가격 안내</span>
          </div>
          <Link
            href="/#contact"
            className="rounded-full bg-gradient-to-b from-blue-600 to-blue-800 px-5 py-2 text-sm font-bold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30"
          >
            상담 신청
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-b from-blue-50 via-white to-white px-6 py-20 text-center">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-sm"
          >
            <Sparkles size={16} /> 가격 안내
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
          >
            투명한 구성, 명확한 가치
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            기관 규모와 운영 형태에 따라 맞춤 견적을 안내드립니다. 아래에서 플랜별 차이를
            한눈에 비교해보세요.
          </motion.p>
        </motion.div>
      </section>

      {/* Comparison table */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          className="overflow-x-auto rounded-3xl border border-slate-100 shadow-sm"
        >
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="w-1/4 p-5"></th>
                {planHeaders.map((plan, i) => (
                  <th
                    key={plan.name}
                    className={`p-5 text-center ${i === 2 ? 'bg-blue-50/60' : ''}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
                        {plan.icon}
                      </span>
                      <span className="font-bold text-slate-900">{plan.name}</span>
                      {plan.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm ${
                            i === 2
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-700 shadow-blue-900/30'
                              : 'bg-gradient-to-b from-blue-600 to-blue-800 shadow-blue-900/20'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureRows.map((row, idx) => (
                <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="p-4 text-sm font-semibold text-slate-600">{row.label}</td>
                  {row.values.map((value, i) => (
                    <td
                      key={i}
                      className={`p-4 text-center ${i === 2 ? 'bg-blue-50/60' : ''}`}
                    >
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-6 text-center text-sm text-slate-400"
        >
          정확한 이용료는 기관 규모와 운영 형태에 따라 맞춤 견적으로 안내드립니다.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-4 text-center"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:underline"
          >
            상품별 상세 소개서 보러가기 <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-10 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-sm"
          >
            <HelpCircle size={16} /> 자주 묻는 질문
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900">
            도입 전 궁금하신 점을 확인해보세요
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="space-y-4"
        >
          {faqs.map((faq) => (
            <motion.div
              key={faq.q}
              variants={fadeUp}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <p className="flex items-start gap-2 font-bold text-slate-900">
                <span className="text-blue-600">Q.</span> {faq.q}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-slate-500">
                <span className="font-bold text-slate-300">A.</span> {faq.a}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-6 py-16 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl font-black text-white md:text-3xl">
            우리 기관에 맞는 플랜이 궁금하신가요?
          </motion.h2>
          <motion.div variants={fadeUp} className="mt-8">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-10 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              맞춤 상담 신청하기 <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
