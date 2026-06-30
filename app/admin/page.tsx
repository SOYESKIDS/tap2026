'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { RadarChart } from '@/components/RadarChart';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  Users2,
  Bell,
  Settings,
  Camera,
  Image as ImageIcon,
  Eye,
  Brain,
  Layers,
  Database,
  CalendarDays,
  Gauge,
  Lightbulb,
  MessageCircle,
  Hand,
  Target,
  PersonStanding,
  Info,
} from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const sidebarNav = [
  { icon: <LayoutDashboard size={18} />, label: '대시보드', href: '/dashboard' },
  { icon: <ClipboardList size={18} />, label: '활동관리' },
  { icon: <BarChart3 size={18} />, label: '분석리포트', active: true },
  { icon: <Users2 size={18} />, label: '학부모연계' },
  { icon: <Bell size={18} />, label: '알림' },
  { icon: <Settings size={18} />, label: '설정' },
];

const systemSpecs = [
  { icon: <Layers size={20} className="text-blue-600" />, value: '5', label: '핵심 성장영역' },
  { icon: <Database size={20} className="text-blue-600" />, value: '9', label: 'AI 분석 데이터' },
  { icon: <CalendarDays size={20} className="text-blue-600" />, value: '24', label: '주차 프로그램' },
  { icon: <Gauge size={20} className="text-blue-600" />, value: '100', label: '점수 체계' },
];

const engineInputs = [
  {
    icon: <Camera size={20} className="text-blue-600" />,
    title: 'AI 자동수집',
    desc: '표정, 음성, 신체 정렬, 움직임 영상, 색채 데이터',
  },
  {
    icon: <ImageIcon size={20} className="text-blue-600" />,
    title: '결과물 분석',
    desc: '동작, 작품, 영상, 발표 기록',
  },
  {
    icon: <Eye size={20} className="text-blue-600" />,
    title: '교사 관찰',
    desc: '행동 기록, 체크리스트, 코멘트',
  },
];

const growthAreas = [
  {
    icon: <Lightbulb size={20} className="text-blue-600" />,
    title: '창의성',
    sub: '모방을 넘어 새로운 아이디어·조합·의미 부여',
    weights: [
      { label: '독창 시도', value: 30 },
      { label: '확장성', value: 25 },
      { label: '의미 부여', value: 20 },
      { label: '수정·보완', value: 25 },
    ],
    note: '결과물의 다양도와 독창성으로 "우리 아이의 특별함"을 설명할 수 있어요.',
  },
  {
    icon: <MessageCircle size={20} className="text-blue-600" />,
    title: '표현력',
    sub: '말·표정·몸짓·그림·역할로 생각·감정 전달',
    weights: [
      { label: '언어 표현', value: 30 },
      { label: '표정 표현', value: 20 },
      { label: '신체 표현', value: 25 },
      { label: '작품 설명', value: 25 },
    ],
    note: '말·표정 데이터로 아이의 감정 상태와 의사표현 능력을 구체적으로 파악해요.',
  },
  {
    icon: <Hand size={20} className="text-blue-600" />,
    title: '참여도',
    sub: '자발적 진입·지속·재참여·또래 협력 수준',
    weights: [
      { label: '진입 속도', value: 20 },
      { label: '자발 참여', value: 30 },
      { label: '재참여', value: 20 },
      { label: '상호작용', value: 30 },
    ],
    note: '참여 로그로 아이의 사회성과 협력 능력을 평가해요.',
  },
  {
    icon: <Target size={20} className="text-blue-600" />,
    title: '집중력',
    sub: '주의 유지·순서 수행·마무리 완수 능력',
    weights: [
      { label: '몰입 시간', value: 35 },
      { label: '완수율', value: 30 },
      { label: '재지시 감소', value: 20 },
      { label: '복귀력', value: 15 },
    ],
    note: '몰입 시간으로 아이의 집중력 발달을 확인해요.',
  },
  {
    icon: <PersonStanding size={20} className="text-blue-600" />,
    title: '신체성장',
    sub: '바가노바(Vaganova) 발레 교수법 기반 움직임 성장 지표',
    tags: ['유연성', '균형감각', '근지구력', '리듬감', '공간인지', '표현예술'],
    note: '키·몸무게·유연성 등 실측 데이터로 신체 발달을 객관적으로 추적해요.',
  },
];

