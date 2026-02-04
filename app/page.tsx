import Link from 'next/link'
import AdSense from '@/components/AdSense'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'K-사상체질 진단 | 나만의 퍼스널 약재 찾기',
  description: '한의학 기반 무료 사상체질 진단으로 태음인, 소양인, 소음인, 태양인 중 나의 체질을 알아보세요. KIOM 데이터 기반 정확한 진단과 맞춤 건강 가이드를 제공합니다.',
  keywords: ['사상체질', '체질진단', '한의학', '태음인', '소양인', '소음인', '태양인', '무료진단', '건강', 'KIOM'],
  authors: [{ name: 'K-사상체질' }],
  openGraph: {
    title: 'K-사상체질 진단 | 나만의 퍼스널 약재 찾기',
    description: '한의학 기반 무료 사상체질 진단. 12개 질문으로 나의 체질과 맞춤 약재를 알아보세요.',
    url: 'https://your-domain.vercel.app',
    siteName: 'K-사상체질',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'K-사상체질 진단',
    description: '한의학 기반 무료 사상체질 진단',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* 메인 타이틀 섹션 */}
      <section className="text-center space-y-8">
        {/* 캐치프레이즈 */}
        <div className="space-y-4">
          <p className="text-sm tracking-widest text-ink/60 uppercase">
            Korean Traditional Medicine
          </p>
          <h2 className="text-5xl md:text-6xl font-serif text-ink leading-tight">
            당신의 본질을 닮은<br />
            <span className="text-herb-gold">퍼스널 약재</span>를<br />
            찾아서
          </h2>
        </div>

        {/* 설명 텍스트 */}
        <div className="max-w-2xl mx-auto space-y-4 text-ink/80 leading-relaxed">
          <p>
            올본한의원이 제안하는 본질의 탐색.
          </p>
          <p>
            사상의학은 사람을 태음, 소양, 소음, 태양 4가지 체질로 구분하며,<br>
            </br>
            각 체질에 맞는 생활 방식과 약재를 제안합니다.
          </p>
          <p className="text-sm text-ink/60">
            본 진단은 한국한의학연구원(KIOM) 데이터를 기반으로 합니다.
          </p>
        </div>

        {/* CTA 버튼 */}
        <div className="pt-8">
          <Link
            href="/diagnosis"
            className="inline-block px-12 py-4 bg-ink text-hanji font-medium 
                     hover:bg-ink/90 transition-all duration-300
                     border-2 border-ink hover:shadow-lg"
          >
            내 체질 알아보기
          </Link>
        </div>
      </section>

      {/* 4가지 체질 미리보기 */}
      <section className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { name: '태음인', character: '세종대왕', herb: '녹용' },
          { name: '소양인', character: '이순신 장군', herb: '숙지황' },
          { name: '소음인', character: '신사임당', herb: '당귀' },
          { name: '태양인', character: '허균', herb: '오가피' },
        ].map((item) => (
          <div
            key={item.name}
            className="p-6 border border-ink/10 hover:border-herb-gold/50 
                     transition-all duration-300 group"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif text-ink mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-ink/60">
                  {item.character}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-herb-gold font-medium">
                  Personal Herb
                </p>
                <p className="text-lg mt-1 group-hover:text-herb-gold transition-colors">
                  {item.herb}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 광고 영역 */}
      <div className="mt-20">
        <AdSense />
      </div>
    </div>
  )
}
