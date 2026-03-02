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
          {
            name: '태음인',
            character: '세종대왕',
            herb: '녹용',
            desc: '체격이 건실하고 성격이 원만하며 끈기가 강한 타입입니다. 간 기능은 좋으나 폐와 기관지가 약할 수 있습니다.'
          },
          {
            name: '소양인',
            character: '이순신 장군',
            herb: '숙지황',
            desc: '활발하고 창의적이며 매사에 열정적인 타입입니다. 소화 기능은 좋으나 신장과 하체가 약할 수 있습니다.'
          },
          {
            name: '소음인',
            character: '신사임당',
            herb: '당귀',
            desc: '꼼꼼하고 내성적이며 예의가 바른 타입입니다. 소화계통이 약해 따뜻한 성질의 음식이 잘 맞습니다.'
          },
          {
            name: '태양인',
            character: '허균',
            herb: '오가피',
            desc: '단호하고 과단성 있으며 창의력이 뛰어난 타입입니다. 폐 기능은 좋으나 간 기능이 약할 수 있는 드문 체질입니다.'
          },
        ].map((item) => (
          <div
            key={item.name}
            className="p-8 border border-ink/10 hover:border-herb-gold/50 
                     transition-all duration-300 group bg-white/30"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-serif text-ink mb-1 group-hover:text-herb-gold transition-colors">
                {item.name}
              </h3>
              <p className="text-sm text-ink/40 italic">Persona: {item.character}</p>
            </div>

            <p className="text-ink/70 text-sm leading-relaxed mb-6">
              {item.desc}
            </p>

            <div className="pt-4 border-t border-ink/5 flex justify-between items-center">
              <span className="text-xs tracking-widest text-herb-gold uppercase font-medium">Personal Herb</span>
              <span className="text-ink font-serif">{item.herb}</span>
            </div>
          </div>
        ))}
      </section>

      {/* 사상의학 가이드 섹션 */}
      <section className="mt-40 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif text-ink">사상의학이란 무엇인가요?</h2>
          <div className="w-12 h-1 bg-herb-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-ink/80 text-sm leading-relaxed">
          <div className="space-y-4">
            <h4 className="text-lg font-serif text-ink">1. 개별성 중심의 치료</h4>
            <p>
              사상의학은 조선 후기 한의학자 이제마에 의해 창시되었습니다.
              같은 질병이라도 사람의 체질에 따라 치료법과 약재를 달리해야 한다는 독창적인 맞춤 의학입니다.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-serif text-ink">2. 심신합일의 철학</h4>
            <p>
              단순히 신체적 증상뿐만 아니라 타고난 성질(성정)과 마음가짐이 건강에 큰 영향을 준다고 봅니다.
              체질을 아는 것은 자신의 성격을 이해하는 과정이기도 합니다.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-serif text-ink">3. 예방 의학적 가치</h4>
            <p>
              자신의 체질적 강점과 약점을 미리 알고, 평소 생활 습관과 음식을 조절함으로써
              질병이 생기기 전에 미리 방지하는 건강 관리 시스템입니다.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ 섹션 */}
      <section className="mt-40 border-t border-ink/10 pt-20">
        <h2 className="text-2xl font-serif text-ink mb-10 text-center">자주 묻는 질문 (FAQ)</h2>
        <div className="max-w-2xl mx-auto space-y-8">
          {[
            {
              q: "체질은 평생 변하지 않나요?",
              a: "네, 사상의학에서 체질은 부모에게 물려받은 선천적인 장부의 강약에 따라 결정되므로 평생 변하지 않는다고 봅니다."
            },
            {
              q: "진단 결과가 평소 내가 알던 체질과 달라요.",
              a: "생활 환경이나 현재의 컨디션에 따라 증상이 일시적으로 다르게 나타날 수 있습니다. 본 진단은 KIOM의 객관적 데이터를 기반으로 하지만, 가장 정확한 판별은 한의사의 진료를 권장합니다."
            },
            {
              q: "체질별로 꼭 금표해야 하는 음식이 있나요?",
              a: "절대적인 금지보다는 '조화'가 중요합니다. 자신의 체질에 맞지 않는 음식을 너무 자주 섭취할 경우 체내 균형이 깨질 수 있으므로 주의하는 것이 좋습니다."
            }
          ].map((faq, i) => (
            <div key={i} className="space-y-2">
              <h4 className="font-serif text-ink flex items-start">
                <span className="text-herb-gold mr-3">Q.</span>
                {faq.q}
              </h4>
              <p className="text-sm text-ink/70 pl-7 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 광고 영역 */}
      <div className="mt-32 pt-20 border-t border-ink/5 italic text-center text-ink/40 text-xs">
        <p className="mb-4">Sponsored Content</p>
        <AdSense />
      </div>
    </div>
  )
}
