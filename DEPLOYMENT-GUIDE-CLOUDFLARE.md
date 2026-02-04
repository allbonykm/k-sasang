# ☁️ Cloudflare Tunnel 배포 가이드 (웹 대시보드 방식)

이메일 인증 문제로 **로그인이 안 될 때 가장 확실한 해결 방법**입니다.
복잡한 명령어 대신 **웹사이트(Zero Trust 대시보드)**에서 클릭 몇 번으로 해결합니다.

## � 1단계: 서버 실행 (기존과 동일)

먼저 로컬 서버가 켜져 있어야 합니다.

```powershell
# 1. 빌드 (안 했으면)
npm run build

# 2. 실행 (포트 3004)
npm start -- -p 3004
```

---

## 🚇 2단계: 웹에서 터널 생성 (이메일 인증 불필요)

이 방식은 터미널에서 로그인할 필요가 없습니다.

### 2.1 Cloudflare Zero Trust 접속
1.  [Cloudflare Zero Trust 대시보드](https://one.dash.cloudflare.com/)에 접속합니다.
2.  로그인합니다. (처음이라면 'Zero Trust' 무료 플랜을 활성화하세요)

### 2.2 터널 만들기
1.  좌측 메뉴: **Networks** -> **Tunnels** 클릭
2.  **[Create a tunnel]** 버튼 클릭
3.  Connector Type: **Cloudflared** 선택 -> [Next]
4.  Tunnel name: `k-sasang` 입력 -> [Save Tunnel]

### 2.3 커넥터 설치 및 실행 (원클릭)
1.  **"Choose your environment"**에서 **Windows** 아이콘 클릭.
2.  아래에 나오는 **"Install and run firewall"** 박스 안의 명령어를 복사하세요.
    *   `cloudflared.exe service install eyJh...` 처럼 생긴 긴 명령어입니다.
3.  **PowerShell(관리자 권한)**을 열고 복사한 명령어를 붙여넣고 엔터!
    *   *이 한 줄로 설치, 로그인, 서비스 등록이 한 번에 끝납니다.*
4.  웹 페이지 하단에 "Connector status: Connected"라고 뜨면 [Next] 클릭.

---

## 🌐 3단계: 도메인 연결 (웹에서 설정)

여전히 웹 페이지(Public Hostname 탭)에서 진행합니다.

1.  **[Add a public hostname]** 클릭
2.  **Subdomain**: `kss`
3.  **Domain**: `olbone.com` 선택
4.  **Service** (중요!):
    *   Type: **HTTP**
    *   URL: **localhost:3004**
5.  **[Save Hostname]** 클릭

---

## 🎉 완료!

이제 설정이 끝났습니다.
스마트폰이나 다른 PC에서 `https://kss.olbone.com` 으로 접속해보세요.

**장점:**
*   `config.yml`, `cert.pem` 파일 관리 불필요
*   이메일 인증 문제 해결
*   PC 재부팅 시 자동 실행됨

### ⚠️ 주의사항 (필독)
**이 방식은 현재 사용 중인 PC가 서버 역할을 합니다.**
따라서 **노트북(PC)을 끄거나 절전 모드로 들어가면 사이트 접속이 중단됩니다.**
24시간 운영하려면:
1.  이 PC를 계속 켜두거나
2.  **Vercel** 같은 클라우드 호스팅(무료)을 사용하는 것이 좋습니다.
