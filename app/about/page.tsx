import Link from 'next/link'

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 bg-hanji min-h-screen">
            <h1 className="text-4xl font-serif text-ink mb-10">서비스 소개</h1>

            <div className="prose prose-slate max-w-none text-ink/80 space-y-8">
                <section className="space-y-4">
                    <p className="text-xl leading-relaxed">
                        K-사상체질은 수천 년 이어온 한의학의 지혜와 현대적인 데이터 분석 기술을 결합하여,
                        모든 사람이 자신의 타고난 본질을 이해하고 더 건강한 삶을 살 수 있도록 돕기 위해 탄생했습니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">🏥 과학적 근거</h2>
                    <p>
                        본 서비스의 진단 알고리즘은 **한국한의학연구원(KIOM)**에서 연구한 한국인 표준 사상체질 데이터를 기반으로 설계되었습니다.
                        단순한 설문 조사를 넘어, 통계적으로 유의미한 지표들을 활용하여 약 80% 이상의 높은 신뢰도를 지향합니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">🌿 올본한의원의 제안</h2>
                    <p>
                        체질을 아는 것은 단순히 '나는 누구인가'를 아는 것을 넘어, '나는 무엇을 먹고 어떻게 움직여야 하는가'에 대한 해답을 찾는 과정입니다.
                        올본한의원은 당신의 고유한 에너지가 균형을 찾을 수 있도록 맞춤형 건강 가이드를 제시합니다.
                    </p>
                </section>

                <section className="bg-ink/5 p-8 border-l-4 border-herb-gold">
                    <h3 className="text-xl font-serif text-ink mb-2">본질을 관리하는 전문가</h3>
                    <p>
                        우리는 모두 각기 다른 몸과 마음의 그릇을 가지고 태어납니다.
                        그 그릇의 모양을 이해할 때, 비로소 진정한 건강이 시작됩니다.
                    </p>
                </section>
            </div>

            <div className="mt-16 pt-8 border-t border-ink/10">
                <Link href="/" className="text-herb-gold hover:underline">← 홈으로 돌아가기</Link>
            </div>
        </div>
    )
}
