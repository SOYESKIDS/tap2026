'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { Brain, ChevronRight, Gauge, HeartHandshake, Rocket, Scale } from 'lucide-react';
import { ProductCard, type Product } from '@/components/ProductCard';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const products: Product[] = [
  {
    icon: <Scale className="text-sky-600" size={28} />,
    name: '밸런스팩',
    tagline: '8주 단기 집중형, 신체+미술 융합으로 균형·협응력을 키우는 입문 프로그램',
    badge: '입문형',
    detailHref: '/products#balance-pack',
    features: [
      '8주 프로그램 · 4~6세 대상 (주 1회 50분)',
      '신체활동 50% · 미술 30% · 키트 20% 구성',
      "AI 아바타 '소예'의 정서 인사로 시작하는 5단계 수업",
      '월간 요약 리포트 (강점·개선점 1개씩)',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '2.5x' },
    ],
  },
  {
    icon: <HeartHandshake className="text-violet-600" size={28} />,
    name: '아트케어팩',
    tagline: '16주(밸런스팩 포함), 미술치료 기반으로 정서 안정과 자기표현을 집중 케어',
    badge: '인기',
    highlight: true,
    detailHref: '/products#art-care-pack',
    features: [
      '16주 프로그램 · 4~8세 대상 (주 1회 50분)',
      '미술 70% · 키트 30% 구성',
      'HTP·KFD 기반 미술심리 진단 + 세계여행 테마 창의 활동',
      '월간 성장 리포트 4회 (작품 해석 포함)',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '2.5x' },
    ],
  },
  {
    icon: <Brain className="text-indigo-600" size={28} />,
    name: '스마트 아트&플레이',
    tagline: '24주 한 학기 커리큘럼(아트케어팩 포함), AI가 분석하는 전인 통합 성장 리포트',
    badge: '통합형',
    premium: true,
    detailHref: '/products#smart-art-play',
    features: [
      '24주(한 학기) 프로그램 · 4~8세 대상 (주 1회 50분, 6~15명)',
      '미술 40% · 신체 40% · 키트 20% 균형 구성',
      '학기별 통합 키트 + QR 연계 VOD·애니메이션',
      '통합 대시보드 · 아동 데이터 관리 + 월간·학기말 종합 리포트',
    ],
    stats: [
      { label: '완료율', value: '98%' },
      { label: '만족도', value: '4.8' },
      { label: '효율성', value: '3.2x' },
    ],
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="relative scroll-mt-20 overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl" />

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
          <Rocket size={16} /> 상품 안내
        </motion.span>
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl"
        >
          우리 기관에 맞는 플랜을 선택하세요
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-lg text-slate-500">
          기본 예술 활동부터 AI 성장 분석까지, 3단계 솔루션으로 확장하세요.
        </motion.p>
        <motion.div variants={fadeUp}>
          <Link
            href="/pricing"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:underline"
          >
            플랜별 기능 비교표 자세히 보기 <ChevronRight size={16} />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="grid items-start gap-8 md:grid-cols-3"
      >
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </motion.div>

      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-slate-400"
      >
        <Gauge size={16} /> 정확한 이용료는 기관 규모와 운영 형태에 따라 맞춤
        안내드립니다.
      </motion.p>
      </div>
    </section>
  );
}
