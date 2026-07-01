'use client';

import { useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { Counter } from '@/components/Counter';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  BarChart3,
  Brain,
  Activity,
  ShieldCheck,
  Users,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const growthStats = [
  { label: '창의성', value: 87, color: 'from-blue-400 to-blue-600' },
  { label: '표현력', value: 92, color: 'from-sky-400 to-blue-500' },
  { label: '참여도', value: 85, color: 'from-indigo-400 to-indigo-600' },
  { label: '집중력', value: 90, color: 'from-blue-300 to-indigo-600' },
];

const weeklyActivity = [42, 65, 50, 80, 60, 95, 75];

function DashboardPreview() {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), {
    stiffness: 140,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 140,
    damping: 22,
  });
  const glowX = useTransform(mouseX, [0, 1], [0, 100]);
  const glowY = useTransform(mouseY, [0, 1], [0, 100]);
  const glowBackground = useMotionTemplate`radial-gradient(480px circle at ${glowX}% ${glowY}%, rgba(99,102,241,0.14), transparent 65%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <motion.div
      id="dashboard"
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
      className="relative scroll-mt-28"
      style={{ perspective: 1600 }}
    >
      {/* Floating badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-5 right-6 z-20 flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-xs font-bold text-blue-600 shadow-lg shadow-blue-900/10 backdrop-blur-xl"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
        </span>
        AI 분석 완료
      </motion.div>

      {/* Floating characters */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-14 -top-12 z-20 hidden sm:block"
      >
        <Image src="/images/character-cat.png" alt="" width={100} height={120} className="h-28 w-auto drop-shadow-2xl" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="pointer-events-none absolute -bottom-10 -right-12 z-20 hidden sm:block"
      >
        <Image src="/images/character-elephant.png" alt="" width={90} height={100} className="h-24 w-auto drop-shadow-2xl" />
      </motion.div>

      {/* Ambient glow behind card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-blue-300/40 via-indigo-300/25 to-violet-300/20 blur-3xl"
      />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-[0_2px_8px_rgba(15,23,42,0.04),0_24px_64px_rgba(30,64,175,0.16),0_48px_80px_rgba(15,23,42,0.06)] backdrop-blur-2xl"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
          style={{ background: glowBackground }}
        />

        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-100/80 bg-white/50 px-5 py-3.5 backdrop-blur-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-4 text-xs font-semibold text-slate-400 tracking-wide">
            소예키즈 성장 대시보드
          </span>
        </div>

        <div className="relative space-y-5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">이번 달 리포트</p>
              <p className="mt-0.5 font-bold text-slate-800">햇살반 · 이서윤 어린이</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 ring-1 ring-blue-200/60">
              <Activity size={12} /> 활동 중
            </span>
          </div>

          {/* Gauges */}
          <div className="grid grid-cols-2 gap-4">
            {growthStats.map((stat, i) => (
              <div key={stat.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{stat.label}</span>
                  <span className="text-slate-700">
                    <Counter value={stat.value} suffix="%" duration={1.2} />
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.value}%` }}
                    transition={{ duration: 1, delay: 0.4 + i * 0.15, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r shadow-[0_0_6px_rgba(37,99,235,0.35)] ${stat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Weekly activity mini chart */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <BarChart3 size={13} /> 주간 활동 참여도
            </div>
            <div className="flex h-14 items-end gap-1.5 border-b border-slate-100 pb-0.5">
              {weeklyActivity.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${value}%` }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.07, ease: 'easeOut' }}
                  className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-400 via-blue-500 to-indigo-600 shadow-[0_0_8px_rgba(37,99,235,0.3)]"
                />
              ))}
            </div>
          </div>

          {/* AI comment */}
          <div className="flex gap-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4 ring-1 ring-blue-100">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 text-white shadow-md shadow-blue-900/20">
              <Brain size={16} />
            </span>
            <div>
              <p className="text-xs font-bold text-blue-700">AI 아바타 &lsquo;소예&rsquo;의 성장 코멘트</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                이번 달 서윤이는 &lsquo;표현력&rsquo; 영역에서 눈에 띄게
                성장했어요. 다음 활동에서는 친구들과의 협동 놀이를
                추천드려요.
              </p>
            </div>
          </div>

          <a
            href="/dashboard"
            className="flex items-center justify-center gap-1 text-xs font-bold text-blue-600 hover:underline"
          >
            전체 대시보드 보러가기 <ChevronRight size={14} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-[#EAF0FF] via-[#F4F7FF] to-white">
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]"
        style={{
          backgroundImage: 'radial-gradient(circle, #2563eb 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.1,
        }}
      />

      {/* Gradient blobs */}
      <div className="pointer-events-none absolute -top-48 right-0 h-[600px] w-[600px] rounded-full bg-blue-300/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-300/20 blur-[80px]" />
      <div className="pointer-events-none absolute left-1/3 top-16 h-64 w-64 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-32">
        {/* Left: copy */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="text-center lg:text-left"
        >
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700"
          >
            <Sparkles size={14} className="text-blue-500" />
            AI 기반 미술·신체·키트 통합 교육 플랫폼
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-5xl font-black leading-[1.07] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl lg:tracking-tighter"
          >
            아이들의 꿈이
            <br />
            자라나는 시간,
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              데이터로 증명하는 성장
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-slate-500 lg:mx-0"
          >
            미술·신체·키트 활동과 AI 분석이 결합된 소예키즈 솔루션으로 우리 아이의
            창의성과 표현력, 참여도까지 한눈에 확인하세요.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#contact"
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-900 px-8 py-4 font-bold text-white shadow-lg shadow-slate-900/25 transition-all hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/30 sm:w-auto"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">기관 도입 상담 신청</span>
              <ArrowRight size={18} className="relative" />
            </a>
            <a
              href="#dashboard"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-4 font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 hover:shadow-md sm:w-auto"
            >
              대시보드 미리보기
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
              <ShieldCheck size={13} className="text-blue-500" /> 안전한 아동 데이터 관리
            </span>
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
              <Users size={13} className="text-violet-500" /> 검증된 전문 강사진
            </span>
            <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
              <Brain size={13} className="text-emerald-500" /> AI 성장 리포트
            </span>
          </motion.div>
        </motion.div>

        {/* Right: dashboard preview mockup */}
        <DashboardPreview />
      </div>
    </header>
  );
}
