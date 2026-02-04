// 진단 로직 테스트

// 예시 답변 1: 소양인이 나올 것으로 예상되는 답변
const soyangAnswers = [
  // Step 1: 양인 성향
  { questionId: 'step1_q1', optionIndex: 0 }, // 외향적
  { questionId: 'step1_q2', optionIndex: 0 }, // 크고 빠른 목소리
  { questionId: 'step1_q3', optionIndex: 0 }, // 빠르게 움직임
  { questionId: 'step1_q4', optionIndex: 0 }, // 강렬한 눈빛
  { questionId: 'step1_q5', optionIndex: 0 }, // 바로 표출
  
  // Step 2: 소양인 특징
  { questionId: 'step2_q1', optionIndex: 1 }, // 땀 보통
  { questionId: 'step2_q2', optionIndex: 0 }, // 소화 잘됨
  { questionId: 'step2_q3', optionIndex: 0 }, // 더위를 탐
  { questionId: 'step2_q4', optionIndex: 0 }, // 손발 따뜻
  { questionId: 'step2_q5', optionIndex: 0 }, // 변비 없음
  { questionId: 'step2_q6', optionIndex: 1 }, // 트러블 가끔
  { questionId: 'step2_q7', optionIndex: 1 }, // 찬물 선호
]

// 예시 답변 2: 소음인이 나올 것으로 예상되는 답변
const soeumAnswers = [
  // Step 1: 음인 성향
  { questionId: 'step1_q1', optionIndex: 2 }, // 내향적
  { questionId: 'step1_q2', optionIndex: 2 }, // 부드러운 목소리
  { questionId: 'step1_q3', optionIndex: 2 }, // 천천히 움직임
  { questionId: 'step1_q4', optionIndex: 2 }, // 온화한 인상
  { questionId: 'step1_q5', optionIndex: 2 }, // 속으로 삭임
  
  // Step 2: 소음인 특징
  { questionId: 'step2_q1', optionIndex: 2 }, // 땀 불편
  { questionId: 'step2_q2', optionIndex: 2 }, // 소화불량
  { questionId: 'step2_q3', optionIndex: 2 }, // 추위를 탐
  { questionId: 'step2_q4', optionIndex: 2 }, // 수족냉증
  { questionId: 'step2_q5', optionIndex: 2 }, // 변비
  { questionId: 'step2_q6', optionIndex: 2 }, // 민감한 피부
  { questionId: 'step2_q7', optionIndex: 2 }, // 따뜻한 물
]

// 예시 답변 3: 태음인이 나올 것으로 예상되는 답변
const taeeumAnswers = [
  // Step 1: 양인이지만 묵직한 성향
  { questionId: 'step1_q1', optionIndex: 1 }, // 약간 외향적
  { questionId: 'step1_q2', optionIndex: 0 }, // 크고 분명한 목소리
  { questionId: 'step1_q3', optionIndex: 1 }, // 보통 속도
  { questionId: 'step1_q4', optionIndex: 1 }, // 평범한 인상
  { questionId: 'step1_q5', optionIndex: 1 }, // 상황에 따라
  
  // Step 2: 태음인 특징
  { questionId: 'step2_q1', optionIndex: 0 }, // 땀 상쾌
  { questionId: 'step2_q2', optionIndex: 0 }, // 소화 잘됨
  { questionId: 'step2_q3', optionIndex: 1 }, // 둘 다 괜찮음
  { questionId: 'step2_q4', optionIndex: 1 }, // 보통 체온
  { questionId: 'step2_q5', optionIndex: 0 }, // 변비 없음
  { questionId: 'step2_q6', optionIndex: 0 }, // 건조한 피부
  { questionId: 'step2_q7', optionIndex: 0 }, // 물 많이 안 마심
]

console.log('='.repeat(60))
console.log('K-사상체질 진단 로직 테스트')
console.log('='.repeat(60))

console.log('\n📋 테스트 케이스:')
console.log('1. 소양인 예상 답변')
console.log('2. 소음인 예상 답변')
console.log('3. 태음인 예상 답변')

console.log('\n✅ 테스트 준비 완료!')
console.log('\n💡 다음 단계:')
console.log('   npm run dev 실행 후 브라우저에서 테스트하세요')
console.log('   http://localhost:3000')

module.exports = {
  soyangAnswers,
  soeumAnswers,
  taeeumAnswers
}
