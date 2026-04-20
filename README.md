# K-ElecMarket

국내(한국) 전력시장과 **VPP가 실시간 시장에서 수익을 내는 구조**를 설명하는 교육용 웹사이트.
Next.js 15 App Router + TypeScript + Tailwind CSS + next-intl (ko/en) 기반.

## 개발

```bash
npm install
npm run dev
```

`http://localhost:3000` 접속 시 `/ko`로 자동 리다이렉트됩니다. 우측 상단 언어 스위처로 `/en`으로 전환할 수 있습니다.

## 주요 페이지

- `/` — 홈 (개요, 핵심 지표, 네비게이션)
- `/market` — 국내 전력시장 개요 (참여자, 4개 시장, SMP)
- `/real-time` — 실시간 시장 (제주 시범사업, 15분 정산, 임밸런스)
- `/vpp` — VPP 자원 유형, 시장 참여 플로우
- `/revenue` — 수익 스트림 설명 + 인터랙티브 시뮬레이터
- `/glossary` — 주요 용어 정리

## 데이터

`data/` 폴더의 모든 수치는 공개된 KPX/EPSIS SMP 통계의 **범위·추세를 참고해 수동 생성한 샘플**이며 실제 정산치가 아닙니다. 향후 공공데이터 API 연동이 가능한 구조로 설계되었습니다.

## 스크립트

- `npm run dev` — 개발 서버
- `npm run build` — 프로덕션 빌드
- `npm run typecheck` — 타입 검사
