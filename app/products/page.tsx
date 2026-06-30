'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Scale,
  HeartHandshake,
  Brain,
  Palette,
  PersonStanding,
  Puzzle,
  BookOpen,
  MessageCircle,
  QrCode,
  Layers,
  Users,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

type Accent = 'sky' | 'rose' | 'indigo';

const accentStyles: Record<
  Accent,
  {
    badge: string;
    iconWrap: string;
    icon: string;
    blob: string;
    bar: string;
    cta: string;
    chip: string;
    pill: string;
  }
> = {
  sky: {
    badge: 'bg-gradient-to-r from-sky-500 to-blue-600 shadow-sky-900/20',
    iconWrap: 'bg-gradient-to-br from-sky-50 to-blue-100 ring-sky-100',
    icon: 'text-sky-600',
    blob: 'bg-sky-200/30',
    bar: 'bg-gradient-to-r from-sky-400 to-blue-600',
    cta: 'bg-gradient-to-r from-sky-600 to-blue-700 shadow-sky-900/25',
    chip: 'bg-sky-50 text-sky-700',
    pill: 'border-sky-200 bg-sky-50/80 text-sky-700',
  },
  rose: {
    badge: 'bg-gradient-to-r from-rose-500 to-pink-600 shadow-rose-900/20',
    iconWrap: 'bg-gradient-to-br from-rose-50 to-pink-100 ring-rose-100',
    icon: 'text-rose-600',
    blob: 'bg-rose-200/30',
    bar: 'bg-gradient-to-r from-rose-400 to-pink-600',
    cta: 'bg-gradient-to-r from-rose-600 to-pink-700 shadow-rose-900/25',
    chip: 'bg-rose-50 text-rose-700',
    pill: 'border-rose-200 bg-rose-50/80 text-rose-700',
  },
  indigo: {
    badge: 'bg-gradient-to-r from-indigo-600 to-blue-800 shadow-indigo-900/20',
    iconWrap: 'bg-gradient-to-br from-indigo-50 to-indigo-100 ring-indigo-100',
    icon: 'text-indigo-600',
    blob: 'bg-indigo-200/30',
    bar: 'bg-gradient-to-r from-indigo-500 to-blue-700',
    cta: 'bg-gradient-to-r from-indigo-600 to-blue-800 shadow-indigo-900/25',
    chip: 'bg-indigo-50 text-indigo-700',
    pill: 'border-indigo-200 bg-indigo-50/80 text-indigo-700',
  },
};

type Pack = {
  id: string;
  accent: Accent;
  icon: LucideIcon;
  name: string;
  englishName: string;
  badge: string;
  tagline: string;
  heroImage: string;
  galleryImages: [string, string];
  purposeTitle: string;
  purposeBars: { label: string; value: number }[];
  info: { label: string; value: string }[];
  composition: { label: string; value: number }[];
  provisions: { icon: LucideIcon; title: string; desc: string }[];
  process: { step: number; title: string; desc: string; tags: string[] }[];
  analysis: { label: string; desc: string; value: number }[];
  homeConnection: string[];
  stats: { label: string; value: string }[];
};

