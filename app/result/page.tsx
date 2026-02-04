'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { diagnose } from '@/lib/diagnosis'
import { DiagnosisResult, ConstitutionInfo } from '@/lib/types'
import ScoreChart from '@/components/ScoreChart'
import AdSense from '@/components/AdSense'

export default function ResultPage() {
  const router = useRouter()
  const [result, setResult] = useState<DiagnosisResult | null>(null)
  const [constitution, setConstitution] = useState<ConstitutionInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // localStorage에서 답변 가져오기
    const answersJson = localStorage.getItem('diagnosisAnswers')

    if (!answersJson) {
      // 답변이 없으면 메인으로 리다이렉트
      router.push('/')
      return
    }

    try {
      const answers = JSON.parse(answersJson)

      // 진단 실행
      const diagnosisResult = diagnose(answers)
      setResult(diagnosisResult)

      // 기본 체질 정보 로드
      const constitutions: ConstitutionInfo[] = require('@/data/constitutions.json')
      let constitutionInfo = constitutions.find(c => c.id === diagnosisResult.constitution)

      if (constitutionInfo) {
        // --- 캐릭터 오버라이드 로직 시작 ---
        // 1. 사용자 정보 추출
        const q1Answer = answers.find((a: any) => a.questionId === 'q1')
        if (q1Answer && q1Answer.inputValues) {
          const rawGender = q1Answer.inputValues.gender
          const age = Number(q1Answer.inputValues.age)

          const isFemale = rawGender === '여성' || rawGender === 'female'
          const isUnder13 = age < 13

          let groupKey = ''
          if (isUnder13) {
            groupKey = isFemale ? 'girl_under_13' : 'boy_under_13'
          } else {
            groupKey = isFemale ? 'female_over_13' : 'male_over_13'
          }

          // 2. 캐릭터 데이터 로드 및 적용
          const characterData = require('@/data/characters.json')
          const groupCharacters = characterData[groupKey]

          if (groupCharacters && groupCharacters[diagnosisResult.constitution]) {
            const newChar = groupCharacters[diagnosisResult.constitution]

            // 정보 덮어쓰기 (깊은 복사 후 수정)
            constitutionInfo = {
              ...constitutionInfo,
              character: {
                name: newChar.name,
                role: newChar.role
              }
            }
            // (선택사항) 설명이 있다면 추가 처리 가능
          }
        }
        // --- 캐릭터 오버라이드 로직 끝 ---
      }

      setConstitution(constitutionInfo || null)

      setLoading(false)
    } catch (error) {
      console.error('진단 오류:', error)
      router.push('/')
    }
  }, [router])

  // 로딩 중
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-hanji">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-herb-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ink/60">결과 분석 중...</p>
        </div>
      </div>
    )
  }

  if (!result || !constitution) {
    return null
  }

  return (
    <div className="min-h-screen bg-hanji py-12 px-6">
      <div className="max-w-4xl mx-auto">

        {/* 헤더 */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-ink/60 uppercase mb-4">
            Your Constitution
          </p>
          <h1 className="text-5xl md:text-6xl font-serif text-ink mb-4">
            당신은
          </h1>
          <h2 className="text-6xl md:text-7xl font-serif text-herb-gold">
            {constitution.name.ko}
          </h2>
          <p className="text-xl text-ink/60 mt-4">
            {constitution.name.en}
          </p>
        </div>

        {/* Identity Card */}
        <section className="mb-16 p-8 md:p-12 border-2 border-ink/10 bg-white/50">
          <div className="grid md:grid-cols-2 gap-8">

            {/* 캐릭터 정보 */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-ink/60 mb-2">Character</p>
                <h3 className="text-3xl font-serif text-ink">
                  {constitution.character.name}
                </h3>
                <p className="text-ink/70 mt-2">
                  {constitution.character.role}
                </p>
              </div>
            </div>

            {/* 퍼스널 약재 */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-herb-gold mb-2">Personal Herb</p>
                <h3 className="text-3xl font-serif text-ink">
                  {constitution.personalHerb.ko}
                </h3>
                <p className="text-sm text-ink/60 mt-1">
                  {constitution.personalHerb.en}
                </p>
                <p className="text-sm text-ink/70 mt-4 leading-relaxed">
                  {constitution.personalHerb.description}
                </p>
              </div>
            </div>

          </div>

          {/* 확신도 */}
          <div className="mt-8 pt-8 border-t border-ink/10">
            <div className="flex justify-between items-center text-sm">
              <span className="text-ink/60">정확도</span>
              <span className="font-medium text-herb-gold">{result.confidence}%</span>
            </div>
            <div className="mt-2 w-full h-2 bg-ink/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-herb-gold"
                style={{ width: `${result.confidence}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* 체질 점수 비교 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-8">체질 점수 분석</h3>
          <div className="p-8 border border-ink/10 bg-white/30">
            <ScoreChart result={result} />
            <p className="text-sm text-ink/60 mt-6 text-center">
              점수가 높을수록 해당 체질에 가깝습니다
            </p>
          </div>
        </section>

        {/* 특징 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-6">성격 특징</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {constitution.traits.map((trait, index) => (
              <div key={index} className="p-4 border border-ink/10 bg-white/30">
                <p className="text-ink/80">• {trait}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 신체 특징 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-6">신체 특징</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {constitution.physical.map((feature, index) => (
              <div key={index} className="p-4 border border-ink/10 bg-white/30">
                <p className="text-ink/80">• {feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 건강 정보 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-8">건강 가이드</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {/* 강점 */}
            <div className="p-6 border border-herb-gold/30 bg-herb-gold/5">
              <h4 className="text-lg font-medium text-herb-gold mb-4 flex items-center">
                <span className="mr-2">💪</span> 강점
              </h4>
              <ul className="space-y-2">
                {constitution.health.strength.map((item, index) => (
                  <li key={index} className="text-sm text-ink/80 leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 약점 */}
            <div className="p-6 border border-ink/20 bg-white/30">
              <h4 className="text-lg font-medium text-ink mb-4 flex items-center">
                <span className="mr-2">⚠️</span> 약점
              </h4>
              <ul className="space-y-2">
                {constitution.health.weakness.map((item, index) => (
                  <li key={index} className="text-sm text-ink/80 leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 주의 질병 */}
            <div className="p-6 border border-red-200 bg-red-50/30">
              <h4 className="text-lg font-medium text-red-700 mb-4 flex items-center">
                <span className="mr-2">🏥</span> 주의 질병
              </h4>
              <ul className="space-y-2">
                {constitution.health.diseases.map((item, index) => (
                  <li key={index} className="text-sm text-ink/80 leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 식이요법 가이드 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-8">식이요법 가이드</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 좋은 음식 */}
            <div className="p-8 border-2 border-green-500/30 bg-green-50/30">
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-3">✅</span>
                <h4 className="text-xl font-medium text-green-700">
                  추천 음식
                </h4>
              </div>
              <div className="space-y-3">
                {constitution.lifestyle.food.good.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-green-600 mr-2">●</span>
                    <p className="text-ink/80 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 피할 음식 */}
            <div className="p-8 border-2 border-red-500/30 bg-red-50/30">
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-3">❌</span>
                <h4 className="text-xl font-medium text-red-700">
                  피할 음식
                </h4>
              </div>
              <div className="space-y-3">
                {constitution.lifestyle.food.avoid.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-red-600 mr-2">●</span>
                    <p className="text-ink/80 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 운동 추천 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-8">추천 운동</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {constitution.lifestyle.exercise.map((item, index) => (
              <div
                key={index}
                className="p-6 border border-herb-gold/30 bg-herb-gold/5 text-center hover:bg-herb-gold/10 transition-all"
              >
                <p className="text-ink font-medium">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 생활 팁 */}
        <section className="mb-16">
          <h3 className="text-2xl font-serif text-ink mb-8">생활 팁</h3>
          <div className="space-y-4">
            {constitution.lifestyle.tips.map((tip, index) => (
              <div
                key={index}
                className="p-6 border-l-4 border-herb-gold bg-white/50 hover:bg-white/80 transition-all"
              >
                <div className="flex items-start">
                  <span className="text-herb-gold font-bold mr-4 text-xl">
                    {index + 1}
                  </span>
                  <p className="text-ink/80 leading-relaxed flex-1">
                    {tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 올본한의원 섹션 */}
        <section className="mb-16 p-8 md:p-12 bg-gradient-to-br from-herb-brown/10 to-herb-gold/10 border-2 border-herb-gold/30">
          <div className="text-center mb-6">
            <h3 className="text-3xl font-serif text-ink mb-3">
              올본한의원
            </h3>
            <p className="text-herb-gold font-medium">
              본질을 관리하는 전문가
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-6 text-center">
            <p className="text-ink/80 leading-relaxed">
              올본한의원은 사상체질 전문 한의원으로,
              당신의 본질에 맞는 맞춤 진료와 관리를 제공합니다.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-8">

            </div>

            <div className="pt-6">
              <a
                href="https://talk.naver.com/ct/wm4veqe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-herb-gold text-white font-medium hover:bg-herb-gold/90 transition-all"
              >
                올본한의원 상담하기
              </a>
            </div>
          </div>
        </section>

        {/* 공유 & 액션 버튼 */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => {
                // 카카오톡 공유 (실제 구현 시 카카오 SDK 필요)
                alert('카카오톡 공유 기능은 배포 후 활성화됩니다')
              }}
              className="px-8 py-3 bg-yellow-400 text-gray-800 font-medium hover:bg-yellow-500 transition-all w-full md:w-auto"
            >
              📱 카카오톡 공유하기
            </button>

            <button
              onClick={() => {
                const url = window.location.href
                navigator.clipboard.writeText(url)
                alert('링크가 복사되었습니다!')
              }}
              className="px-8 py-3 bg-ink text-hanji font-medium hover:bg-ink/90 transition-all w-full md:w-auto"
            >
              🔗 링크 복사하기
            </button>

            <button
              onClick={() => {
                localStorage.removeItem('diagnosisAnswers')
                router.push('/diagnosis')
              }}
              className="px-8 py-3 border-2 border-ink text-ink hover:bg-ink hover:text-hanji transition-all w-full md:w-auto"
            >
              🔄 다시 진단하기
            </button>
          </div>
        </section>

        {/* 광고 영역 */}
        <div className="mb-16">
          <AdSense />
        </div>

        {/* 푸터 */}
        <div className="text-center py-12 border-t border-ink/10">
          <button
            onClick={() => router.push('/')}
            className="px-8 py-3 border-2 border-ink text-ink hover:bg-ink hover:text-hanji transition-all"
          >
            처음으로 돌아가기
          </button>
        </div>

      </div>
    </div>
  )
}
