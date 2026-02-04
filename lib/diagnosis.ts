import { DiagnosisResult } from './types'

// 기본 정보 인터페이스
export interface BasicInfo {
  gender: 'male' | 'female'
  age: number
  height: number
  weight: number
}

// 답변 인터페이스 (옵션 인덱스 또는 입력값)
export interface Answer {
  questionId: string
  optionId?: string // KS-15용 고유 ID (예: q2_opt1)
  inputValues?: BasicInfo // 기본 정보 입력값
}

// KS-15 가중치 (회귀계수) 상수
// 구조: { gender: { questionId: { optionId: { constitution: score } } } }
// TE: 태음, SE: 소음, SY: 소양
const KS15_COEFFICIENTS: any = {
  male: {
    q2: { // 성격 (대범/섬세)
      q2_opt1: { taeeum: 1.621, soeum: -5.496, soyang: 1.444 }, // 대범
      q2_opt3: { taeeum: 3.507, soeum: -3.576, soyang: 7.991 }, // 섬세
    },
    q3: { // 행동 속도
      q3_opt1: { taeeum: -6.467, soeum: 7.432, soyang: -2.687 }, // 빠름
      q3_opt3: { taeeum: 2.829, soeum: -3.087, soyang: 1.342 }, // 느림
    },
    q4: { // 적극성
      q4_opt1: { taeeum: -5.655, soeum: 3.969, soyang: -7.163 }, // 적극적
    },
    q5: { // 외향/내성
      q5_opt1: { taeeum: -3.274, soeum: 3.923, soyang: -7.185 }, // 외향적
      q5_opt3: { taeeum: 2.829, soeum: -3.087, soyang: 5.881 }, // 내성적
    },
    // ... 나머지 문항 가중치 (제공된 데이터 기준)
    q8: { // 소화
      q8_opt1: { taeeum: 1.721, soeum: -4.952, soyang: 1.596 }, // 잘됨
      q8_opt3: { taeeum: -1.721, soeum: 6.943, soyang: -1.596 }, // 안됨
    },
    q10: { // 땀
      q10_opt1: { taeeum: 4.861, soeum: -4.587, soyang: 8.259 }, // 많음
    },
    q11: { // 땀 후 느낌 (남성도 데이터 있음)
      q11_opt1: { taeeum: 2.186, soeum: -3.669, soyang: 6.714 }, // 상쾌
      q11_opt2: { taeeum: -4.997, soeum: 6.039, soyang: -2.592 }, // 피곤
    },
    // Q12는 여성 전용이므로 남성은 Q13(야간뇨) 적용
    q13: { // 야간뇨 (남성 특이)
      // 가중치 데이터가 제공되지 않았으므로 임시로 0 처리하거나 패턴 추정
      // 문항 설명: 야간뇨 0회 -> 소양인 가중치 높음
      q13_opt1: { soyang: 1.894 },
    },
    q14: { // 한열
      q14_opt1: { taeeum: -6.129, soeum: 6.422, soyang: -1.546 }, // 추위 싫음
      q14_opt2: { taeeum: 9.239, soeum: -7.655, soyang: 3.599 }, // 더위 싫음
    },
    q15: { // 물 온도
      q15_opt1: { taeeum: -1.967, soeum: 3.134, soyang: -3.064 }, // 따뜻한 물
    }
  },
  female: {
    // 여성 데이터 (누락된 부분은 남성 경향성 참고하여 임시 설정)
    q2: { // 성격
      q2_opt1: { taeeum: 4.496, soeum: -9.484, soyang: 0 }, // 대범 (SOYANG 누락)
    },
    q3: { // 행동 속도
      q3_opt1: { taeeum: 3.946, soeum: 7.432, soyang: -2.687 }, // 빠름 (SE/SY 남성 동일 임시)
      q3_opt3: { taeeum: -1.495, soeum: -3.087, soyang: 1.342 }, // 느림
    },
    q4: { // 적극성
      q4_opt1: { taeeum: 2.089, soeum: 3.969, soyang: -7.163 }, // 적극 (SE/SY 남성 동일 임시)
    },
    q5: { // 외향/내성
      q5_opt1: { taeeum: 4.404, soeum: 3.923, soyang: -7.185 }, // 외향
      q5_opt3: { taeeum: -5.836, soeum: -3.087, soyang: 5.881 }, // 내성
    },
    q8: { // 소화
      q8_opt1: { taeeum: 2.497, soeum: -5.474, soyang: 1.596 }, // 잘됨
      q8_opt3: { taeeum: -3.839, soeum: 9.004, soyang: -1.596 }, // 안됨
    },
    q10: { // 땀
      q10_opt1: { taeeum: -5.474, soeum: -4.587, soyang: 8.259 }, // 많음
    },
    q11: { // 땀 후 느낌
      q11_opt1: { taeeum: -7.723, soeum: -3.669, soyang: 6.714 }, // 상쾌
      q11_opt2: { taeeum: 5.971, soeum: 6.039, soyang: -2.592 }, // 피곤
    },
    // Q12: 대변 (여성 전용)
    q12: {
      q12_opt1: { soyang: 2.0 }, // 임시: 참기 어려움 -> 소양인 경향
    },
    q14: { // 한열
      q14_opt1: { taeeum: 2.64, soeum: 6.422, soyang: -1.546 }, // 추위 싫음
      q14_opt2: { taeeum: -4.77, soeum: -7.655, soyang: 3.599 }, // 더위 싫음
    },
    q15: { // 물 온도
      q15_opt1: { taeeum: 4.929, soeum: 3.134, soyang: -3.064 }, // 따뜻한 물
    }
  }
}