const packs: Pack[] = [
  {
    id: 'balance-pack',
    accent: 'sky',
    icon: Scale,
    name: '밸런스팩',
    englishName: 'Balance Pack',
    badge: '입문형',
    tagline: '8주 단기 집중형, 신체+미술 융합으로 균형·협응력을 키우는 입문 프로그램',
    heroImage: '/images/class-ballet.jpg',
    galleryImages: ['/images/class-yoga.jpg', '/images/class-ballet-2.jpg'],
    purposeTitle: '정서 발달 + 신체 발달 통합',
    purposeBars: [
      { label: '정서 안정', value: 90 },
      { label: '균형감 향상', value: 85 },
    ],
    info: [
      { label: '대상 연령', value: '4~6세' },
      { label: '프로그램 기간', value: '8주 (체험형)' },
      { label: '수업 시간', value: '주 1회 50분' },
      { label: '수업 인원', value: '6~8명' },
    ],
    composition: [
      { label: '신체 활동', value: 50 },
      { label: '미술 활동', value: 30 },
      { label: '키트 활동', value: 20 },
    ],
    provisions: [
      { icon: BookOpen, title: '스마트 워크북', desc: '8주분 활동지 1권' },
      { icon: Palette, title: 'DIY 아트 키트', desc: '주제별 미술 재료' },
      { icon: MessageCircle, title: '전용 APP', desc: "AI 아바타 '소예'와의 대화" },
      { icon: PersonStanding, title: '신체활동 (발레·댄스)', desc: '전문 강사와 함께하는 소근육 발달' },
    ],
    process: [
      { step: 1, title: 'AI 마음 열기', desc: "AI 아바타 '소예'와 함께하는 짧은 정서 인사", tags: ['표정 진단', '불안 체크'] },
      { step: 2, title: '스토리텔링', desc: '인터랙티브 영상으로 오늘의 주제 시청', tags: ['계절·도형·창의성', '몰입 유도'] },
      { step: 3, title: '신체활동', desc: '발레·댄스로 소근육 발달', tags: ['발레/댄스', '소근육 발달'] },
      { step: 4, title: '워크북 미술 활동', desc: '워크북 그리기 + DIY 키트 제작', tags: ['미술 치료 기법', '성취감 고취'] },
      { step: 5, title: '마음 닫기', desc: '활동 마무리 + 데이터 기록', tags: ['정서 리포트', '활동 기록'] },
    ],
    analysis: [
      { label: '표정 분석', desc: '정서 상태 및 감정 인식', value: 95 },
      { label: '미술 작품 데이터', desc: '그림의 색채·선·형태로 정서 체크', value: 88 },
      { label: '성장 추적', desc: '신체 활동량 측정', value: 92 },
    ],
    homeConnection: ['8주 종료 후 정서 리포트 제공', '가정 미션 QR 코드 제공', '부모 가이드북 제공', '성장 데이터 시각화'],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '2.5x' },
    ],
  },
  {
    id: 'art-care-pack',
    accent: 'rose',
    icon: HeartHandshake,
    name: '아트케어팩',
    englishName: 'Art Care Pack',
    badge: '인기',
    tagline: '16주(밸런스팩 포함), 미술치료 기반으로 정서 안정과 자기표현을 집중 케어',
    heroImage: '/images/class-art.jpg',
    galleryImages: ['/images/class-art-2.jpg', '/images/class-art-3.jpg'],
    purposeTitle: '정서 안정 · 자기표현 · 회복탄력성',
    purposeBars: [
      { label: '정서 안정', value: 95 },
      { label: '자기표현', value: 92 },
      { label: '회복탄력성', value: 88 },
    ],
    info: [
      { label: '대상 연령', value: '4~8세' },
      { label: '프로그램 기간', value: '16주 (밸런스팩 포함)' },
      { label: '수업 시간', value: '주 1회 50분' },
      { label: '수업 인원', value: '4~6명' },
    ],
    composition: [
      { label: '미술 활동', value: 70 },
      { label: '키트 활동', value: 30 },
    ],
    provisions: [
      { icon: BookOpen, title: '치료 기반 워크북', desc: '주차별 미술심리 활동지' },
      { icon: Palette, title: '감정 스티커·컬러칩', desc: '정서 표현용 미술 재료' },
      { icon: Sparkles, title: '정서 인사이트 리포트', desc: '작품 해석을 포함한 AI 분석' },
      { icon: Users, title: '부모 가이드북', desc: '가정 연계 활동 안내' },
    ],
    process: [
      { step: 1, title: '튜닝', desc: '감정 체크 · 라벨링', tags: ['10분'] },
      { step: 2, title: '활동', desc: 'HTP 그리기 · 감정 색 지도 · 감각 콜라주', tags: ['35분'] },
      { step: 3, title: '기록', desc: '작품 촬영 · 아동 서술', tags: ['10분'] },
      { step: 4, title: '피드백', desc: '반영 · 요약 · 가정 연계', tags: ['5분'] },
    ],
    analysis: [
      { label: '표정 분석', desc: '감정 상태 및 참여도 측정', value: 55 },
      { label: '색·형태 패턴', desc: '작품의 색상 및 형태 분석', value: 88 },
      { label: '창의성 평가', desc: '독창성 및 완결성 분석', value: 92 },
    ],
    homeConnection: ['가정 미션 QR 코드 제공', '부모 가이드북 제공', '주간 활동 리포트 공유', '성장 데이터 시각화'],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '2.5x' },
    ],
  },
  {
    id: 'smart-art-play',
    accent: 'indigo',
    icon: Brain,
    name: '스마트 아트&플레이',
    englishName: 'Smart Art & Play',
    badge: '통합형',
    tagline: '24주 한 학기(아트케어팩 포함), AI가 분석하는 전인 통합 성장 리포트',
    heroImage: '/images/class-experience.jpg',
    galleryImages: ['/images/class-yoga-2.jpg', '/images/class-ballet-2.jpg'],
    purposeTitle: '전인 통합 · 맞춤 학습 · 데이터 기반 개인화',
    purposeBars: [
      { label: '미술+신체+키트 통합', value: 100 },
      { label: '데이터 기반 개인화', value: 95 },
      { label: '교사 행정 경감', value: 90 },
    ],
    info: [
      { label: '대상 연령', value: '4~8세' },
      { label: '프로그램 기간', value: '24주 한 학기 (아트케어팩 포함)' },
      { label: '수업 시간', value: '주 1회 50분' },
      { label: '수업 인원', value: '6~15명' },
    ],
    composition: [
      { label: '미술 활동', value: 40 },
      { label: '신체 활동', value: 40 },
      { label: '키트 활동', value: 20 },
    ],
    provisions: [
      { icon: Layers, title: '학기별 통합 키트', desc: '계절 테마 4종 구성' },
      { icon: QrCode, title: 'QR 연계 VOD·애니메이션', desc: '워크북과 연동되는 영상 콘텐츠' },
      { icon: Sparkles, title: '통합 대시보드', desc: '실시간 성장 데이터 + 알림' },
      { icon: BookOpen, title: '종합 성장 리포트', desc: '주간·월간·학기말 리포트' },
    ],
    process: [
      { step: 1, title: '튜닝', desc: "AI 캐릭터와의 대화에서 표정 분석과 상태 체크", tags: ['15분'] },
      { step: 2, title: '활동', desc: '미술·신체·키트 융합 예체능 활동 진행', tags: ['30분'] },
      { step: 3, title: '기록', desc: '활동지·사진 업로드, 데이터 자동 수집', tags: ['10분'] },
      { step: 4, title: '피드백', desc: '통합 성장 리포트 자동 생성, 교사·학부모 공유', tags: ['통합 리포트', '학부모 공유'] },
    ],
    analysis: [
      { label: '작품 분석', desc: '색·형태·독창성 패턴 분석', value: 98 },
      { label: '모션 분석', desc: '동작 포즈 추정 및 균형 분석', value: 95 },
      { label: '성장 곡선', desc: '문제해결 능력 및 몰입도 추적', value: 92 },
    ],
    homeConnection: ['실시간 성장 데이터 대시보드', 'AI 기반 개인화 추천', '학부모 연계 시스템', '교사 행정 자동화'],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '3.2x' },
    ],
  },
];

