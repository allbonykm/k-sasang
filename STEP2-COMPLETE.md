# ✅ 2단계 완료: 진단 질문 데이터 & 로직

## 🎉 무엇을 만들었나요?

### 1️⃣ 데이터 파일 (총 3개)

**A. questions-step1.json** - 음양 분류 질문 (5문항)
```
외형적 특징으로 양인/음인을 구분
- 성향과 에너지
- 목소리 톤
- 걸음걸이
- 눈빛과 표정
- 스트레스 반응
```

**B. questions-step2.json** - 체질 확정 질문 (7문항)
```
생리적 증상으로 최종 체질 결정
- 땀 (가중치 3 ⭐)
- 소화 (가중치 3 ⭐)
- 한열 (가중치 3 ⭐)
- 손발 체온
- 배변
- 피부
- 수분 섭취
```

**C. constitutions.json** - 4가지 체질 정보
```
각 체질별 상세 정보:
- 캐릭터 (K-Pop Demon Hunters)
- 퍼스널 약재
- 성격/신체 특징
- 건강 정보
- 식이요법
- 운동 추천
- 생활 팁
```

---

### 2️⃣ 코드 파일 (총 2개)

**A. lib/types.ts** - TypeScript 타입 정의
```typescript
// 어떤 데이터 구조를 사용할지 명확하게 정의
- Constitution (체질 4가지)
- Question (질문 구조)
- ConstitutionInfo (체질 정보)
- DiagnosisResult (진단 결과)
```

**B. lib/diagnosis.ts** - 진단 알고리즘
```typescript
// 3개의 주요 함수:

1. calculateYinYang()
   → Step 1 답변으로 양인/음인 분류

2. calculateConstitution()
   → Step 2 답변으로 최종 체질 확정

3. diagnose()
   → 전체 프로세스 실행
```

---

## 🧮 알고리즘 작동 방식

### 예시: 사용자가 진단을 완료했을 때

```javascript
// 사용자의 답변들
const answers = [
  { questionId: 'step1_q1', optionIndex: 0 },  // 외향적
  { questionId: 'step1_q2', optionIndex: 0 },  // 크고 빠른 목소리
  // ... (총 12개 답변)
]

// 진단 실행
const result = diagnose(answers)

// 결과 예시:
{
  constitution: 'soyang',  // 소양인
  scores: {
    taeeum: 15,
    soyang: 28,   // 가장 높음!
    soeum: 12,
    taeyang: 8
  },
  confidence: 45  // 45% 확신도
}
```

---

## 🔢 점수 계산 원리

### 1단계 (음양 분류)
```
질문마다 가중치가 있어요:
- 중요한 질문 = 가중치 3
- 보통 질문 = 가중치 2
- 일반 질문 = 가중치 1

예) "외향적이다" 선택 시
→ 양인 점수 +3 × 가중치 3 = +9점
```

### 2단계 (체질 확정)
```
결정적 문항 (가중치 3):
- 땀: "상쾌하다" → 태음인 +9점
- 소화: "자주 불량" → 소음인 +9점
- 한열: "더위를 탐" → 소양인 +9점

보조 문항 (가중치 1-2):
- 피부, 물 섭취 등
```

---

## 📂 현재 파일 구조

```
k-sasang/
├── data/
│   ├── questions-step1.json     ✅ NEW!
│   ├── questions-step2.json     ✅ NEW!
│   └── constitutions.json       ✅ NEW!
│
├── lib/
│   ├── types.ts                 ✅ NEW!
│   └── diagnosis.ts             ✅ NEW!
│
├── app/
│   ├── page.tsx
│   └── layout.tsx
│
└── package.json
```

---

## 🎯 다음 단계 (3단계)

진단 페이지 UI를 만들 거예요!

**포함될 기능:**
- 질문을 한 번에 하나씩 보여주기
- 진행 바 (Progress Bar)
- 선택지 버튼
- 이전/다음 버튼
- 답변 저장

**준비되면 "3단계 시작"이라고 말씀해주세요!** 🚀
