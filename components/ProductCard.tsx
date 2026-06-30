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
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div variants={fadeUp} className="relative">
      {product.highlight && (
        <motion.div
          aria-hidden
          className="absolute -inset-1 -z-10 rounded-[28px] bg-[conic-gradient(from_0deg,#60a5fa,#6366f1,#38bdf8,#60a5fa)] opacity-60 blur-md"
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
      )}

      <motion.div
        whileHover={{ y: -10, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className={`relative flex h-full flex-col rounded-3xl p-8 backdrop-blur-xl transition-shadow ${
          product.premium
            ? 'border-2 border-indigo-300/40 bg-gradient-to-b from-white/85 to-indigo-50/60 shadow-2xl shadow-indigo-900/10 hover:shadow-2xl md:-translate-y-3'
            : product.highlight
              ? 'border border-white/60 bg-white/75 shadow-xl shadow-blue-900/10 hover:shadow-2xl md:scale-[1.03]'
              : 'border border-white/60 bg-white/70 shadow-md shadow-slate-900/5 hover:shadow-xl'
        }`}
      >
        {product.highlight && (
          <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
            Best Choice
          </span>
        )}

        {product.badge && (
          <span
            className={`absolute -top-3 right-8 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white ${
              product.premium
                ? 'bg-gradient-to-r from-blue-600 to-indigo-700 shadow-sm shadow-blue-900/30'
                : 'bg-blue-600'
            }`}
          >
            {product.premium && <Sparkles size={12} />}
            {product.badge}
          </span>
        )}

        <div
          className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ring-1 ${
            product.premium
              ? 'bg-gradient-to-br from-indigo-50 to-indigo-100 ring-indigo-100'
              : product.highlight
                ? 'bg-gradient-to-br from-violet-50 to-violet-100 ring-violet-100'
                : 'bg-gradient-to-br from-sky-50 to-sky-100 ring-sky-100'
          }`}
        >
          {product.icon}
        </div>

        <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm text-slate-500">{product.tagline}</p>

        <ul className="mt-6 flex-1 space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 size={18} className="mt-0.5 flex-none text-blue-500" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-3 divide-x divide-slate-100 rounded-2xl bg-slate-50 py-3">
          {product.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-base font-black text-slate-900">{stat.value}</p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2.5">
          <a
            href="#contact"
            className={`flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-center font-bold transition-all ${
              product.premium
                ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-900/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-900/40'
                : product.highlight
                  ? 'bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-sm shadow-blue-900/20 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30'
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            상담 신청 <ArrowRight size={18} />
          </a>
          {product.detailHref && (
            <Link
              href={product.detailHref}
              className="flex items-center justify-center gap-1 rounded-2xl py-2 text-center text-sm font-bold text-slate-500 transition hover:text-blue-600"
            >
              상품 소개서 자세히 보기
            </Link>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
