'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Eye,
  Brain,
  TrendingUp,
  Users,
  Lightbulb,
  PiggyBank,
  Quote,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const painPoints = [
  { title: '강사 섭외 비용 증가', desc: '전문 강사 섭외 비용이 매년 증가해요', stat: '+45%' },
  { title: '수업 품질 불균일', desc: '강사마다 수업 품질이 달라요', stat: '편차 35%' },
  { title: '성장 데이터 부재', desc: '아이 성장 데이터를 수집하지 못해요', stat: '분석 불가' },
];

const opportunities = [
  { title: '인건비 절감', desc: '전문 교사 파견 비용 대비 Self-Guided 수업이 가능해요', stat: '최대 30%' },
  { title: '다양한 예체능 경험', desc: '미술·신체·키트를 한 번에 경험하고 데이터로 확인해요', stat: '+60%' },
  { title: '구독형 모델 선호', desc: '예산 효율화를 원하는 기관의 니즈가 커지고 있어요', stat: '+25%' },
];

const valueCards = [
  {
    icon: <TrendingUp className="text-blue-600" size={24} />,
    title: '데이터 기반 개인화 지도',
    desc: 'AI 분석으로 개별 성장 패턴을 파악하고 맞춤형 학습 목표를 수립해요.',
  },
  {
    icon: <Users className="text-blue-600" size={24} />,
    title: '교사 업무 경감',
    desc: '자동화된 관리 시스템으로 기록·평가 업무 시간을 크게 줄여줘요.',
  },
  {
    icon: <Lightbulb className="text-blue-600" size={24} />,
    title: '학부모 신뢰 증대',
    desc: '투명한 성장 공유로 학부모와의 신뢰를 쌓고 실시간으로 소통해요.',
  },
];

export default function AboutPage() {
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
            <span className="border-l border-slate-200 pl-2.5 text-sm font-bold text-slate-500">소개</span>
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
            <Sparkles size={16} /> 소예키즈 소개
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
          >
            주관적 관찰을 넘어,
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              객관적인 성장의 증거로
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            미술·신체·키트 활동을 AI로 분석해 성장 리포트를 생성하는 스마트 예체능 교육,
            아이의 성장 데이터를 예술로 기록합니다.
          </motion.p>
        </motion.div>
      </section>

      {/* 문제 정의: 기존 평가 vs 소예키즈 */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
            &ldquo;잘했어요&rdquo;라는 말 대신, 성장의 궤적을 데이터로 보여줘요
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-slate-500">
            활동 사진은 많은데 성장은 보이지 않던 문제를, 결과물 중심의 누적형 성장 리포트로 풀었어요.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="grid gap-6 sm:grid-cols-2"
        >
          <motion.div variants={fadeUp} className="rounded-3xl border border-slate-100 bg-slate-50 p-8">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-200">
              <Eye className="text-slate-500" size={20} />
            </div>
            <p className="font-bold text-slate-700">기존의 평가</p>
            <p className="mt-3 text-lg font-bold text-slate-800">&ldquo;오늘 즐겁게 참여했습니다.&rdquo;</p>
            <p className="mt-2 text-sm text-slate-500">
              주관적 의견. 교사의 기억에 의존한 정성적 피드백, 모호한 성장 기준.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="rounded-3xl border-2 border-blue-200 bg-gradient-to-b from-white to-blue-50/70 p-8 shadow-lg shadow-blue-900/5"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800">
              <Brain className="text-white" size={20} />
            </div>
            <p className="font-bold text-blue-700">소예키즈</p>
            <p className="mt-3 text-lg font-bold text-slate-900">
              &ldquo;참여도가 지난달 대비 <span className="text-blue-600">15% 향상</span>되었습니다.&rdquo;
            </p>
            <p className="mt-2 text-sm text-slate-500">
              객관적 데이터. AI 기반의 수치화된 행동 분석, 누적형 성장 리포트.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 시장 문제점 & 기회 */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mb-12 text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm"
            >
              <PiggyBank size={16} /> 시장 문제점 &amp; 기회
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
              기존 예체능 교육의 한계, 그리고 새로운 기회
            </motion.h2>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-2">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
              <motion.p variants={fadeUp} className="mb-4 text-sm font-bold text-red-500">
                Pain Point · 현재 시장의 문제점
              </motion.p>
              <motion.div variants={stagger} className="space-y-3">
                {painPoints.map((p) => (
                  <motion.div
                    key={p.title}
                    variants={fadeUp}
                    className="flex items-center justify-between rounded-2xl border border-red-100 bg-red-50/50 p-5"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{p.title}</p>
                      <p className="mt-0.5 text-sm text-slate-500">{p.desc}</p>
                    </div>
                    <span className="flex-none font-black text-red-500">{p.stat}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
              <motion.p variants={fadeUp} className="mb-4 text-sm font-bold text-blue-600">
                Opportunity · 새로운 시장 기회
              </motion.p>
              <motion.div variants={stagger} className="space-y-3">
                {opportunities.map((o) => (
                  <motion.div
                    key={o.title}
                    variants={fadeUp}
                    className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50/50 p-5"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{o.title}</p>
                      <p className="mt-0.5 text-sm text-slate-500">{o.desc}</p>
                    </div>
                    <span className="flex-none font-black text-blue-600">{o.stat}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 핵심 가치 */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12 text-center"
        >
          <motion.h2 variants={fadeUp} className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
            우리가 지키는 약속
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {valueCards.map((v) => (
            <motion.div key={v.title} variants={fadeUp} className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
                {v.icon}
              </div>
              <h3 className="font-bold text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto mt-10 max-w-2xl rounded-3xl bg-slate-900 p-8 text-center"
        >
          <Quote className="mx-auto mb-4 text-blue-400" size={28} />
          <p className="text-lg font-bold text-white">
            &ldquo;보여주기식&rdquo;이 아닌, &ldquo;성장 근거가 누적되는 교육 프로그램&rdquo;으로 운영합니다.
          </p>
        </motion.div>
      </section>

      {/* CTA + Contact */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-6 py-16 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl font-black text-white md:text-3xl">
            소예키즈와 함께, 보이는 성장을 만들어요
          </motion.h2>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              상담 신청하기 <ArrowRight size={18} />
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-8 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              기능 자세히 보기
            </Link>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-100"
          >
            <a href="mailto:soyes2013@gmail.com" className="flex items-center gap-1.5 hover:text-white">
              <Mail size={14} /> soyes2013@gmail.com
            </a>
            <a href="tel:02-303-4420" className="flex items-center gap-1.5 hover:text-white">
              <Phone size={14} /> 02-303-4420
            </a>
            <a
              href="https://www.soyes.kr/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white"
            >
              <Globe size={14} /> soyes.kr
            </a>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