const scoreRubric = [
  { range: '90~100점', level: '5점 · 매우우수', desc: '자발성과 안정성이 지속적으로 나타나요' },
  { range: '75~89점', level: '4점 · 우수', desc: '대부분의 상황에서 분명한 성장 행동이 나타나요' },
  { range: '60~74점', level: '3점 · 보통', desc: '기본 수행 가능, 일부 상황에서 지원이 필요해요' },
  { range: '40~59점', level: '2점 · 미흡', desc: '교사 유도 시 제한적으로 수행해요' },
  { range: '0~39점', level: '1점 · 관찰필요', desc: '행동 출현 빈도가 낮아 추가 관찰과 전문가 상담을 권장해요' },
];

const drawingRadar = [
  { label: '정서상태', value: 78 },
  { label: '대인관계', value: 83 },
  { label: '인지명료성', value: 78 },
  { label: '자아상', value: 50 },
  { label: '불안', value: 42 },
];

const physicalRadar = [
  { label: '유연성', value: 92 },
  { label: '표현력', value: 90 },
  { label: '근지구력', value: 92 },
  { label: '균형감각', value: 88 },
  { label: '기초운동', value: 97 },
];

const physicalTrend = [85, 87, 88, 90, 89];

const dataMatrix = [
  { item: '표정 변화', desc: '시작·중간·마무리 구간의 표정 변화, 감정 일치도', result: '감정 얼굴 작품, 발표 영상', areas: ['표현력', '참여도'] },
  { item: '색채 사용', desc: '사용 색의 수, 대비, 감정색 일관성', result: '감정 그림, 포스터', areas: ['창의성', '표현력', '참여도'] },
  { item: '참여 횟수', desc: '손들기, 재료 선택, 활동 진입 빈도', result: '팀 활동 로그, 수업 로그', areas: ['참여도'] },
  { item: '신체 성장', desc: '키, 몸무게, 유연성, 자세 정렬', result: '신체 성장 데이터, 활동 기록', areas: ['참여도', '신체성장'] },
  { item: '움직임 다양성', desc: '동작 종류, 속도·크기·방향의 변화', result: '동물 퍼레이드, 리듬 활동', areas: ['표현력', '창의성', '신체성장'] },
  { item: '몰입 시간', desc: '과제 지속 시간, 작업 집중 구간 길이', result: '미로판, 균형 탑', areas: ['참여도', '집중력'] },
  { item: '친구 상호작용', desc: '이름 부르기, 재료 주고받기, 공동 작업', result: '짝꿍 활동, 팀 게임', areas: ['참여도', '표현력'] },
  { item: '창작 방식 변화', desc: '월별 구성·재료·이야기 방식의 변화', result: '포트폴리오, 전시 라벨', areas: ['창의성', '집중력'] },
];

const monthlyReportItems = [
  { title: '대표 작품 비교', desc: '월초·월말 대표작 비교' },
  { title: '발표영상 비교', desc: '동작 일치, 자신감 추적' },
  { title: '활동 로그 그래프', desc: '참여·몰입·이탈 추이' },
  { title: '교사 코멘트', desc: '행동 근거 중심의 정성 평가' },
];

function AreaTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600">
      {children}
    </span>
  );
}

