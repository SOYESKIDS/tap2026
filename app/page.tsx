'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useActionState, useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Counter } from '@/components/Counter';
import { Hero } from '@/components/Hero';
import { ProductsSection } from '@/components/ProductsSection';
import { PricingTable } from '@/components/PricingTable';
import { initialInquiryState, submitInquiry } from './actions/inquiry';
import {
  ArrowRight,
  Brain,
  Camera,
  Activity,
  ShieldCheck,
  Palette,
  CheckCircle2,
  Menu,
  X,
  Gauge,
  HeartHandshake,
  LineChart,
  Award,
  Star,
  Quote,
  Lock,
  Building2,
  Mail,
  Smile,
  FileText,
  Film,
  Phone,
  Globe,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const navLinks = [
  { label: '대시보드', href: '#dashboard' },
  { label: '상품 안내', href: '#products' },
  { label: '상품 소개서', href: '/products' },
  { label: '가격', href: '#pricing' },
  { label: '기능', href: '/features' },
  { label: '소개', href: '/about' },
  { label: '도입 문의', href: '#contact' },
];

type Accent = 'blue' | 'violet' | 'emerald' | 'amber' | 'rose';

const accentStyles: Record<Accent, { iconBg: string; icon: string; chip: string; glow: string }> = {
  blue: {
    iconBg: 'bg-gradient-to-br from-blue-50 to-blue-100',
    icon: 'text-blue-600',
    chip: 'bg-blue-50 text-blue-600',
    glow: 'bg-blue-300/40',
  },
  violet: {
    iconBg: 'bg-gradient-to-br from-violet-50 to-violet-100',
    icon: 'text-violet-600',
    chip: 'bg-violet-50 text-violet-600',
    glow: 'bg-violet-300/40',
  },
  emerald: {
    iconBg: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    icon: 'text-emerald-600',
    chip: 'bg-emerald-50 text-emerald-600',
    glow: 'bg-emerald-300/40',
  },
  amber: {
    iconBg: 'bg-gradient-to-br from-amber-50 to-amber-100',
    icon: 'text-amber-600',
    chip: 'bg-amber-50 text-amber-600',
    glow: 'bg-amber-300/40',
  },
  rose: {
    iconBg: 'bg-gradient-to-br from-rose-50 to-rose-100',
    icon: 'text-rose-600',
    chip: 'bg-rose-50 text-rose-600',
    glow: 'bg-rose-300/40',
  },
};

const reportSteps = [
  {
    icon: Smile,
    color: 'blue' as Accent,
    title: 'AI 마음 열기',
    time: '5분',
    desc: "AI 아바타 '소예'와 짧은 정서 인사를 나누며 표정과 불안도를 체크해요.",
  },
  {
    icon: Film,
    color: 'violet' as Accent,
    title: '스토리텔링',
    time: '10분',
    desc: '인터랙티브 영상으로 주제를 시청하며 활동에 몰입해요.',
  },
  {
    icon: Activity,
    color: 'emerald' as Accent,
    title: '신체활동',
    time: '20분',
    desc: '발레·댄스 신체활동으로 소근육과 균형감각을 길러요.',
  },
  {
    icon: Palette,
    color: 'amber' as Accent,
    title: '워크북 미술활동',
    time: '10분',
    desc: 'HTP 워크북 활동과 DIY 키트 제작으로 성취감을 느껴요.',
  },
  {
    icon: FileText,
    color: 'rose' as Accent,
    title: '마음 닫기',
    time: '5분',
    desc: '활동을 마무리하고 데이터를 기록해 정서 리포트로 남겨요.',
  },
];

const aiAccuracyStats = [
  { icon: Smile, color: 'blue' as Accent, title: '표정·감정 분석', value: 95 },
  { icon: Activity, color: 'violet' as Accent, title: '동작·포즈 분석', value: 95 },
  { icon: Palette, color: 'emerald' as Accent, title: '작품 특징 분석', value: 98 },
  { icon: LineChart, color: 'amber' as Accent, title: '성장 곡선 분석', value: 92 },
];

const onboardingSteps = [
  { title: '상담 신청', desc: '기관 규모·목적에 맞는 패키지 추천 (무료)' },
  { title: '파일럿 운영', desc: '4주 체험 프로그램 제공' },
  { title: '정식 계약', desc: '맞춤 커리큘럼 + 전담 매니저 배정' },
];

const coreValues = [
  {
    icon: LineChart,
    color: 'blue' as Accent,
    title: '데이터 기반 개인화 지도',
    desc: 'AI 분석으로 개별 성장 패턴을 파악하고 맞춤형 학습 목표를 수립해요.',
    stat: '94%',
    statLabel: '분석 정확도',
  },
  {
    icon: Gauge,
    color: 'violet' as Accent,
    title: '교사 업무 경감',
    desc: '자동화된 관리 시스템으로 기록·평가 업무 시간을 크게 줄여줘요.',
    stat: '60%',
    statLabel: '업무 시간 절약',
  },
  {
    icon: HeartHandshake,
    color: 'emerald' as Accent,
    title: '학부모 신뢰 증대',
    desc: '투명한 성장 공유로 학부모와의 신뢰를 쌓고 실시간으로 소통해요.',
    stat: '4.8/5',
    statLabel: '학부모 만족도',
  },
];

const trustBadges = [
  {
    icon: ShieldCheck,
    color: 'blue' as Accent,
    title: '강사 신원 검증',
    desc: '전 강사 성범죄·아동학대 경력 조회 완료',
  },
  {
    icon: Lock,
    color: 'violet' as Accent,
    title: '철저한 개인정보 보호',
    desc: '아동 활동 데이터는 암호화되어 안전하게 관리돼요',
  },
  {
    icon: Award,
    color: 'emerald' as Accent,
    title: '인증 기업',
    desc: '벤처기업 인증을 받은 신뢰할 수 있는 교육 기업',
  },
  {
    icon: Building2,
    color: 'amber' as Accent,
    title: '기관 협력 네트워크',
    desc: '교육기관 및 대학과의 협력으로 검증된 커리큘럼',
  },
];

const galleryPhotos = [
  { src: '/images/class-ballet.jpg', title: '발레 신체활동', desc: '균형감각과 협응력을 기르는 바가노바 기반 수업' },
  { src: '/images/class-art.jpg', title: '워크북 미술활동', desc: '스토리텔링과 연결된 표현·창의 활동' },
  { src: '/images/class-yoga.jpg', title: '요가·균형 훈련', desc: '소근육과 신체조절 능력을 키워요' },
  { src: '/images/class-experience.jpg', title: '체험·스토리텔링', desc: '인터랙티브 영상으로 몰입하는 도입 활동' },
];

const testimonial = {
  quote:
    '아이가 수업을 정말 기대해요. 매달 받는 성장 리포트로 우리 아이의 변화를 구체적으로 알 수 있어서 더 믿음이 가요.',
  author: '○○유치원 원장',
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inquiryState, formAction, pending] = useActionState(submitInquiry, initialInquiryState);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <nav
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/70 bg-white/70 shadow-lg shadow-slate-900/5'
            : 'border-white/40 bg-white/40'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center">
            <Image
              src="/images/logo-horizontal.png"
              alt="소예키즈"
              width={170}
              height={40}
              priority
              className="h-9 w-auto"
            />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                </a>
              )
            )}
          </div>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-b from-blue-600 to-blue-800 px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30"
            >
              기관 도입 상담
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-slate-700 md:hidden"
            aria-label="메뉴 열기"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
            >
              <div className="flex flex-col gap-4 px-6 py-4">
                {navLinks.map((link) =>
                  link.href.startsWith('/') ? (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold text-slate-600 hover:text-blue-600"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold text-slate-600 hover:text-blue-600"
                    >
                      {link.label}
                    </a>
                  )
                )}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-gradient-to-b from-blue-600 to-blue-800 px-6 py-2.5 text-center text-sm font-bold text-white"
                >
                  기관 도입 상담
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <Hero />

      <ProductsSection />

      {/* 실제 수업 현장 갤러리 */}
      <section className="relative overflow-hidden bg-slate-950 py-24">
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-blue-200 backdrop-blur-xl"
            >
              <Camera size={16} /> 실제 수업 현장
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl font-black tracking-tight text-white md:text-4xl">
              화면 너머, 진짜 아이들의 성장이 있어요
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-slate-400">
              밸런스·아트케어·스마트 아트&amp;플레이 수업이 실제로 진행되는 모습이에요.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-2 gap-4 md:grid-cols-4"
          >
            {galleryPhotos.map((photo) => (
              <motion.div
                key={photo.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 shadow-xl shadow-black/30"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-bold text-white">{photo.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{photo.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI 성장 리포트 작동 방식 */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-24">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-xl"
            >
              <Brain size={16} /> AI 성장 리포트
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
            >
              50분 수업 한 번이 데이터가 되고,
              <br />
              데이터는 리포트가 됩니다
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-slate-500">
              AI 소예가 리딩하는 5단계 수업 흐름으로, 현장의 작은 기록이 모여
              우리 아이만의 성장 곡선을 그려냅니다.
            </motion.p>
          </motion.div>

          {/* 5-step process (50분) */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
          >
            {reportSteps.map((step, i) => {
              const accent = accentStyles[step.color];
              return (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="relative rounded-3xl border border-white/60 bg-white/70 p-8 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-shadow hover:shadow-xl"
                >
                  <span className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white shadow-md">
                    {i + 1}
                  </span>
                  <span className={`absolute -top-3 right-6 rounded-full px-2.5 py-1 text-xs font-bold ${accent.chip}`}>
                    {step.time}
                  </span>
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconBg}`}>
                    <step.icon size={24} className={accent.icon} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* AI 분석 정확도 */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-16 text-center text-sm font-bold text-slate-400"
          >
            AI 분석 정확도
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {aiAccuracyStats.map((stat) => {
              const accent = accentStyles[stat.color];
              return (
                <motion.div
                  key={stat.title}
                  variants={fadeUp}
                  className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-5 py-4 shadow-md shadow-slate-900/5 backdrop-blur-xl"
                >
                  <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl ${accent.iconBg}`}>
                    <stat.icon size={22} className={accent.icon} />
                  </span>
                  <div>
                    <p className="text-base font-black text-slate-900">
                      <Counter value={stat.value} suffix="%" />
                    </p>
                    <span className="text-xs font-semibold text-slate-500">{stat.title}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 핵심 가치 / 차별화 */}
      <section className="relative overflow-hidden px-6 py-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-xl"
            >
              <Award size={16} /> 핵심 가치 / 차별화
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
            >
              데이터 기반 개인화 지도, 교사 업무 경감,
              <br />
              학부모 신뢰 증대를 동시에
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-6 md:grid-cols-3"
          >
            {coreValues.map((value) => {
              const accent = accentStyles[value.color];
              return (
                <motion.div
                  key={value.title}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-shadow hover:shadow-xl"
                >
                  <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconBg}`}>
                    <value.icon size={24} className={accent.icon} />
                  </div>
                  <h3 className="font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{value.desc}</p>
                  <p className={`mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold ${accent.chip}`}>
                    {value.stat} {value.statLabel}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 신뢰 섹션 */}
      <section className="relative overflow-hidden bg-slate-50/60 px-6 py-24">
        <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-xl"
            >
              <ShieldCheck size={16} /> 신뢰와 안전
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
            >
              안전과 신뢰를 최우선으로 합니다
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-slate-500">
              검증된 강사진과 인증된 기업 역량으로 우리 아이를 만납니다.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trustBadges.map((badge) => {
              const accent = accentStyles[badge.color];
              return (
                <motion.div
                  key={badge.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-shadow hover:shadow-xl"
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconBg}`}>
                    <badge.icon size={24} className={accent.icon} />
                  </div>
                  <h3 className="font-bold text-slate-900">{badge.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{badge.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mx-auto mt-12 max-w-2xl rounded-3xl border border-white/60 bg-white/60 p-8 text-center shadow-lg shadow-slate-900/5 backdrop-blur-xl"
          >
            <Quote className="mx-auto mb-4 text-blue-300" size={32} />
            <p className="text-lg font-medium leading-relaxed text-slate-700">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <div className="mt-4 flex items-center justify-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-2 text-sm font-bold text-slate-500">{testimonial.author}</p>
          </motion.div>
        </div>
      </section>

      <PricingTable />

      {/* 도입 문의 CTA */}
      <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 py-20">
        <div className="pointer-events-none absolute -top-20 left-10 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="relative mx-auto max-w-2xl px-6 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-black tracking-tight text-white md:text-4xl"
          >
            지금 바로, 우리 기관에 맞는
            <br />
            플랜을 상담받아보세요
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-lg text-blue-100">
            전문 컨설턴트가 기관 규모와 운영 형태에 맞는 최적의 플랜을 안내해드립니다.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 grid gap-4 text-left sm:grid-cols-3"
          >
            {onboardingSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/25 bg-white/10 p-4 shadow-lg shadow-blue-950/20 backdrop-blur-xl transition-colors hover:bg-white/15"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-700">
                  {i + 1}
                </span>
                <p className="mt-2 text-sm font-bold text-white">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-blue-100">{step.desc}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 rounded-3xl border border-white/40 bg-white/90 p-6 text-left shadow-2xl shadow-blue-950/30 backdrop-blur-2xl sm:p-8"
          >
            {inquiryState.status === 'success' ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <CheckCircle2 className="text-blue-600" size={40} />
                <p className="font-bold text-slate-800">{inquiryState.message}</p>
              </div>
            ) : (
              <form action={formAction} className="space-y-4">
                <input
                  type="text"
                  name="company_site"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                />
                <div>
                  <label
                    htmlFor="institutionName"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    기관명 *
                  </label>
                  <input
                    id="institutionName"
                    name="institutionName"
                    required
                    placeholder="OO유치원"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      담당자명 *
                    </label>
                    <input
                      id="contactName"
                      name="contactName"
                      required
                      placeholder="홍길동"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      연락처 *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    문의 내용
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="궁금하신 점을 남겨주세요"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>

                {inquiryState.status === 'error' && (
                  <p className="text-sm font-semibold text-red-500">{inquiryState.message}</p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-blue-600 to-blue-800 px-6 py-3.5 font-bold text-white shadow-md shadow-blue-900/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-900/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {pending ? '신청 중...' : '도입 상담 신청하기'}
                  {!pending && <ArrowRight size={18} />}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Image
                src="/images/logo-stacked.png"
                alt="소예키즈"
                width={200}
                height={200}
                className="h-14 w-auto"
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                놀이, 예술, AI 분석이 결합된 유치원 대상 예술교육 솔루션
              </p>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold text-white">바로가기</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="/products" className="hover:text-white">상품 소개서</Link></li>
                <li><Link href="/features" className="hover:text-white">기능 소개</Link></li>
                <li><Link href="/about" className="hover:text-white">서비스 소개</Link></li>
                <li><Link href="/pricing" className="hover:text-white">가격 안내</Link></li>
                <li><Link href="/admin" className="hover:text-white">AI 분석 구조</Link></li>
                <li><a href="#contact" className="hover:text-white">도입 문의</a></li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold text-white">상품</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#products" className="hover:text-white">밸런스팩</a></li>
                <li><a href="#products" className="hover:text-white">아트케어팩</a></li>
                <li><a href="#products" className="hover:text-white">스마트 아트&플레이</a></li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold text-white">고객지원</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">이용약관</a></li>
                <li><a href="#" className="hover:text-white">개인정보처리방침</a></li>
                <li><a href="#contact" className="hover:text-white">문의하기</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 SOYESKIDS. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:soyes2013@gmail.com"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-xl transition-colors hover:bg-white/10 hover:text-white"
              >
                <Mail size={14} /> soyes2013@gmail.com
              </a>
              <a
                href="tel:02-303-4420"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-xl transition-colors hover:bg-white/10 hover:text-white"
              >
                <Phone size={14} /> 02-303-4420
              </a>
              <a
                href="https://www.soyes.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-xl transition-colors hover:bg-white/10 hover:text-white"
              >
                <Globe size={14} /> soyes.kr
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
