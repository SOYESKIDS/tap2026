'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export type Product = {
  icon: ReactNode;
  name: string;
  tagline: string;
  badge?: string;
  features: string[];
  stats: { label: string; value: string }[];
  highlight?: boolean;
  premium?: boolean;
  detailHref?: string;
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div variants={fadeUp} className="relative">
      {/* Premium animated glow ring on highlight card */}
      {product.highlight && (
        <>
          <motion.div
            aria-hidden
            className="absolute -inset-[2px] -z-10 rounded-[28px] bg-[conic-gradient(from_0deg,#60a5fa,#8b5cf6,#38bdf8,#6366f1,#60a5fa)] opacity-50 blur-sm"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute -inset-[2px] -z-10 rounded-[28px] bg-[conic-gradient(from_0deg,#60a5fa,#8b5cf6,#38bdf8,#6366f1,#60a5fa)] opacity-30" />
        </>
      )}

      <motion.div
        whileHover={{ y: -10, scale: product.highlight ? 1.02 : 1.02 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative flex h-full flex-col rounded-3xl p-8 transition-shadow ${
          product.premium
            ? 'border-2 border-indigo-200/60 bg-gradient-to-b from-white to-indigo-50/40 shadow-xl shadow-indigo-900/8 hover:shadow-2xl hover:shadow-indigo-900/12 md:-translate-y-3'
            : product.highlight
              ? 'border border-white/80 bg-white shadow-2xl shadow-blue-900/10 hover:shadow-2xl md:scale-[1.03]'
              : 'border border-slate-100 bg-white shadow-sm hover:shadow-lg hover:shadow-slate-900/8'
        }`}
      >
        {/* Best Choice label */}
        {product.highlight && (
          <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-slate-800 to-slate-950 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-md">
            Best Choice
          </span>
        )}

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute -top-3 right-8 flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-bold text-white shadow-sm ${
              product.premium
                ? 'bg-gradient-to-r from-indigo-600 to-blue-700 shadow-indigo-900/25'
                : 'bg-gradient-to-r from-blue-600 to-blue-700'
            }`}
          >
            {product.premium && <Sparkles size={11} />}
            {product.badge}
          </span>
        )}

        {/* Icon */}
        <div
          className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ring-1 ${
            product.premium
              ? 'bg-gradient-to-br from-indigo-50 to-indigo-100/80 ring-indigo-200/40'
              : product.highlight
                ? 'bg-gradient-to-br from-violet-50 to-violet-100/80 ring-violet-200/40'
                : 'bg-gradient-to-br from-sky-50 to-sky-100/80 ring-sky-200/40'
          }`}
        >
          {product.icon}
        </div>

        <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">{product.tagline}</p>

        <ul className="mt-6 flex-1 space-y-2.5">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600">
              <CheckCircle2 size={17} className="mt-0.5 flex-none text-blue-500" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Stats bar */}
        <div
          className={`mt-6 grid grid-cols-3 divide-x rounded-2xl py-3.5 ${
            product.premium
              ? 'divide-indigo-100 bg-gradient-to-r from-indigo-50/60 to-blue-50/60'
              : product.highlight
                ? 'divide-blue-100 bg-gradient-to-r from-blue-50/60 to-violet-50/60'
                : 'divide-slate-100 bg-slate-50/80'
          }`}
        >
          {product.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-base font-black text-slate-900">{stat.value}</p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <a
            href="#contact"
            className={`flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center font-bold transition-all ${
              product.premium
                ? 'bg-gradient-to-r from-indigo-600 to-blue-700 text-white shadow-md shadow-indigo-900/25 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-900/35'
                : product.highlight
                  ? 'bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-md shadow-blue-900/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-900/30'
                  : 'bg-slate-900 text-white hover:-translate-y-0.5 hover:bg-slate-800'
            }`}
          >
            상담 신청 <ArrowRight size={17} />
          </a>
          {product.detailHref && (
            <Link
              href={product.detailHref}
              className="flex items-center justify-center gap-1 rounded-2xl py-2 text-center text-sm font-semibold text-slate-400 transition hover:text-blue-600"
            >
              상품 소개서 자세히 보기
            </Link>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
