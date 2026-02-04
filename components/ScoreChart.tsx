import { DiagnosisResult } from '@/lib/types'

interface ScoreChartProps {
  result: DiagnosisResult
}

export default function ScoreChart({ result }: ScoreChartProps) {
  const constitutions = [
    { id: 'taeeum', name: '태음인', color: 'bg-blue-500' },
    { id: 'soyang', name: '소양인', color: 'bg-red-500' },
    { id: 'soeum', name: '소음인', color: 'bg-green-500' },
    { id: 'taeyang', name: '태양인', color: 'bg-purple-500' },
  ]

  // 점수 범위 계산 (Min-Max Normalization)
  const scores = Object.values(result.scores)
  const maxScore = Math.max(...scores)
  const minScore = Math.min(...scores)
  const range = maxScore - minScore

  return (
    <div className="space-y-4">
      {constitutions.map((const_item) => {
        const score = result.scores[const_item.id as keyof typeof result.scores]

        // 범위가 0이거나(모두 같은 점수), 유효하지 않을 때는 기본값 처리
        let percentage = 0
        if (range > 0) {
          percentage = ((score - minScore) / range) * 100
        } else {
          // 모든 점수가 같을 경우: 양수면 100%, 0이하면 0% 등 처리가 필요하나
          // 여기서는 최고점(Winner)은 100%로 보여주는 게 자연스러움
          percentage = maxScore > 0 ? 100 : 50
        }

        // 최소한의 막대 길이 보장 (디자인상 5%는 확보)
        if (percentage < 5) percentage = 5

        const isWinner = const_item.id === result.constitution

        return (
          <div key={const_item.id} className="space-y-2">
            {/* 체질명과 점수 */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <span className={`
                  text-sm font-medium
                  ${isWinner ? 'text-herb-gold' : 'text-ink/60'}
                `}>
                  {const_item.name}
                </span>
                {isWinner && (
                  <span className="text-xs bg-herb-gold text-white px-2 py-0.5 rounded">
                    YOUR TYPE
                  </span>
                )}
              </div>
              <span className={`
                text-sm font-medium
                ${isWinner ? 'text-herb-gold' : 'text-ink/60'}
              `}>
                {score.toFixed(1)}점
              </span>
            </div>

            {/* 바 그래프 */}
            <div className="relative w-full h-8 bg-ink/5 rounded-full overflow-hidden">
              <div
                className={`
                  h-full transition-all duration-1000 ease-out
                  ${isWinner ? 'bg-herb-gold' : const_item.color}
                `}
                style={{ width: `${percentage}%` }}
              >
                {/* 반짝이는 효과 */}
                {isWinner && (
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
