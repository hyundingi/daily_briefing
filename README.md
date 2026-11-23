# 경영기획팀 Insight Board

경쟁사 공시·뉴스, 약기회 실적, 국책과제 공고와 팀 일정을 한곳에서 확인하는 업무 대시보드입니다.

[서비스 바로가기](https://competitor-newsletter.hyundingi.workers.dev) · [기능명세서](기능명세서.md)

## 1. 현재 주요 기능

### 1.1 경쟁사 공시·뉴스

- 제약사 10개사의 DART 공시와 NAVER API HUB 뉴스를 수집합니다.
- 최근 30일 내 수집한 데이터를 기업별·검색어별로 조회합니다.
- 뉴스는 유사 기사 묶음과 최신순·기업순 정렬을 지원합니다.
- 원문 링크와 저장된 Gemini AI 요약을 확인할 수 있습니다.

대상 기업: 동아에스티, 한미약품, 종근당, 유한양행, 녹십자, 제일약품, 대웅제약, 보령, JW중외제약, 일동제약.

### 1.2 약기회 실적 분석

- 사내 엑셀에서 추출한 회원사별 목표·실적을 비교합니다.
- 연도·월·회원사 및 ETC·OTC·수출·기타 사업구분을 선택합니다.
- 당월·누적 실적과 목표 달성률, 회사별 월간 추이·증감사유를 확인합니다.

### 1.3 국책과제·지원사업 공고

- 기업마당, NTIS 공고 RSS, K-Startup, IRIS, KHIDI 수집 경로를 지원합니다.
- 출처·주제·검색어로 필터링하고 최신순·마감순으로 조회합니다.
- 모집 상태, 마감일, 지원내용과 원문 링크를 확인합니다.

### 1.4 팀 일정·대시보드(예정)

- Google Calendar의 오늘 일정을 조회합니다.
- 오늘 공시·뉴스·일정과 모집중 공고 건수를 한눈에 확인합니다.
- 마지막 데이터 업데이트 시각을 표시합니다.

### 1.5 뉴스레터·아카이브

- 마지막 발송 이후 새로 수집된 공시·뉴스로 뉴스레터를 생성합니다.
- GitHub Actions에서 평일 오전 8시 10분(KST)에 SMTP 발송을 실행하도록 설정돼 있습니다.
- 신규 항목이 없으면 발송을 생략하고, 기존 미발송 뉴스레터가 있으면 재사용합니다.
- 발송 완료된 뉴스레터를 아카이브에서 조회합니다.

## 2. 구현·연동 상태

O: 구현·사용 확인 / X: 미완료·미사용 또는 확인 전

| 기능 | 구현 | 현재 사용 확인 | 사용 단계 | 남은 작업 |
| --- | :---: | :---: | --- | --- |
| 공시·뉴스 | O | O | 현재 운영 | — |
| 약기회 실적 | O | O | 현재 조회 가능 · 보안 작업 후 내부 활용 확대 | 접근 권한 확인 |
| 지원사업 공고 | O | O | 현재 운영 | 출처별 수집 점검 |
| 공시·뉴스별 AI 요약 | O | X | 공시 카드의 AI 요약 영역·뉴스 카드의 요약문·뉴스레터 항목에 표시 | 저장된 요약이 있는 항목에만 적용 · 신규 생성 결과 확인 |
| 뉴스레터 자동 발송 | O | X | 발송 검증 후 사용 | 예약 실행·메일 수신 확인 |
| 뉴스레터 아카이브 | O | O | 현재 운영 | — |
| Google Calendar | O | X | 보안 작업 후 사용 예정 | 연결 확인 완료 · 사용 전 권한 점검 |
| DART 재무비교 | O | X | 데이터 연동 후 사용 | 재무 데이터 수집 |
| 손익·자금현황 | O | X | 보안 작업 후 사용 | 메뉴 연결·보고서 업로드 |

확인 기준: 2026-11-23, 저장소 코드 및 운영 조회 API. 현재 사용 O는 데이터·조회 확인 기준이며, X가 기능 부재를 뜻하지는 않습니다. 보안 작업 후 사용은 내부자료 접근 권한을 적용한 뒤 사용하는 기준으로, 보안 완료 여부는 별도 확인이 필요합니다.

## 3. 운영 구조

### 3.1 데이터 수집·조회

```mermaid
flowchart LR
    API["DART · NAVER · 지원사업 공고"] -->|수집| Worker["Cloudflare Worker"]
    Excel["사내 실적 엑셀"] --> Collector["Python 로컬 수집기"]
    Collector -->|추출 데이터 업로드| Worker
    Worker -->|신규 공시·뉴스| AI["Gemini 요약"]
    AI -->|요약 결과| Worker
    Worker <-->|저장·조회| DB[("D1 데이터베이스")]
    Worker --- KV["KV · 수집 중복 실행 방지"]
    Worker --> Dashboard["React 대시보드"]
    Calendar["Google Calendar"] -->|오늘 일정 조회| Worker
```

### 3.2 뉴스레터 발송

```mermaid
flowchart LR
    Actions["GitHub Actions<br/>평일 08:10 KST"] -->|수집·생성 요청| Worker["Worker · 뉴스레터 HTML 생성"]
    DB[("D1 · 신규 항목·저장 요약")] --> Worker
    Worker -->|발송할 HTML| Sender["Python 메일 발송기"]
    Sender --> SMTP["SMTP 메일 발송"]
    Sender -->|발송 성공 후 완료 통지| Worker
    Worker -->|HTML·발송 상태 저장| DB
    DB --> Archive["발송 아카이브 조회"]
```

### 3.3 수집 주기·보관

- 공시·뉴스: 30분 간격 수집 설정
- 지원사업 공고: 매일 오전 7시 30분(KST) 수집 설정
- 공시·뉴스·요약·공고·재무·뉴스레터 등: 일반 업데이트 시 30일 보관 기준 적용
- 약기회 실적: 조회 연도에 별도 범위 적용. 상세 정책은 기능명세서 참고

## 4. 실행·배포

### 4.1 Worker

1. `worker/wrangler.toml.example`을 `worker/wrangler.toml`로 복사합니다.
2. D1 `DB`, KV `BRIEFING_KV` 바인딩과 API 키·`UPDATE_PASSWORD`를 설정합니다.
3. 의존성을 설치하고 DB 마이그레이션 후 배포합니다.

```powershell
cd worker
pnpm install
pnpm exec wrangler d1 migrations apply competitor-newsletter-db --remote
pnpm deploy
```

주요 설정: `DART_API_KEY`, `NAVER_API_HUB_CLIENT_ID`, `NAVER_API_HUB_CLIENT_SECRET`, `GEMINI_API_KEY`, `UPDATE_PASSWORD`.

### 4.2 약기회 실적 수집

Python 3.12 환경에서 저장소 루트의 `.env.example`을 참고해 Worker 주소와 인증값을 설정합니다.

```powershell
python -m pip install -r requirements.txt
python -m src.industry_performance_collector --file "실적.xlsx" --dry-run
python -m src.industry_performance_collector --file "실적.xlsx"
```

### 4.3 뉴스레터 발송

GitHub Actions에 Worker 인증값, SMTP 설정, `MAIL_FROM`·`MAIL_TO`를 등록합니다. Cloudflare Access를 사용하는 경우 서비스 토큰도 설정합니다.

상세 설정: [Worker 안내](worker/README.md) · [자동 발송 설정](.github/workflows/daily-newsletter.yml)

## 5. 폴더 구조

```text
daily_briefing/
├─ worker/src/                 # 화면·API·수집·AI 요약
├─ worker/migrations/          # D1 테이블
├─ src/                        # 메일 발송·외부 수집기·기존 Python 파이프라인
├─ company_profiles/           # 회사별 참고 정보
├─ .github/workflows/          # 뉴스레터 예약 실행
└─ daily_briefing.py            # 기존 Python 파이프라인 진입점
```
