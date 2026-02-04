import { ConstitutionInfo } from '@/lib/types'

interface ShareCardProps {
  constitution: ConstitutionInfo
  confidence: number
}

export default function ShareCard({ constitution, confidence }: ShareCardProps) {
  return (
    <div 
      id="share-card"
      className="bg-hanji p-12 border-4 border-herb-gold max-w-lg mx-auto"
    >
      {/* 로고 */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-serif text-ink">K-사상체질</h1>
        <p className="text-xs text-ink/40 mt-1">Korean Traditional Medicine</p>
      </div>

      {/* 메인 결과 */}
      <div className="text-center mb-8">
        <p className="text-sm text-ink/60 mb-2">나의 체질은</p>
        <h2 className="text-5xl font-serif text-herb-gold mb-2">
          {constitution.name.ko}
        </h2>
        <p className="text-ink/60">{constitution.name.en}</p>
      </div>

      {/* 캐릭터 */}
      <div className="text-center mb-8 p-6 bg-white/50 border border-ink/10">
        <p className="text-sm text-herb-gold mb-2">Character</p>
        <h3 className="text-2xl font-serif text-ink mb-1">
          {constitution.character.name}
        </h3>
        <p className="text-sm text-ink/70">
          {constitution.character.role}
        </p>
      </div>

      {/* 퍼스널 약재 */}
      <div className="text-center mb-8 p-6 bg-herb-gold/10 border border-herb-gold/30">
        <p className="text-sm text-herb-gold mb-2">Personal Herb</p>
        <h3 className="text-3xl font-serif text-ink">
          {constitution.personalHerb.ko}
        </h3>
        <p className="text-sm text-ink/60 mt-1">
          {constitution.personalHerb.en}
        </p>
      </div>

      {/* 정확도 */}
      <div className="text-center">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-ink/60">정확도</span>
          <span className="text-herb-gold font-medium">{confidence}%</span>
        </div>
        <div className="w-full h-2 bg-ink/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-herb-gold"
            style={{ width: `${confidence}%` }}
          ></div>
        </div>
      </div>

      {/* 하단 */}
      <div className="text-center mt-8 pt-6 border-t border-ink/10">
        <p className="text-xs text-ink/40">
          k-sasang.vercel.app
        </p>
      </div>
    </div>
  )
}
