'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { Counter } from '@/components/Counter';
import { TrendChart } from '@/components/TrendChart';
import {
  ArrowLeft,
  Sparkles,
  Brain,
  Activity,
  BarChart3,
  Users,
  TrendingUp,
  FileText,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  ClipboardList,
  Palette,
  PersonStanding,
  BookOpen,
  Images,
  Megaphone,
  MessageCircle,
  Settings,
  Star,
} from 'lucide-react';

const sidebarNav = [
  { icon: <LayoutDashboard size={18} />, label: '대시보드', href: '/dashboard', active: true },
  { icon: <ClipboardList size={18} />, label: '오늘의 활동' },
  { icon: <Palette size={18} />, label: '미술활동' },
  { icon: <PersonStanding size={18} />, label: '신체활동' },
  { icon: <BookOpen size={18} />, label: '알림장' },
  { icon: <Images size={18} />, label: '앨범' },
  { icon: <Megaphone size={18} />, label: '공지사항' },
  { icon: <MessageCircle size={18} />, label: '상담' },
  { icon: <Settings size={18} />, label: '설정' },
];

const trendLabels = ['1주', '2주', '3주', '4주', '5주', '6주', '7주', '8주'];

const trendSeries = [
  { label: '창의성', color: '#2563eb', values: [72, 75, 78, 80, 83, 85, 88, 91] },
  { label: '표현력', color: '#0ea5e9', values: [74, 77, 80, 83, 86, 89, 91, 93] },
  { label: '참여도', color: '#7c3aed', values: [68, 71, 74, 77, 80, 83, 86, 88] },
  { label: '집중력', color: '#d97706', values: [65, 68, 71, 74, 77, 80, 83, 85] },
  { label: '신체성장', color: '#059669', values: [70, 73, 76, 79, 82, 85, 88, 90] },
];

const todayActivities = [
  {
    image: '/images/class-art.jpg',
    tag: '미술활동',
    title: '색 혼합 물감놀이',
    desc: '빨강, 노랑, 파랑을 섞어 다양한 색을 만들어 표현하며 창의성을 길러요.',
    icon: <Palette size={14} />,
  },
  {
    image: '/images/class-ballet.jpg',
    tag: '신체활동',
    title: '균형감각 놀이',
    desc: '여러 가지 도구를 이용해 균형을 잡으며 친구들과 즐겁게 신체활동을 해요.',
    icon: <Activity size={14} />,
  },
];

const weekSummary = [
  { icon: <CalendarDays size={18} className="text-blue-600" />, label: '출석일', value: '5일 / 5일' },
  { icon: <Palette size={18} className="text-violet-600" />, label: '미술활동', value: '3회' },
  { icon: <Activity size={18} className="text-emerald-600" />, label: '신체활동', value: '3회' },
  { icon: <Star size={18} className="text-amber-500" />, label: '가장 좋아한 활동', value: '색 혼합 물감놀이' },
];

