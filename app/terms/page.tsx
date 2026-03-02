import Link from 'next/link'

export default function TermsPage() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 bg-hanji min-h-screen">
            <h1 className="text-4xl font-serif text-ink mb-10">이용약관</h1>

            <div className="prose prose-slate max-w-none text-ink/80 space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">1. 목적</h2>
                    <p>
                        본 약관은 K-사상체질(이하 "서비스")이 제공하는 진단 서비스의 이용 조건 및 절차에 관한 기본적인 사항을 규정함을 목적으로 합니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">2. 서비스의 성격</h2>
                    <p>
                        본 서비스가 제공하는 체질 진단 결과 및 건강 가이드는 한국한의학연구원(KIOM)의 데이터를 기반으로 한 참고 정보이며,
                        의사의 진료를 대신할 수 없습니다. 질병의 진단 및 치료를 위해서는 반드시 전문 의료진과 상의해야 합니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">3. 서비스 이용 및 중단</h2>
                    <p>
                        서비스는 무료로 제공되며, 운영상 혹은 기술상의 필요에 따라 서비스의 전부 또는 일부를 수정하거나 중단할 수 있습니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">4. 면책 조항</h2>
                    <p>
                        본 서비스는 제공되는 결과의 정확성이나 특정 목적에의 적합성을 보증하지 않습니다.
                        사용자가 서비스의 정보를 신뢰하여 행한 결정에 따른 결과에 대해 서비스 제공자는 책임지지 않습니다.
                    </p>
                </section>
            </div>

            <div className="mt-16 pt-8 border-t border-ink/10">
                <Link href="/" className="text-herb-gold hover:underline">← 홈으로 돌아가기</Link>
            </div>
        </div>
    )
}
