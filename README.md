# K-사상체질 프로젝트 🌿

> 당신의 본질을 닮은 퍼스널 약재를 찾는 사상체질 진단 서비스

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8)](https://tailwindcss.com/)

---

## 📖 프로젝트 소개

K-사상체질은 한의학 기반 사상체질 진단 서비스입니다.
- 🏥 **KIOM 데이터** 기반 정확한 진단
- 🎮 **K-Pop Demon Hunters** 캐릭터 페르소나
- 🎨 **미니멀리즘** 디자인
- 💰 **Google AdSense** 수익 모델

---

## ✨ 주요 기능

### 1. 2단계 진단 시스템
- **Step 1**: 음양 분류 (5문항)
- **Step 2**: 체질 확정 (7문항)

### 2. 맞춤 결과 제공
- 4가지 체질별 캐릭터 매칭
- 퍼스널 약재 추천
- 식이요법 & 운동 가이드
- 생활 팁

### 3. 사용자 경험
- 반응형 디자인 (모바일/PC)
- 부드러운 애니메이션
- 진행 상황 표시
- 공유 기능

---

## 🚀 빠른 시작

### 필수 조건
- Node.js 18.0 이상

### 설치 및 실행

```bash
# 1. 프로젝트 폴더로 이동
cd k-sasang

# 2. 패키지 설치
npm install

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저에서 열기
# http://localhost:3000
```

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 실행
npm start
```

---

## 📁 프로젝트 구조

```
k-sasang/
├── app/                    # Next.js 페이지
│   ├── page.tsx           # 메인
│   ├── diagnosis/         # 진단
│   └── result/            # 결과
├── components/            # 재사용 컴포넌트
├── data/                  # JSON 데이터
├── lib/                   # 로직 & 타입
├── public/                # 정적 파일
└── README.md
```

---

## 🎨 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (예정)

---

## 📊 체질별 정보

| 체질 | 캐릭터 | 퍼스널 약재 |
|------|--------|------------|
| 태음인 | 현 (Hyun) | 녹용 |
| 소양인 | 민호 (Minho) | 숙지황 |
| 소음인 | 서윤 (Seoyun) | 당귀 |
| 태양인 | 지아 (Zia) | 오가피 |

---

## 🔧 개발 가이드

### 질문 데이터 수정
```
data/questions-step1.json  # 음양 분류
data/questions-step2.json  # 체질 확정
```

### 체질 정보 수정
```
data/constitutions.json
```

### 진단 로직 수정
```
lib/diagnosis.ts
```

---

## 📈 완성도

```
✅ 프로젝트 설정      100%
✅ 데이터 구조        100%
✅ 진단 알고리즘      100%
✅ UI/UX 디자인       100%
✅ 반응형 레이아웃    100%
⬜ 배포              0%
⬜ 광고 연동          0%
```

---

## 📄 라이선스

MIT License

---

## 👥 제작

- 데이터 출처: KIOM (한국한의학연구원)
- 캐릭터: K-Pop Demon Hunters

---

**Made with ❤️ and Korean Traditional Medicine**