// 체질량지수(BMI) 계산 및 가중치 (임시 로직)
function getBMIScore(bmi: number, gender: 'male' | 'female'): { taeeum: number, soeum: number, soyang: number } {
  // 간단한 기준: BMI 높음 -> 태음인, 낮음 -> 소음인
  // 실제 KS-15는 연령별 보정이 필요하나 여기서는 성인 기준으로 간소화
  if (bmi >= 25) {
    return { taeeum: 5.0, soeum: -3.0, soyang: 1.0 }
  } else if (bmi >= 23) {
    return { taeeum: 3.0, soeum: -1.0, soyang: 1.0 }
  } else if (bmi <= 18.5) {
    return { taeeum: -5.0, soeum: 5.0, soyang: -2.0 }
  }
  return { taeeum: 0, soeum: 0, soyang: 0 }
}

export function diagnose(answers: Answer[]): DiagnosisResult {
  let scores = { taeeum: 0, soeum: 0, soyang: 0, taeyang: 0 }
  let basicInfo: BasicInfo | undefined

  // 1. 기본 정보 찾기 (q1)
  const q1Answer = answers.find(a => a.questionId === 'q1')
  if (q1Answer && q1Answer.inputValues) {
    // 입력값(한글)을 내부 타입(영어)으로 변환
    const rawGender = q1Answer.inputValues.gender as string
    const normalizedGender = (rawGender === '남성' || rawGender === 'male') ? 'male' : 'female'

    basicInfo = {
      ...q1Answer.inputValues,
      gender: normalizedGender
    }
  } else {
    // 기본 정보 없으면 기본값 (예외 처리)
    basicInfo = { gender: 'male', age: 30, height: 170, weight: 70 }
  }

  // 2. BMI 점수 계산
  const heightM = basicInfo.height / 100
  const bmi = basicInfo.weight / (heightM * heightM)
  const bmiScore = getBMIScore(bmi, basicInfo.gender)

  scores.taeeum += bmiScore.taeeum
  scores.soeum += bmiScore.soeum
  scores.soyang += bmiScore.soyang

  // 3. 문항별 가중치 합산
  const genderKey = basicInfo.gender
  const dictionary = KS15_COEFFICIENTS[genderKey]

  if (!dictionary) {
    console.error(`Missing coefficients for gender: ${genderKey}`)
    return { constitution: 'taeeum', scores, confidence: 0 } // Fail safe
  }

  answers.forEach(ans => {
    if (!ans.optionId) return // 선택형이 아닌 경우 (q1) 패스

    // 해당 문항의 가중치 테이블 확인
    // q2_opt1 -> q2 (문항 ID 추출)
    const questionIdParts = ans.optionId.split('_')
    const questionId = questionIdParts[0] // q2

    if (dictionary[questionId] && dictionary[questionId][ans.optionId]) {
      const w = dictionary[questionId][ans.optionId]
      if (w.taeeum) scores.taeeum += w.taeeum
      if (w.soeum) scores.soeum += w.soeum
      if (w.soyang) scores.soyang += w.soyang
    }
  })

  // 4. 최종 결과 판정 (최댓값)
  let maxScore = -9999
  let resultConstitution: any = 'taeeum'

  // 태양인은 KS-15 로직에서 제외되므로 3가지만 비교
  const targets = ['taeeum', 'soeum', 'soyang'] as const

  targets.forEach(type => {
    if (scores[type] > maxScore) {
      maxScore = scores[type]
      resultConstitution = type
    }
  })

  // 확신도 계산 (Softmax 비슷하게 혹은 단순 비율)
  // 여기서는 단순하게 양수 점수들의 합 비율로 계산 (임시)
  const positiveSum = targets.reduce((acc, t) => acc + (scores[t] > 0 ? scores[t] : 0), 0)
  const confidence = positiveSum > 0 ? Math.round((maxScore / positiveSum) * 100) : 50

  return {
    constitution: resultConstitution,
    scores,
    confidence
  }
}
