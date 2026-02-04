import { Question } from '@/lib/types'
import { useState, useEffect } from 'react'

interface QuestionCardProps {
  question: Question
  questionNumber: number
  onAnswer: (answer: number | Record<string, any>) => void
  selectedOption?: number
  initialInputs?: Record<string, any>
}

export default function QuestionCard({
  question,
  questionNumber,
  onAnswer,
  selectedOption,
  initialInputs
}: QuestionCardProps) {
  const [inputValues, setInputValues] = useState<Record<string, any>>({})

  useEffect(() => {
    if (initialInputs) {
      setInputValues(initialInputs)
    }
  }, [initialInputs])

  const handleInputChange = (id: string, value: string | number) => {
    const newValues = { ...inputValues, [id]: value }
    setInputValues(newValues)
  }

  const handleInputSubmit = () => {
    // Validate inputs
    const missing = question.inputs?.find(input => !inputValues[input.id])
    if (missing) {
      alert(`${missing.label}을(를) 입력해주세요.`)
      return
    }
    onAnswer(inputValues)
  }

  return (
    <div className="space-y-8 animate-fade-in">

      {/* 질문 번호 */}
      <div className="text-center">
        <div className="inline-block w-12 h-12 rounded-full border-2 border-herb-gold/30 flex items-center justify-center">
          <span className="text-lg font-medium text-herb-gold">
            {questionNumber}
          </span>
        </div>
      </div>

      {/* 질문 텍스트 */}
      <div className="text-center px-4">
        <h2 className="text-2xl md:text-3xl font-serif text-ink leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* 입력 필드 (Input Type) */}
      {question.type === 'input' && question.inputs && (
        <div className="space-y-6 mt-12 max-w-md mx-auto">
          {question.inputs.map((input) => (
            <div key={input.id} className="space-y-2">
              <label className="block text-sm font-medium text-ink/70">
                {input.label}
              </label>

              {input.type === 'select' ? (
                <select
                  value={inputValues[input.id] || ''}
                  onChange={(e) => handleInputChange(input.id, e.target.value)}
                  className="w-full p-3 border-2 border-ink/10 rounded-lg focus:border-herb-gold outline-none transition-colors"
                >
                  <option value="">선택해주세요</option>
                  {input.options?.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <div className="flex items-center space-x-2">
                  <input
                    type={input.type}
                    value={inputValues[input.id] || ''}
                    onChange={(e) => handleInputChange(input.id, e.target.value)}
                    className="flex-1 p-3 border-2 border-ink/10 rounded-lg focus:border-herb-gold outline-none transition-colors"
                    placeholder={`${input.label} 입력`}
                  />
                  {input.unit && (
                    <span className="text-ink/50 font-medium">{input.unit}</span>
                  )}
                </div>
              )}
            </div>
          ))}

          <button
            onClick={handleInputSubmit}
            className="w-full py-4 bg-ink text-hanji font-medium rounded-lg hover:bg-ink/90 transition-all mt-8"
          >
            다음으로
          </button>
        </div>
      )}

      {/* 선택지 (Select Type) */}
      {(!question.type || question.type === 'select') && question.options && (
        <div className="space-y-4 mt-12">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === index

            return (
              <button
                key={index}
                onClick={() => onAnswer(index)}
                className={`
                  w-full p-6 text-left transition-all duration-300
                  border-2 rounded-lg
                  ${isSelected
                    ? 'border-herb-gold bg-herb-gold/5 shadow-lg transform scale-[1.02]'
                    : 'border-ink/10 hover:border-herb-gold/50 hover:bg-ink/5'
                  }
                `}
              >
                <div className="flex items-start space-x-4">
                  <div className={`
                    mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all
                    ${isSelected
                      ? 'border-herb-gold bg-herb-gold'
                      : 'border-ink/30'
                    }
                    flex items-center justify-center
                  `}>
                    {isSelected && (
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>

                  <div className="flex-1">
                    <p className={`
                      text-base md:text-lg leading-relaxed
                      ${isSelected ? 'text-ink font-medium' : 'text-ink/80'}
                    `}>
                      {option.text}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* 도움말 (선택형일 때만) */}
      {(!question.type || question.type === 'select') && (
        <div className="text-center pt-4">
          <p className="text-sm text-ink/40">
            가장 가까운 항목을 선택해주세요
          </p>
        </div>
      )}

    </div>
  )
}
