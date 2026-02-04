# 🚀 Vercel 배포 가이드

## 📋 사전 준비

### 1. GitHub 계정
- https://github.com 에서 계정 만들기 (무료)

### 2. Vercel 계정  
- https://vercel.com 에서 계정 만들기 (무료)
- GitHub 계정으로 로그인 추천

---

## 📁 1단계: GitHub에 코드 업로드

### 방법 1: GitHub Desktop 사용 (초보자 추천)

**1.1 GitHub Desktop 설치**
- https://desktop.github.com 에서 다운로드
- 설치 후 GitHub 계정으로 로그인

**1.2 저장소 만들기**
```
1. GitHub Desktop 열기
2. File → New Repository
3. 이름: k-sasang
4. Local Path: 프로젝트 폴더 선택
5. Create Repository 클릭
```

**1.3 코드 업로드**
```
1. 좌측 하단에 모든 파일 체크됨 확인
2. Summary: "Initial commit" 입력
3. Commit to main 클릭
4. 상단 Publish repository 클릭
5. Public/Private 선택 (Public 추천)
6. Publish 클릭
```

### 방법 2: 명령어 사용 (경험자용)

```bash
# 1. Git 초기화
cd k-sasang
git init

# 2. 파일 추가
git add .

# 3. 커밋
git commit -m "Initial commit"

# 4. GitHub에 저장소 만들기
# (GitHub 웹사이트에서 New Repository 클릭)

# 5. 원격 저장소 연결
git remote add origin https://github.com/your-username/k-sasang.git

# 6. 업로드
git branch -M main
git push -u origin main
```

---

## 🚀 2단계: Vercel 배포

### 2.1 Vercel 로그인
```
1. https://vercel.com 접속
2. "Sign Up" 또는 "Login"
3. "Continue with GitHub" 클릭
4. GitHub 계정으로 로그인
```

### 2.2 프로젝트 Import
```
1. 대시보드에서 "Add New..." → "Project" 클릭
2. "Import Git Repository" 섹션 찾기
3. k-sasang 저장소 선택
4. "Import" 클릭
```

### 2.3 배포 설정
```
Project Name: k-sasang (또는 원하는 이름)
Framework Preset: Next.js (자동 감지됨)
Root Directory: ./
Build Command: (자동) next build
Output Directory: (자동) .next
Install Command: (자동) npm install

Environment Variables: (나중에 추가 가능)
- 지금은 비워두세요

"Deploy" 버튼 클릭!
```

### 2.4 배포 완료
```
⏳ 배포 진행 중... (약 2-3분 소요)

✅ 배포 완료!

🎉 축하합니다! 
URL: https://k-sasang-xxxxx.vercel.app
```

---

## 🔗 3단계: 도메인 확인

### 자동 생성된 URL
```
https://k-sasang-xxxxx.vercel.app
```

이 URL을 브라우저에서 열어보세요!

### ✅ 체크리스트
- [ ] 메인 페이지 잘 보임
- [ ] 진단 페이지 작동
- [ ] 결과 페이지 작동
- [ ] 모바일에서도 확인

---

## 🎨 4단계: 커스텀 도메인 (선택사항)

### 도메인 구매
```
추천 사이트:
- Namecheap: https://www.namecheap.com
- GoDaddy: https://www.godaddy.com
- 가비아: https://www.gabia.com (한국)

예시: k-sasang.com ($10-15/년)
```

### Vercel에 도메인 연결
```
1. Vercel 프로젝트 → Settings
2. Domains 탭
3. "Add Domain" 클릭
4. 구매한 도메인 입력 (예: k-sasang.com)
5. 안내에 따라 DNS 설정
6. 완료! (전파까지 최대 48시간)
```

---

## 📊 5단계: Google AdSense 신청

### 사전 조건
- [ ] 사이트 배포 완료
- [ ] 콘텐츠가 있어야 함 (체질 진단 제공 중)
- [ ] 최소 일주일 이상 운영 (추천)
- [ ] Google 계정

### 신청 방법

