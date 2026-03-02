import Link from 'next/link'
import './globals.css'
import type { Metadata } from 'next'

// SEO를 위한 메타데이터 (구글 검색에 잘 뜨게 하는 정보)
export const metadata: Metadata = {
  title: 'K-사상체질 | 당신의 퍼스널 약재를 찾아서',
  description: '한의학 기반 사상체질 진단으로 나만의 본질을 발견하세요. KIOM 데이터 기반 정확한 진단.',
  keywords: ['사상체질', '한의학', '체질진단', '태음인', '소양인', '소음인', '태양인'],
  openGraph: {
    title: 'K-사상체질',
    description: '당신의 본질을 닮은 퍼스널 약재를 찾아서',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="font-pretendard">
        {/* 구글 애드센스 스크립트 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4481147409207825"
          crossOrigin="anonymous"
        ></script>

        {/* 상단 헤더 */}
        <header className="border-b border-ink/10 bg-hanji/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <h1 className="text-2xl font-serif text-ink">
              K-사상체질
            </h1>
          </div>
        </header>

        {/* 메인 콘텐츠 */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* 하단 푸터 */}
        <footer className="border-t border-ink/10 bg-hanji py-12 mt-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-center md:text-left">
              <div>
                <h4 className="font-serif text-ink mb-4">K-사상체질</h4>
                <p className="text-sm text-ink/60 leading-relaxed">
                  한의학 연구원(KIOM) 데이터를 기반으로 한<br />
                  맞춤형 사상체질 진단 서비스를 제공합니다.
                </p>
              </div>
              <div className="flex flex-col space-y-2 text-sm text-ink/60">
                <Link href="/about" className="hover:text-herb-gold transition-colors">서비스 소개</Link>
                <Link href="/privacy" className="hover:text-herb-gold transition-colors">개인정보처리방침</Link>
                <Link href="/terms" className="hover:text-herb-gold transition-colors">이용약관</Link>
              </div>
            </div>
            <div className="pt-8 border-t border-ink/5 text-center text-xs text-ink/40">
              <p>© 2026 K-사상체질. 올본한의원에서 제공</p>
              <p className="mt-1">Based on KIOM Traditional Korean Medicine Data</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
