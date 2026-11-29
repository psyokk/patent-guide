# 특허 출원 인터랙티브 가이드

"내 아이디어, 특허 받을 수 있을까?" — 몇 가지 질문에 답하면 맞는 보호 수단(특허·디자인권·상표권)과 다음에 할 일을 알려주는 사이트.

- **자가진단**: 보호 수단(특허·디자인·상표·복합) → 발명인지, 구체성, 신규성, 공개 여부, 진보성, 권리 관계(공동·직무발명), 출원 형태
- **결과 통지서**: 항목별 의견, 답에 따라 달라지는 '다음에 할 일', 인쇄/PDF 저장
- **출원 절차 타임라인**과 **놓치면 안 되는 기한**
- **FAQ**

글꼴: 본문 Pretendard(npm `pretendard`, 동적 서브셋), 제목 Noto Serif KR.

> 일반적인 정보 제공용이며 법률 자문이 아닙니다.

## 기술 스택

Next.js (static export) · Tailwind CSS · Motion · GSAP ScrollTrigger · Spline

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인. 문구는 `src/lib/guide-data.ts` 한 파일에서 수정.

## Spline 3D

`.env.example`을 `.env.local`로 복사하고 `NEXT_PUBLIC_SPLINE_SCENE`에 scene URL을 넣으면 히어로에 3D가 표시됩니다. 자세한 방법은 [docs/spline-guide.md](docs/spline-guide.md).
배포 사이트에 적용하려면 저장소 Settings → Secrets and variables → Actions → **Variables**에 같은 이름으로 등록하세요.

## 배포

`main` 브랜치에 push하면 GitHub Actions가 GitHub Pages로 자동 배포합니다 (`.github/workflows/deploy.yml`).
