import Link from 'next/link'

export default function PrivacyPage() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 bg-hanji min-h-screen">
            <h1 className="text-4xl font-serif text-ink mb-10">개인정보처리방침</h1>

            <div className="prose prose-slate max-w-none text-ink/80 space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">1. 수집하는 개인정보 항목</h2>
                    <p>
                        K-사상체질 서비스는 별도의 회원가입 없이 이용 가능하며, 진단 과정에서 입력하는 성별, 나이 등의 정보는
                        브라우저의 로컬 스토리지(LocalStorage)에만 일시적으로 저장되며 서버로 전송되거나 저장되지 않습니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">2. 쿠키(Cookie) 및 광고 식별자</h2>
                    <p>
                        본 서비스는 구글 애드센스(Google AdSense)를 통해 광고를 게재합니다.
                        구글은 사용자가 본 웹사이트 또는 다른 웹사이트를 방문한 기록을 바탕으로 사용자에게 맞춤 광고를 제공하기 위해 쿠키를 사용합니다.
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-2">
                        <li>광고 쿠키를 사용하여 구글 및 파트너는 사용자의 사이트 방문 기록을 바탕으로 맞춤형 광고를 제공할 수 있습니다.</li>
                        <li>사용자는 <a href="https://adssettings.google.com" target="_blank" className="text-herb-gold underline">구글 광고 설정</a>을 통해 맞춤 설정된 광고를 거부할 수 있습니다.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">3. 정보의 보관 및 파기</h2>
                    <p>
                        사용자의 진단 결과 데이터는 사용자의 기기에만 저장되며, 브라우저 데이터를 삭제하거나
                        사이트 내 '다시 진단하기' 등을 통해 언제든지 삭제할 수 있습니다.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-ink mb-4">4. 문의처</h2>
                    <p>
                        본 서비스와 관련하여 개인정보 처리에 대한 문의가 있으실 경우 올본한의원으로 문의 주시기 바랍니다.
                    </p>
                </section>
            </div>

            <div className="mt-16 pt-8 border-t border-ink/10">
                <Link href="/" className="text-herb-gold hover:underline">← 홈으로 돌아가기</Link>
            </div>
        </div>
    )
}