**5.1 AdSense 가입**
```
1. https://www.google.com/adsense 접속
2. "시작하기" 클릭
3. 웹사이트 URL 입력: https://k-sasang-xxxxx.vercel.app
4. 이메일 선택
5. 약관 동의
```

**5.2 사이트 연결**
```
1. AdSense 코드 복사
2. k-sasang 프로젝트 → app/layout.tsx 열기
3. <head> 섹션에 코드 붙여넣기
4. GitHub에 푸시
5. Vercel 자동 재배포
```

**5.3 승인 대기**
```
⏳ 검토 기간: 보통 1-2주
📧 이메일로 결과 통보

✅ 승인되면:
- 광고 단위 만들기
- .env.local에 ID 추가
- 광고 게재 시작
```

---

## 🔧 6단계: 환경 변수 설정

### Vercel에서 설정
```
1. Vercel 프로젝트 → Settings
2. Environment Variables 탭
3. 추가:

Name: NEXT_PUBLIC_ADSENSE_ID
Value: ca-pub-XXXXXXXXXX (AdSense ID)

4. "Save" 클릭
5. Deployments → 최신 배포 → "Redeploy"
```

---

## 📈 7단계: Google Analytics (선택사항)

### 설정 방법
```
1. https://analytics.google.com 접속
2. 속성 만들기
3. 추적 ID 받기 (G-XXXXXXXXXX)
4. Vercel 환경 변수에 추가:
   Name: NEXT_PUBLIC_GA_ID
   Value: G-XXXXXXXXXX
```

---

## 🔄 8단계: 자동 배포 설정

### GitHub → Vercel 자동 연동

```
✅ 이미 설정됨!

작동 방식:
1. 코드 수정
2. GitHub에 푸시
3. Vercel이 자동 감지
4. 자동 배포 (2-3분)
5. 완료!
```

### 코드 수정 → 배포 흐름
```bash
# 1. 코드 수정
# (VSCode나 에디터에서)

# 2. Git 커밋
git add .
git commit -m "기능 추가"

# 3. GitHub에 푸시
git push

# 4. Vercel이 자동 배포!
# 이메일로 완료 알림 받음
```

---

## 🐛 문제 해결

### 배포 실패
```
원인: 빌드 에러
해결:
1. 로컬에서 테스트
   npm run build
2. 에러 수정
3. 다시 푸시
```

### 페이지가 안 보임
```
원인: 환경 변수 또는 파일 경로
해결:
1. Vercel 로그 확인
2. Function Logs 탭
3. 에러 메시지 확인
```

### 광고가 안 보임
```
원인: AdSense 미승인 또는 설정 오류
확인:
1. AdSense 승인 상태
2. 환경 변수 설정
3. 코드 배포 확인
```

---

## 📊 배포 체크리스트

### 기본 배포
- [ ] GitHub 저장소 생성
- [ ] Vercel 계정 생성
- [ ] 프로젝트 Import
- [ ] 배포 성공
- [ ] URL 접속 가능

### SEO 최적화
- [ ] 메타 태그 설정
- [ ] robots.txt 추가
- [ ] sitemap.xml 생성
- [ ] Open Graph 설정

### 수익화
- [ ] AdSense 신청
- [ ] 승인 대기
- [ ] 광고 코드 추가
- [ ] 환경 변수 설정

### 분석
- [ ] Google Analytics 설정
- [ ] 방문자 추적
- [ ] 전환율 측정

---

## 🎉 완료!

배포가 완료되었습니다! 🎊

**다음 할 일:**
1. 친구들에게 공유
2. SNS 홍보
3. 사용자 피드백 수집
4. 기능 개선

**URL:**
https://k-sasang-xxxxx.vercel.app

---

## 💡 팁

### 무료 홍보 방법
- 네이버 카페, 블로그 소개
- 페이스북 그룹 공유
- 인스타그램 스토리
- 카카오톡 단체방

### 수익 최적화
- 광고 위치 테스트
- 사용자 경험 개선
- 트래픽 증가 노력
- 정기적 콘텐츠 업데이트

---

**축하합니다! 실제 서비스 런칭 완료!** 🚀
