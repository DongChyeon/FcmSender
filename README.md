# FCM Sender

https://github.com/user-attachments/assets/5d1d1ff7-54ce-460e-b0af-a65125bb7286

Firebase Console에서는 커스텀 데이터 페이로드를 포함한 FCM 메시지를 보낼 수 없습니다.
FCM Sender는 `notification`, `data` 필드를 자유롭게 구성하여 여러 디바이스에 동시에 발송할 수 있는 데스크톱 앱입니다.

---

## 1단계 — Firebase 서비스 계정 JSON 발급

서비스 계정 JSON은 Firebase Admin SDK가 FCM 메시지를 발송할 때 사용하는 인증 키입니다.

### 1-1. Firebase Console 접속

[https://console.firebase.google.com](https://console.firebase.google.com) 에 접속한 뒤, FCM을 사용할 프로젝트를 선택합니다.

### 1-2. 프로젝트 설정 열기

좌측 상단의 **톱니바퀴 아이콘** > **프로젝트 설정**을 클릭합니다.

```
Firebase Console
└── [프로젝트 선택]
    └── 좌측 상단 톱니바퀴 아이콘
        └── 프로젝트 설정
```

### 1-3. 서비스 계정 탭 이동

**프로젝트 설정** 화면에서 상단 탭 중 **서비스 계정(Service accounts)** 을 클릭합니다.

### 1-4. 새 비공개 키 생성

페이지 하단의 **"새 비공개 키 생성(Generate new private key)"** 버튼을 클릭합니다.
확인 팝업이 나타나면 **"키 생성(Generate key)"** 을 클릭합니다.

> **주의:** 이 JSON 파일은 프로젝트의 관리자 권한을 가집니다.
> 외부에 노출되거나 버전 관리 시스템(git)에 커밋되지 않도록 주의하세요.

### 1-5. JSON 파일 저장

다운로드된 파일(예: `my-project-firebase-adminsdk-xxxxx.json`)을 안전한 로컬 경로에 저장합니다.

```json
// 파일 내부 구조 예시
{
  "type": "service_account",
  "project_id": "my-project",
  "private_key_id": "...",
  "private_key": "-----BEGIN RSA PRIVATE KEY-----\n...",
  "client_email": "firebase-adminsdk-xxxxx@my-project.iam.gserviceaccount.com",
  ...
}
```

---

## 2단계 — FCM Sender 앱 설치

1. 빌드된 `.dmg` 파일을 열어 `FCM Sender.app`을 `/Applications` 폴더로 드래그합니다.
2. 처음 실행 시 macOS Gatekeeper 경고가 나타나면 **시스템 설정 > 개인 정보 보호 및 보안** 에서 허용합니다.

---

## 3단계 — 서비스 계정 불러오기

앱 상단의 **"서비스 계정 불러오기"** 버튼을 클릭하고, 1단계에서 저장한 JSON 파일을 선택합니다.

- 성공 시: 파일 이름과 `프로젝트 ID`가 표시됩니다.
- 실패 시: 오류 메시지가 표시됩니다. JSON 파일이 올바른 서비스 계정 파일인지 확인하세요.

선택한 경로는 앱 종료 후에도 자동으로 저장되어, 다음 실행 시 자동으로 다시 불러옵니다.

---

## 4단계 — FCM 토큰 등록

FCM 토큰은 메시지를 수신할 디바이스를 식별하는 고유 문자열입니다.

### 토큰 추가 방법

1. 토큰 입력 필드에 FCM 디바이스 토큰을 붙여넣습니다.
2. **"추가"** 버튼을 클릭하거나 `Enter` 키를 누릅니다.
3. 여러 토큰을 추가하면 **동시에 모든 디바이스**에 발송됩니다.

### FCM 토큰 확인 방법

| 환경 | 확인 방법 |
|------|-----------|
| Android | `FirebaseMessaging.getInstance().getToken()` 로그 출력 |
| iOS | `Messaging.messaging().token` 로그 출력 |
| Web | `getToken(messaging, { vapidKey: '...' })` |

> 등록된 토큰은 앱을 종료해도 저장됩니다. 삭제하려면 토큰 옆 **×** 버튼을 클릭하세요.

---

## 5단계 — 메시지 유형 선택

| 유형 | 설명 |
|------|------|
| **Notification** | 시스템 알림 트레이에 표시되는 푸시 알림. `title`, `body`를 포함합니다. |
| **Data** | 앱이 직접 처리하는 데이터 전용 메시지. 알림 트레이에 표시되지 않습니다. |

> Notification 유형을 선택해도 Data 페이로드를 함께 추가할 수 있습니다.

---

## 6단계 — 메시지 내용 입력

### Notification 유형

| 필드 | 설명 |
|------|------|
| 제목(Title) | 알림 제목 |
| 내용(Body) | 알림 본문 |

### Data 페이로드

**KV 에디터** 탭과 **JSON 에디터** 탭 중 선택하여 입력할 수 있습니다.

#### KV 에디터

키-값 쌍을 행 단위로 입력합니다.

```
key1  →  value1
key2  →  value2
```

`+ 행 추가` 버튼으로 항목을 추가하고, 각 행 오른쪽 **×** 버튼으로 삭제합니다.

#### JSON 에디터

JSON 형식으로 직접 입력합니다.

```json
{
  "screen": "order_detail",
  "orderId": "12345",
  "badge": "3"
}
```

> **주의:** FCM의 `data` 필드는 모든 값이 **문자열(string)** 이어야 합니다.
> 숫자나 boolean도 따옴표로 감싸야 합니다.

---

## 7단계 — 프리셋 저장 및 불러오기 (선택)

자주 사용하는 메시지 구성을 프리셋으로 저장해두면 편리합니다.

### 저장

1. 원하는 메시지 구성을 입력합니다.
2. **프리셋** 패널의 이름 입력 필드에 이름을 입력합니다.
3. **"저장"** 버튼을 클릭합니다.

### 불러오기

1. 드롭다운에서 저장된 프리셋을 선택합니다.
2. **"불러오기"** 버튼을 클릭합니다.
3. 메시지 유형, 제목, 내용, 데이터 페이로드가 자동으로 채워집니다.

### 삭제

불러오기 버튼 옆 **"삭제"** 버튼을 클릭합니다.

---

## 8단계 — 발송

**"FCM 발송"** 버튼을 클릭합니다.

### 발송 가능 조건

아래 조건이 모두 충족되어야 버튼이 활성화됩니다.

- [x] 서비스 계정이 정상적으로 로드됨
- [x] FCM 토큰이 1개 이상 등록됨
- [x] JSON 에디터에 문법 오류 없음

### 결과 확인

발송 후 하단에 결과가 표시됩니다.

| 결과 | 표시 |
|------|------|
| 전체 성공 | 녹색 — "전체 N개 발송 성공" |
| 일부 실패 | 노란색 — "N개 성공 / N개 실패" (토큰별 상세 표시) |
| 전체 실패 | 빨간색 — 오류 메시지 |

### 주요 오류 코드

| 오류 | 원인 |
|------|------|
| `registration-token-not-registered` | 토큰이 만료되었거나 앱이 삭제됨 |
| `invalid-argument` | 토큰 형식이 잘못됨 |
| `internal-error` | Firebase 서버 오류 (잠시 후 재시도) |
| `Request entity was not found` | 프로젝트 ID가 일치하지 않거나 FCM API가 비활성화됨 |

---

## 개발 및 빌드

### 요구 사항

- Node.js 18 이상
- npm 9 이상

### 의존성 설치

```bash
npm install
```

### 개발 모드 실행

```bash
npm run dev
```

Electron 창이 열리며 Hot Reload가 활성화됩니다.

### 타입 검사

```bash
npm run typecheck
```

### 배포 빌드

플랫폼별로 패키징된 설치 파일이 `dist/` 폴더에 생성됩니다.

| 명령어 | 대상 | 결과물 |
|--------|------|--------|
| `npm run build:mac` | macOS | `.dmg` |
| `npm run build:win` | Windows | `.exe` (NSIS 인스톨러) |
| `npm run build:linux` | Linux | `.AppImage`, `.deb`, `.snap` |

```bash
# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux
```

> **참고:** Windows 빌드는 Windows 환경 또는 Wine이 설치된 환경에서, Linux 빌드는 Linux 환경에서 실행하는 것을 권장합니다. macOS에서 크로스 컴파일 시 일부 네이티브 모듈이 정상 동작하지 않을 수 있습니다.

### 압축 해제 빌드 (디버깅용)

설치 파일 없이 폴더 형태로 추출하려면:

```bash
npm run build:unpack
```

`dist/` 하위에 압축 해제된 앱 폴더가 생성됩니다.

---

## 문제 해결

### 서비스 계정 로드 실패

- JSON 파일이 Firebase Console에서 발급된 **서비스 계정** 파일인지 확인
- `type: "service_account"` 필드가 있는지 확인
- 파일이 손상되지 않았는지 확인 (완전한 JSON 형식)

### FCM API가 비활성화된 경우

Firebase Console > **빌드 > Cloud Messaging** 메뉴에서 **Firebase Cloud Messaging API(V1)** 가 활성화되어 있는지 확인합니다.
비활성화 상태라면 **Google Cloud Console** ([console.cloud.google.com](https://console.cloud.google.com)) 에서 해당 프로젝트의 **Firebase Cloud Messaging API**를 활성화하세요.

### 앱이 실행되지 않는 경우 (macOS)

터미널에서 아래 명령을 실행한 뒤 앱을 다시 실행하세요:

```bash
xattr -cr "/Applications/FCM Sender.app"
```
