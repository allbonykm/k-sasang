'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProgressBar from '@/components/ProgressBar'
import QuestionCard from '@/components/QuestionCard'
import { Question } from '@/lib/types'

import { Answer, BasicInfo } from '@/lib/diagnosis'

// KS-15 질문 데이터 (가져오기)
import questions from '@/data/questions-ks15.json'

export default function DiagnosisPage() {
  const router = useRouter()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [basicInfo, setBasicInfo] = useState<BasicInfo | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // 현재 질문
  const currentQuestion = questions[currentIndex] as unknown as Question
  const totalQuestions = questions.length

  // 진행률 계산
  const progress = totalQuestions > 0 ? Math.round(((currentIndex + 1) / totalQuestions) * 100) : 0

  // 답변 처리 핸들러
  const handleAnswer = (answerData: number | Record<string, any>) => {
    if (isTransitioning) return

    let newAnswer: Answer

    // 1. 입력형 답변 처리 (Basic Info)
    if (typeof answerData === 'object') {
      const rawInfo = answerData as any
      const info: BasicInfo = {
        ...rawInfo,
        gender: rawInfo.gender === '남성' ? 'male' : (rawInfo.gender === '여성' ? 'female' : 'male'), // 매핑 및 기본값
        age: Number(rawInfo.age),
        height: Number(rawInfo.height),
        weight: Number(rawInfo.weight)
      }
      setBasicInfo(info)
      newAnswer = {
        questionId: currentQuestion.id,
        inputValues: info
      }
    }
    // 2. 선택형 답변 처리
    else {
      const optionIndex = answerData as number
      const selectedOption = currentQuestion.options?.[optionIndex]
      newAnswer = {
        questionId: currentQuestion.id,
        optionId: selectedOption?.id
      }
    }

    // 답변 저장
    const newAnswers = [...answers, newAnswer]
    setAnswers(newAnswers)

    // 애니메이션 및 다음 단계로 이동
    setIsTransitioning(true)
    setTimeout(() => {
      goToNextQuestion(newAnswers, basicInfo || (newAnswer.inputValues as BasicInfo))
      setIsTransitioning(false)
    }, 300)
  }

  // 다음 질문으로 이동 (스킵 로직 포함)
  const goToNextQuestion = (currentAnswers: Answer[], currentBasicInfo: BasicInfo) => {
    let nextIndex = currentIndex + 1

    // 마지막 질문이면 결과 페이지로
    if (nextIndex >= questions.length) {
      finishDiagnosis(currentAnswers)
      return
    }

    // 스킵 로직 (성별에 따른 분기)
    const nextQ = questions[nextIndex]
    if (nextQ.gender) {
      // 다음 질문이 특정 성별 전용인데, 내 성별과 다르면 스킵
      if (currentBasicInfo && nextQ.gender !== 'female' && currentBasicInfo.gender === 'female') {
        // 여성인데 남성 질문(q13)이면 스킵
        finishDiagnosis(currentAnswers) // Q13이 마지막이므로 종료
        return
      }
      if (currentBasicInfo && nextQ.gender !== 'male' && currentBasicInfo.gender === 'male') {
        // 남성인데 여성 질문(q12)이면 스킵 -> 그 다음 질문(q13)으로
        nextIndex++
      }
    }

    setCurrentIndex(nextIndex)
  }

  // 이전 버튼
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setAnswers(answers.slice(0, -1))
    }
  }

  // 진단 종료 및 저장
  const finishDiagnosis = (finalAnswers: Answer[]) => {
    // 로컬 스토리지에 저장 (결과 페이지에서 사용)
    localStorage.setItem('diagnosisAnswers', JSON.stringify(finalAnswers))

    // 결과 페이지로 이동
    router.push('/result')
  }

  return (
    <div className="min-h-screen bg-hanji flex flex-col">
      <div className="flex-1 max-w-2xl w-full mx-auto px-6 py-12 flex flex-col">

        {/* 진행 바 */}
        <div className="mb-12">
          <ProgressBar
            current={currentIndex + 1}
            total={totalQuestions}
            progress={progress}
          />
        </div>

        {/* 질문 카드 */}
        <div className="flex-1 flex flex-col justify-center">
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            onAnswer={handleAnswer}
            initialInputs={basicInfo as any}
          />
        </div>

        {/* 네비게이션 */}
        <div className="mt-12 flex justify-between items-center px-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`
              text-ink/60 font-medium hover:text-ink transition-colors
              ${currentIndex === 0 ? 'opacity-0 pointer-events-none' : ''}
            `}
          >
            ← 이전
          </button>

          <span className="text-sm text-ink/40">
            KS-15 Standard Diagnosis
          </span>
        </div>

      </div>
    </div>
  )
}
