'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { Counter } from '@/components/Counter';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Palette,
  Activity,
  Puzzle,
  Brain,
  QrCode,
  BookOpen,
  BellRing,
  ImageIcon,
  Video,
  BarChart3,
  MessageCircle,
  Gauge,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const activityAreas = [
  {
    icon: <Palette className="text-blue-600" size={24} />,
    title: '미술 활동',
    tagline: '표현력 & 창의성 분석',
    items: [
      '작품 특징 추출 — 색, 형태, 독창성 패턴을 AI가 분석해요',
      'HTP·KFD 미술치료 로직으로 구성된 활동지',
      '성장 곡선 분석 — 주차별 미술 능력 변화와 정서를 분석해요',
    ],
    accuracyLabel: '분석 정확도',
    accuracy: 88,
  },
  {
    icon: <Activity className="text-blue-600" size={24} />,
    title: '신체 활동',
    tagline: '모션 & 참여도 분석',
    items: [
      '신체 성장 측정 — 키·몸무게·유연성으로 성장을 분석해요',
      '동작 포즈 추정 — 관절 움직임과 균형을 분석해요',
      '바가노바(Vaganova) 기반 리듬감·표현력 추적',
    ],
    accuracyLabel: '측정 정확도',
    accuracy: 95,
  },
  {
    icon: <Puzzle className="text-blue-600" size={24} />,
    title: '키트 활동',
    tagline: '문제해결 & 몰입도',
    items: [
      '창의성 발달 — 다양한 활동 결과 데이터로 판단해요',
      '집중도 및 인지 발달 분석',
      '완결성 추적 — 활동 완료율을 측정해요',
    ],
    accuracyLabel: '활동 완료율',
    accuracy: 99,
  },
];

const reportFeatures = [
  { icon: <ImageIcon size={20} className="text-blue-600" />, title: '대표 작품 비교', desc: '월초·월말 대표작 1점씩 비교해요' },
  { icon: <Video size={20} className="text-blue-600" />, title: '발표영상 비교', desc: '동작 일치, 자신감 변화를 추적해요' },
  { icon: <BarChart3 size={20} className="text-blue-600" />, title: '활동 로그 그래프', desc: '참여·몰입·이탈 추이를 시각화해요' },
  { icon: <MessageCircle size={20} className="text-blue-600" />, title: '교사 코멘트', desc: '행동 근거 중심의 정성 평가를 남겨요' },
];

const parentFeatures = [
  { icon: <QrCode className="text-blue-600" size={22} />, title: '가정 미션 QR', desc: '활동과 연계된 가정 미션을 QR로 바로 받아볼 수 있어요.' },
  { icon: <BookOpen className="text-blue-600" size={22} />, title: '부모 가이드북', desc: '가정에서 함께할 수 있는 놀이와 대화법을 안내해요.' },
  { icon: <BellRing className="text-blue-600" size={22} />, title: '실시간 알림', desc: '활동 기록과 리포트를 실시간으로 받아볼 수 있어요.' },
];

export default function FeaturesPage() {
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
            <span className="border-l border-slate-200 pl-2.5 text-sm font-bold text-slate-500">기능 소개</span>
          </div>
          <Link
            href="/#contact"
            className="rounded-full bg-gradient-to-b from-blue-600 to-blue-800 px-5 py-2 text-sm font-bold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30"
          >
            상담 신청
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 via-white to-white px-6 py-20 text-center">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-sm"
          >
            <Sparkles size={16} /> 기능 소개
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            직관의 예체능을 데이터로 전환하다
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            미술·신체·키트 활동 데이터를 AI로 분석해 성장 리포트를 생성하는 스마트 교육 플랫폼이에요.
          </motion.p>
        </motion.div>
      </section>

      {/* 3대 활동 영역 */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
            예체능 교육의 데이터화 가능성
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-slate-500">
            활동사진·작품·움직임을 데이터로 전환해 아이의 창의성·표현력·감정·참여도를 지표화해요.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {activityAreas.map((area) => (
            <motion.div
              key={area.title}
              variants={fadeUp}
              className="flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
                {area.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{area.title}</h3>
              <p className="mt-0.5 text-sm font-semibold text-blue-600">{area.tagline}</p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {area.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-slate-500">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5">
                <span className="text-xs font-semibold text-slate-500">{area.accuracyLabel}</span>
                <span className="font-black text-blue-600">
                  <Counter value={area.accuracy} suffix="%" />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* AI 분석 & 대시보드 */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid items-center gap-10 lg:grid-cols-2"
          >
            <motion.div variants={fadeUp}>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm">
                <Brain size={16} /> AI 분석 구조
              </span>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                AI 자동수집 + 결과물 분석 + 교사 관찰,
                <br />
                하이브리드 엔진으로 완성돼요
              </h2>
              <p className="mt-4 text-slate-500">
                표정·동작·작품 데이터를 AI가 수집·분석하고, 교사의 관찰을 더한 혼합형 평가로 개인별
                성장 인사이트를 만들어요. 5대 핵심 성장영역, 9개 AI 분석 데이터, HTP·KFD 그림분석,
                바가노바 기반 신체분석까지 — 구조를 자세히 살펴보세요.
              </p>
              <Link
                href="/admin"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-800 px-6 py-3 font-bold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                AI 분석 구조 자세히 보기 <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <p className="mb-4 text-sm font-bold text-slate-700">성장 리포트에 담기는 내용</p>
              <div className="grid grid-cols-2 gap-3">
                {reportFeatures.map((f) => (
                  <div key={f.title} className="rounded-2xl bg-slate-50 p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                      {f.icon}
                    </div>
                    <p className="text-sm font-bold text-slate-800">{f.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{f.desc}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/dashboard"
                className="mt-4 flex items-center justify-center gap-1 text-sm font-bold text-blue-600 hover:underline"
              >
                대시보드 미리보기 <ArrowRight size={14} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 학부모 연계 */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
            가정과 연결되는 기능
          </motion.h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {parentFeatures.map((f) => (
            <motion.div key={f.title} variants={fadeUp} className="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
                {f.icon}
              </div>
              <h3 className="font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 기관 운영 효율 */}
      <section className="px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-10 text-center text-white"
        >
          <motion.p variants={fadeUp} className="flex items-center justify-center gap-2 text-sm font-bold text-blue-200">
            <Gauge size={16} /> 기관 운영 효율
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-2 text-2xl font-black md:text-3xl">
            자동화된 관리 시스템으로 업무 시간을 줄여줘요
          </motion.h2>
          <motion.div variants={stagger} className="mt-8 grid grid-cols-3 gap-4">
            {[
              { value: '자동', label: '리포트 생성' },
              { value: '60%', label: '업무 시간 절약' },
              { value: '99%', label: '자동화율' },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp}>
                <p className="text-2xl font-black">{s.value}</p>
                <p className="mt-1 text-xs text-blue-200">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-2xl px-6 pb-24 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900">
            우리 기관에도 적용해보고 싶으신가요?
          </motion.h2>
          <motion.div variants={fadeUp} className="mt-6">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-800 px-8 py-3.5 font-bold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              무료 상담 신청하기 <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