function StatBar({ label, value, barClass }: { label: string; value: number; barClass: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-600">
        <span>{label}</span>
        <span className="text-slate-900">{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${barClass}`}
        />
      </div>
    </div>
  );
}

const processGridCols: Record<number, string> = {
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-2 lg:grid-cols-5',
};

function PackSection({ pack, index }: { pack: Pack; index: number }) {
  const a = accentStyles[pack.accent];
  const Icon = pack.icon;

  return (
    <section
      id={pack.id}
      className={`relative scroll-mt-24 overflow-hidden px-6 py-20 ${
        index % 2 === 1 ? 'bg-slate-50/60' : ''
      }`}
    >
      <div className={`pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full blur-3xl ${a.blob}`} />
      <div className={`pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full blur-3xl ${a.blob}`} />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="relative mx-auto max-w-6xl"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className={`flex h-14 w-14 flex-none items-center justify-center rounded-2xl shadow-sm ring-1 ${a.iconWrap}`}>
              <Icon size={28} className={a.icon} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">{pack.name}</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm ${a.badge}`}>
                  {pack.badge}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-400">{pack.englishName}</p>
              <p className="mt-2 max-w-xl text-slate-500">{pack.tagline}</p>
            </div>
          </div>

          <div className="flex gap-6 rounded-2xl border border-white/60 bg-white/70 px-6 py-4 shadow-sm backdrop-blur-xl">
            {pack.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg font-black text-slate-900">{stat.value}</p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-3">
          <div className="relative col-span-2 h-72 overflow-hidden rounded-3xl shadow-md md:h-80">
            <Image
              src={pack.heroImage}
              alt={`${pack.name} 수업 현장`}
              fill
              sizes="(min-width: 768px) 60vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-rows-2 gap-3">
            {pack.galleryImages.map((src) => (
              <div key={src} className="relative h-[8.5rem] overflow-hidden rounded-2xl shadow-md md:h-[9.5rem]">
                <Image src={src} alt={`${pack.name} 활동 사진`} fill sizes="30vw" className="object-cover" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Purpose + Info + Composition */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <motion.div variants={fadeUp} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <p className="text-sm font-bold text-slate-900">핵심 목적</p>
            <p className="mt-1 text-xs text-slate-400">{pack.purposeTitle}</p>
            <div className="mt-5 space-y-4">
              {pack.purposeBars.map((bar) => (
                <StatBar key={bar.label} label={bar.label} value={bar.value} barClass={a.bar} />
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <p className="text-sm font-bold text-slate-900">대상 / 운영</p>
            <dl className="mt-5 space-y-3.5">
              {pack.info.map((item) => (
                <div key={item.label} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <dt className="text-sm text-slate-500">{item.label}</dt>
                  <dd className="text-sm font-bold text-slate-800">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <p className="text-sm font-bold text-slate-900">활동 구성 비중</p>
            <div className="mt-5 space-y-4">
              {pack.composition.map((bar) => (
                <StatBar key={bar.label} label={bar.label} value={bar.value} barClass={a.bar} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Provisions */}
        <motion.div variants={fadeUp} className="mt-6">
          <p className="mb-4 text-sm font-bold text-slate-900">제공물 (프로그램 구성 및 자료)</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pack.provisions.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${a.chip}`}>
                  <item.icon size={18} />
                </span>
                <p className="mt-3 text-sm font-bold text-slate-800">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div variants={fadeUp} className="mt-6">
          <p className="mb-4 text-sm font-bold text-slate-900">수업 프로세스</p>
          <div className={`grid gap-4 ${processGridCols[pack.process.length] ?? 'sm:grid-cols-2 lg:grid-cols-4'}`}>
            {pack.process.map((step) => (
              <div key={step.step} className="relative rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-black text-white shadow-sm ${a.badge}`}>
                  {step.step}
                </span>
                <p className="mt-3 text-sm font-bold text-slate-800">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{step.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {step.tags.map((tag) => (
                    <span key={tag} className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${a.chip}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI analysis + home connection */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <motion.div variants={fadeUp} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <p className="text-sm font-bold text-slate-900">AI 분석 항목</p>
            <div className="mt-5 space-y-5">
              {pack.analysis.map((item) => (
                <div key={item.label}>
                  <StatBar label={item.label} value={item.value} barClass={a.bar} />
                  <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <p className="text-sm font-bold text-slate-900">가정 연계</p>
            <ul className="mt-5 space-y-3">
              {pack.homeConnection.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={18} className={`mt-0.5 flex-none ${a.icon}`} />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#contact-cta"
              className={`mt-6 flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg ${a.cta}`}
            >
              {pack.name} 상담 신청 <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600">
            <ArrowLeft size={18} /> 메인으로
          </Link>
          <div className="flex items-center gap-2.5">
            <Image src="/images/logo-horizontal.png" alt="소예키즈" width={140} height={32} className="h-6 w-auto" />
            <span className="border-l border-slate-200 pl-2.5 text-sm font-bold text-slate-500">상품 소개서</span>
          </div>
          <Link
            href="/#contact"
            className="rounded-full bg-gradient-to-b from-blue-600 to-blue-800 px-5 py-2 text-sm font-bold text-white shadow-sm shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30"
          >
            상담 신청
          </Link>
        </div>
      </div>

      {/* Hero / overview */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white px-6 py-20 text-center">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

        <motion.div initial="hidden" animate="show" variants={stagger} className="relative mx-auto max-w-3xl">
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur-sm"
          >
            <Sparkles size={16} /> 티처블 아트 플레이 상품 소개서
          </motion.span>
          <motion.h1 variants={fadeUp} className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            미술·신체·키트 활동을 AI로 분석해
            <br />
            성장 리포트를 생성하는 스마트 예체능 교육
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            아이의 성장 데이터를 예술로 기록하는 통합 교육 솔루션. 기관 규모와 운영 형태에 맞춰
            3단계 상품 중 하나를 선택하세요.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              <Palette size={16} className="text-sky-600" /> 미술 활동
            </span>
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              <PersonStanding size={16} className="text-rose-600" /> 신체 활동
            </span>
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              <Puzzle size={16} className="text-indigo-600" /> 키트 활동
            </span>
          </motion.div>

          {/* quick nav */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {packs.map((pack) => {
              const a = accentStyles[pack.accent];
              return (
                <a
                  key={pack.id}
                  href={`#${pack.id}`}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 ${a.pill}`}
                >
                  <pack.icon size={16} /> {pack.name} <ChevronRight size={14} />
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Per-pack sections */}
      {packs.map((pack, index) => (
        <PackSection key={pack.id} pack={pack} index={index} />
      ))}

      {/* Closing CTA */}
      <section id="contact-cta" className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-6 py-16 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl font-black text-white md:text-3xl">
            우리 기관에 맞는 상품이 궁금하신가요?
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-md text-blue-100">
            정확한 이용료는 기관 규모와 운영 형태에 따라 맞춤 견적으로 안내드립니다.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-10 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              맞춤 상담 신청하기 <ArrowRight size={20} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 px-10 py-4 font-bold text-white transition hover:bg-white/10"
            >
              플랜별 비교표 보기
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