export default function AdminPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden w-60 flex-none border-r border-slate-100 bg-white p-5 lg:block">
        <Link href="/" className="mb-8 flex flex-col gap-1 px-1">
          <Image src="/images/logo-horizontal.png" alt="소예키즈" width={140} height={32} className="h-6 w-auto" />
          <span className="text-xs font-bold text-slate-400">관리자 콘솔</span>
        </Link>
        <nav className="space-y-1">
          {sidebarNav.map((item) =>
            item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
              >
                {item.icon} {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  item.active ? 'bg-blue-50 text-blue-700' : 'text-slate-400'
                }`}
              >
                {item.icon} {item.label}
              </span>
            )
          )}
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-100 bg-white/80 px-6 py-4 backdrop-blur-md">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={18} /> 대시보드로
          </Link>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
            관리자 미리보기 데모
          </span>
        </div>

        <div className="mx-auto max-w-6xl space-y-14 px-6 py-12">
          {/* Header */}
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="mb-1 flex items-center gap-2 text-sm font-bold text-blue-600">
              <Brain size={16} /> AI 분석 구조
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-3xl font-black tracking-tight text-slate-900">
              주관적 관찰을 넘어, 객관적인 성장의 증거로
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-2 max-w-2xl text-slate-500">
              &ldquo;오늘 즐겁게 참여했습니다&rdquo;가 아니라 &ldquo;참여도가 지난달 대비 15% 향상되었습니다&rdquo;처럼,
              결과물 중심의 누적형 성장 리포트를 설계했어요.
            </motion.p>

            <motion.div variants={stagger} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {systemSpecs.map((spec) => (
                <motion.div
                  key={spec.label}
                  variants={fadeUp}
                  className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm"
                >
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                    {spec.icon}
                  </div>
                  <p className="text-2xl font-black text-slate-900">{spec.value}</p>
                  <p className="text-xs font-semibold text-slate-400">{spec.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 하이브리드 분석 엔진 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-xl font-bold text-slate-900">
              하이브리드 분석 엔진 — AI 기술과 전문가의 시선이 만납니다
            </motion.h2>
            <motion.div variants={stagger} className="mt-6 grid gap-4 sm:grid-cols-3">
              {engineInputs.map((input) => (
                <motion.div
                  key={input.title}
                  variants={fadeUp}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    {input.icon}
                  </div>
                  <p className="font-bold text-slate-900">{input.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{input.desc}</p>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="my-4 flex justify-center text-slate-300">
              <ArrowRight size={20} className="rotate-90" />
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="mx-auto max-w-md rounded-2xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-5 text-center text-white shadow-lg shadow-blue-900/20"
            >
              <p className="text-xs font-bold text-blue-200">Insight Engine</p>
              <p className="mt-1 font-black">혼합형 평가</p>
              <p className="mt-1 text-sm text-blue-100">데이터 기반 + 정성적 해석</p>
            </motion.div>
            <motion.div variants={fadeUp} className="my-4 flex justify-center text-slate-300">
              <ArrowRight size={20} className="rotate-90" />
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="mx-auto flex max-w-md items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-center font-bold text-slate-900 shadow-sm"
            >
              <LayoutDashboard size={18} className="text-blue-600" /> 최종 대시보드 출력
            </motion.div>
          </motion.section>

          {/* 5대 핵심 성장영역 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-xl font-bold text-slate-900">
              5대 핵심 성장영역
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-1 text-sm text-slate-500">
              창의성·표현력·참여도·집중력·신체성장을 행동 데이터 기반으로 측정해요.
            </motion.p>

            <motion.div variants={stagger} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {growthAreas.map((area) => (
                <motion.div
                  key={area.title}
                  variants={fadeUp}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    {area.icon}
                  </div>
                  <p className="font-bold text-slate-900">{area.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{area.sub}</p>

                  <div className="mt-3 flex-1 space-y-2">
                    {area.weights ? (
                      area.weights.map((w) => (
                        <div key={w.label}>
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>{w.label}</span>
                            <span className="font-semibold text-slate-700">{w.value}%</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-700"
                              style={{ width: `${w.value}%` }}
                            />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {area.tags?.map((tag) => (
                          <AreaTag key={tag}>{tag}</AreaTag>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="mt-3 rounded-xl bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-500">
                    {area.note}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* 점수 산출 체계 */}
            <motion.div
              variants={fadeUp}
              className="mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <p className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-700">
                <Gauge size={16} className="text-blue-600" /> 점수 산출 체계 — 100점 환산 → 5점 루브릭 변환
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs text-slate-400">
                      <th className="py-2 pr-4 font-semibold">점수 범위</th>
                      <th className="py-2 pr-4 font-semibold">루브릭</th>
                      <th className="py-2 font-semibold">해석</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scoreRubric.map((row) => (
                      <tr key={row.range} className="border-b border-slate-50">
                        <td className="py-2.5 pr-4 font-semibold text-slate-700">{row.range}</td>
                        <td className="py-2.5 pr-4 font-bold text-blue-600">{row.level}</td>
                        <td className="py-2.5 text-slate-500">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.section>

          {/* HTP·KFD 그림분석 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">미술 분석 — HTP·KFD 그림분석</h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                표본: 이서윤 · SESSION 24
              </span>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-1 text-sm text-slate-500">
              집·나무·사람(HTP) 그림과 동적가족화(KFD)로 아동의 자아상, 가족 관계, 심리 에너지를 분석해요.
            </motion.p>

            <motion.div variants={stagger} className="mt-6 grid gap-6 lg:grid-cols-2">
              <motion.div variants={fadeUp} className="space-y-4">
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <p className="mb-3 text-sm font-bold text-slate-700">그림 데이터 분석</p>
                  <div className="space-y-2">
                    {[{ name: 'Red', pct: 45 }, { name: 'Yellow', pct: 30 }].map((c) => (
                      <div key={c.name}>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>색상 팔레트 · {c.name}</span>
                          <span className="font-semibold text-slate-700">{c.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-700"
                            style={{ width: `${c.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <AreaTag>객체: 집 (크게 표현)</AreaTag>
                    <AreaTag>객체: 나무</AreaTag>
                    <AreaTag>선: 굵고 길게 (장악력 있음)</AreaTag>
                  </div>
                </div>

                <div className="rounded-2xl bg-blue-50 p-5">
                  <p className="mb-1 flex items-center gap-1.5 text-sm font-bold text-blue-700">
                    <Sparkles size={14} /> AI 기반 전문가 소견
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600">
                    강한 붓터치와 따뜻한 색감 등 구체적 지표를 통해 높은 참여도와 긍정적인 정서 상태가
                    나타나요. 구도와 계획이 안정적이며, 불안도는 낮은 편이에요.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <p className="mb-2 text-sm font-bold text-slate-700">심리 지표 레이더 차트</p>
                <RadarChart axes={drawingRadar} color="#7c3aed" />
                <p className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                  <Info size={12} /> &lsquo;불안&rsquo; 지표는 낮을수록 안정적인 상태예요.
                </p>
              </motion.div>
            </motion.div>
          </motion.section>

          {/* 바가노바 신체분석 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900">신체 분석 — 바가노바(Vaganova) 기반 모션 트레킹</h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                표본: 이서윤 · 5~7세
              </span>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-1 text-sm text-slate-500">
              관절 좌표를 3D 공간에 매핑해 자세 정렬과 균형, 유연성을 객관적인 수치로 측정해요.
            </motion.p>

            <motion.div variants={stagger} className="mt-6 grid gap-6 lg:grid-cols-2">
              <motion.div variants={fadeUp} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: '유연성', value: '92/100' },
                    { label: '균형(밸런스)', value: '85/100' },
                    { label: '표현력', value: '90/100' },
                    { label: '신체성장', value: '121.5cm · 23.1kg' },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                      <p className="text-xs font-semibold text-slate-400">{stat.label}</p>
                      <p className="mt-1 text-lg font-black text-slate-900">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <p className="mb-3 text-sm font-bold text-slate-700">발달 추이 트렌드 (주차별 종합점수)</p>
                  <div className="flex h-20 items-end gap-2">
                    {physicalTrend.map((value, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-1">
                        <div
                          className="w-full rounded-t-full bg-gradient-to-t from-blue-300 to-blue-700"
                          style={{ height: `${value}%` }}
                        />
                        <span className="text-[10px] text-slate-400">W{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <p className="mb-2 text-sm font-bold text-slate-700">신체 발달 지표 분포</p>
                <RadarChart axes={physicalRadar} color="#0ea5e9" />
              </motion.div>
            </motion.div>
          </motion.section>

          {/* 9 데이터 매트릭스 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-xl font-bold text-slate-900">
              AI 데이터 분석 매트릭스
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-1 text-sm text-slate-500">
              핵심 데이터 항목이 성장영역별 점수와 결과물로 어떻게 연결되는지 보여줘요.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-400">
                    <th className="px-4 py-3 font-semibold">데이터 항목</th>
                    <th className="px-4 py-3 font-semibold">측정 내용</th>
                    <th className="px-4 py-3 font-semibold">연결 결과물</th>
                    <th className="px-4 py-3 font-semibold">성장영역 연결</th>
                  </tr>
                </thead>
                <tbody>
                  {dataMatrix.map((row, idx) => (
                    <tr key={row.item} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                      <td className="px-4 py-3 font-bold text-slate-800">{row.item}</td>
                      <td className="px-4 py-3 text-slate-500">{row.desc}</td>
                      <td className="px-4 py-3 text-slate-500">{row.result}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {row.areas.map((a) => (
                            <AreaTag key={a}>{a}</AreaTag>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.section>

          {/* 월별 리포트 구성 */}
          <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-xl font-bold text-slate-900">
              이 모든 데이터는 월별 리포트로 전달돼요
            </motion.h2>
            <motion.div variants={stagger} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {monthlyReportItems.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm"
                >
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