const recentRecords = [
  { image: '/images/class-art.jpg', date: '6.19(금)', label: '미술활동' },
  { image: '/images/class-ballet.jpg', date: '6.18(목)', label: '신체활동' },
  { image: '/images/class-yoga.jpg', date: '6.16(화)', label: '신체활동' },
  { image: '/images/class-experience.jpg', date: '6.15(월)', label: '체험활동' },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const kpis = [
  { icon: <Users size={20} className="text-blue-600" />, label: '참여 아동 수', value: 128, suffix: '명' },
  { icon: <Activity size={20} className="text-blue-600" />, label: '이번 달 진행 활동', value: 342, suffix: '회' },
  { icon: <TrendingUp size={20} className="text-blue-600" />, label: '평균 성장 지수', value: 12, prefix: '+', suffix: '%' },
  { icon: <FileText size={20} className="text-blue-600" />, label: '발행된 AI 리포트', value: 128, suffix: '건' },
];

const classGrowth = [
  { label: '창의성', value: 91, color: 'from-blue-400 to-blue-700' },
  { label: '표현력', value: 93, color: 'from-sky-400 to-blue-600' },
  { label: '참여도', value: 88, color: 'from-indigo-400 to-indigo-700' },
  { label: '집중력', value: 85, color: 'from-blue-300 to-indigo-600' },
  { label: '신체성장', value: 90, color: 'from-blue-400 to-indigo-700' },
];

type Child = {
  initial: string;
  name: string;
  group: string;
  comment: string;
  stats: { label: string; value: number }[];
};

const children: Child[] = [
  {
    initial: '서',
    name: '이서윤',
    group: '햇살반',
    comment: "'표현력' 영역에서 눈에 띄게 성장했어요. 협동 놀이를 추천해요.",
    stats: [
      { label: '창의성', value: 92 },
      { label: '표현력', value: 96 },
      { label: '참여도', value: 88 },
      { label: '집중력', value: 85 },
      { label: '신체성장', value: 90 },
    ],
  },
  {
    initial: '준',
    name: '이준서',
    group: '햇살반',
    comment: "표현 활동에 자신감이 늘었어요. 친구와의 협업 활동이 도움이 될 것 같아요.",
    stats: [
      { label: '창의성', value: 88 },
      { label: '표현력', value: 80 },
      { label: '참여도', value: 94 },
      { label: '집중력', value: 82 },
      { label: '신체성장', value: 86 },
    ],
  },
  {
    initial: '하',
    name: '박하은',
    group: '별빛반',
    comment: '꾸준한 참여로 참여도 영역이 안정적으로 성장하고 있어요.',
    stats: [
      { label: '창의성', value: 90 },
      { label: '표현력', value: 84 },
      { label: '참여도', value: 95 },
      { label: '집중력', value: 89 },
      { label: '신체성장', value: 87 },
    ],
  },
];

export default function DashboardPreview() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-60 flex-none border-r border-slate-100 bg-white p-5 lg:block">
        <Link href="/" className="mb-8 flex flex-col gap-1 px-1">
          <Image src="/images/logo-horizontal.png" alt="소예키즈" width={140} height={32} className="h-6 w-auto" />
          <span className="text-xs font-bold text-slate-400">기관 운영 대시보드</span>
        </Link>
        <nav className="space-y-1">
          {sidebarNav.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  item.active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {item.icon} {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className="flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-400"
              >
                {item.icon} {item.label}
              </span>
            ),
          )}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        {/* Top bar */}
        <div className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-100 bg-white/80 px-6 py-4 backdrop-blur-md">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={18} /> 메인으로
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden text-sm font-semibold text-slate-500 hover:text-blue-600 sm:block"
            >
              AI 분석 구조 자세히 보기
            </Link>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
              미리보기 데모
            </span>
          </div>
        </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Page header */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-1 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Brain size={16} /> AI 성장 리포트
            </p>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">
              2026년 6월 · 햇살유치원 대시보드
            </h1>
          </motion.div>
          <motion.button
            variants={fadeUp}
            type="button"
            className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600"
          >
            <CalendarDays size={16} /> 2026년 6월 <ChevronDown size={16} />
          </motion.button>
        </motion.div>

        {/* KPI cards */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {kpis.map((kpi) => (
            <motion.div
              key={kpi.label}
              variants={fadeUp}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-0.5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100">
                {kpi.icon}
              </div>
              <p className="text-xs font-semibold text-slate-400">{kpi.label}</p>
              <p className="mt-1 text-2xl font-black text-slate-900">
                <Counter value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Class growth + trend */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)] lg:col-span-2"
          >
            <motion.div variants={fadeUp} className="mb-1 flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <TrendingUp size={16} className="text-blue-600" /> 영역별 성장 추이 (8주)
              </p>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                전체 평균 <Counter value={89} suffix="점" />
              </span>
            </motion.div>
            <motion.div variants={fadeUp}>
              <TrendChart series={trendSeries} labels={trendLabels} />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)]"
          >
            <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 text-sm font-bold text-slate-700">
              <BarChart3 size={16} className="text-blue-600" /> 이번 주 영역별 평균
            </motion.p>
            <motion.div variants={stagger} className="space-y-3.5">
              {classGrowth.map((stat, i) => (
                <motion.div key={stat.label} variants={fadeUp}>
                  <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{stat.label}</span>
                    <span className="text-slate-700">
                      <Counter value={stat.value} suffix="%" />
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.value}%` }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r shadow-[0_0_8px_rgba(37,99,235,0.35)] ${stat.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* 오늘의 활동 */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-8 grid gap-6 sm:grid-cols-2"
        >
          {todayActivities.map((activity) => (
            <motion.div
              key={activity.title}
              variants={fadeUp}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)]"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-blue-700 backdrop-blur-sm">
                  {activity.icon} {activity.tag}
                </span>
              </div>
              <div className="p-5">
                <p className="font-bold text-slate-900">{activity.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{activity.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 이번 주 활동 요약 */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {weekSummary.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)]"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-slate-50">
                {item.icon}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-400">{item.label}</p>
                <p className="truncate text-sm font-bold text-slate-800">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI insight banner */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="mb-10 flex gap-4 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-6 text-white shadow-lg shadow-blue-900/20"
        >
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-white/20">
            <Brain size={20} />
          </span>
          <div>
            <p className="text-sm font-bold">AI 아바타 &lsquo;소예&rsquo;의 반 전체 인사이트</p>
            <p className="mt-1 text-sm leading-relaxed text-blue-50">
              햇살반은 지난달 대비 신체표현 영역 성장 폭이 가장 크게 나타났어요. 다음 활동에서는
              사회성 향상을 위한 그룹 협동 놀이를 함께 진행해보는 것을 추천드려요.
            </p>
          </div>
        </motion.div>

        {/* 지난 기록 다시보기 */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-10"
        >
          <motion.p variants={fadeUp} className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-700">
            <Images size={16} className="text-blue-600" /> 지난 기록 다시보기
          </motion.p>
          <motion.div variants={stagger} className="flex gap-4 overflow-x-auto pb-1">
            {recentRecords.map((record) => (
              <motion.div
                key={record.date}
                variants={fadeUp}
                className="group relative h-28 w-28 flex-none overflow-hidden rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)]"
              >
                <Image
                  src={record.image}
                  alt={record.label}
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2">
                  <p className="text-[11px] font-bold text-white">{record.date}</p>
                  <p className="text-[10px] text-slate-200">{record.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Per-child reports */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-4 flex items-center justify-between"
        >
          <motion.h2 variants={fadeUp} className="text-xl font-bold text-slate-900">
            아이별 성장 리포트
          </motion.h2>
          <motion.span variants={fadeUp} className="text-sm text-slate-400">
            총 {children.length}명 표시 중
          </motion.span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {children.map((child) => (
            <motion.div
              key={child.name}
              variants={fadeUp}
              className="flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-8px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(15,23,42,0.06),0_16px_32px_-8px_rgba(30,64,175,0.15)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200 font-bold text-blue-700">
                  {child.initial}
                </span>
                <div>
                  <p className="font-bold text-slate-900">{child.name}</p>
                  <p className="text-xs text-slate-400">{child.group}</p>
                </div>
              </div>

              <div className="space-y-3">
                {child.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                      <span>{stat.label}</span>
                      <span className="font-semibold text-slate-700">
                        <Counter value={stat.value} suffix="%" />
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-700"
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex-1 rounded-xl bg-blue-50 p-3 text-xs leading-relaxed text-slate-600">
                <span className="mb-1 flex items-center gap-1 font-bold text-blue-700">
                  <Sparkles size={12} /> AI 소예 코멘트
                </span>
                {child.comment}
              </div>

              <a
                href="#"
                className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                리포트 자세히 보기 <ChevronRight size={14} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
      </main>
    </div>
  );
}
