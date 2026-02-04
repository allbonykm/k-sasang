interface ProgressBarProps {
  current: number
  total: number
  progress: number
}

export default function ProgressBar({ current, total, progress }: ProgressBarProps) {
  return (
    <div className="space-y-3">
      {/* 진행도 텍스트 */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-ink/60">진행도</span>
        <span className="font-medium text-herb-gold">
          {current} / {total}
        </span>
      </div>

      {/* 진행 바 */}
      <div className="relative w-full h-2 bg-ink/10 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-herb-brown to-herb-gold transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          {/* 반짝이는 효과 */}
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>

      {/* 퍼센트 표시 */}
      <div className="text-center">
        <span className="text-xs text-ink/40">{progress}% 완료</span>
      </div>
    </div>
  )
}
