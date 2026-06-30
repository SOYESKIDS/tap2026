import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 via-white to-white px-6 text-center">
      <Link href="/" className="mb-10 flex items-center gap-2">
        <Image src="/images/logo-horizontal.png" alt="소예키즈" width={160} height={36} className="h-8 w-auto" />
      </Link>

      <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200">
        <SearchX size={28} className="text-blue-600" />
      </span>

      <p className="text-sm font-bold text-blue-600">404</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
        페이지를 찾을 수 없어요
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-500">
        요청하신 페이지가 삭제되었거나 주소가 변경되었을 수 있어요. 아래에서 다른 페이지를
        둘러보세요.
      </p>

      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-blue-600 to-blue-800 px-8 py-3.5 font-bold text-white shadow-md shadow-blue-900/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-900/30"
        >
          홈으로 돌아가기 <ArrowRight size={18} />
        </Link>
        <Link
          href="/pricing"
          className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 py-3.5 font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
        >
          가격 안내 보기
        </Link>
      </div>
    </main>
  );
}
