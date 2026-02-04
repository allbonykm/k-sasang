// 체질 타입 (4가지)
export type Constitution = 'taeeum' | 'soyang' | 'soeum' | 'taeyang'

// 음양 타입 (2가지)
export type YinYang = 'yang' | 'eum'

// 각 질문의 구조
export type QuestionType = 'select' | 'input'

export interface QuestionOption {
  text: string
  id: string // KS-15 uses ID for coefficient lookup
}

export interface InputField {
  id: string
  label: string
  type: 'text' | 'number' | 'select'
  unit?: string
  options?: string[]
}

export interface Question {
  id: string
  step: number
  question: string
  type?: QuestionType
  options?: QuestionOption[]
  inputs?: InputField[]
  gender?: 'male' | 'female'
}

// 1단계(음양) 점수는 더 이상 사용하지 않음 (삭제 예정)
export interface YinYangScore {
  yang?: number
  eum?: number
}

// 2단계(체질) 점수 구조 유지 (호환성)
export interface ConstitutionScore {
  taeeum?: number
  soyang?: number
  soeum?: number
  taeyang?: number
}

// 체질 정보 구조
export interface ConstitutionInfo {
  id: Constitution
  name: {
    ko: string      // 한글명
    en: string      // 영문명
  }
  character: {
    name: string    // 캐릭터 이름
    role: string    // 역할
  }
  personalHerb: {
    ko: string      // 약재 한글명
    en: string      // 약재 영문명
    description: string  // 약재 설명
  }
  traits: string[]       // 성격 특징
  physical: string[]     // 신체 특징
  health: {
    strength: string[]   // 강점
    weakness: string[]   // 약점
    diseases: string[]   // 주의 질병
  }
  lifestyle: {
    food: {
      good: string[]     // 좋은 음식
      avoid: string[]    // 피할 음식
    }
    exercise: string[]   // 추천 운동
    tips: string[]       // 생활 팁
  }
}

// 진단 결과 구조
export interface DiagnosisResult {
  constitution: Constitution
  scores: {
    taeeum: number
    soyang: number
    soeum: number
    taeyang: number
  }
  confidence: number  // 확신도 (0-100%)
}
