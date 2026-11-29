# Spline으로 히어로 3D 전구 만들기

히어로 오른쪽 비주얼은 `NEXT_PUBLIC_SPLINE_SCENE`에 scene URL이 있으면 Spline 3D를, 없으면 SVG 전구를 보여줍니다.
모바일(폭 768px 미만)이거나 '동작 줄이기' 설정을 켠 사용자, 로딩에 실패한 경우에도 SVG 전구가 그대로 보입니다.

## 1. 장면 만들기 (spline.design)

1. spline.design 가입 → **New File**
2. 기본 큐브 삭제 → 왼쪽 위 **+** 에서 도형 추가
   - 전구 유리: **Sphere** (Y축으로 약간 늘리기)
   - 소켓: **Cylinder** 2~3개를 겹쳐 쌓기
   - 직접 만들기 부담스러우면 Community에서 `light bulb` 검색 → **Remix** (라이선스 확인)
3. 재질 (오른쪽 Material 패널)
   - 유리: **Glass** 레이어, 색 `#FFD58A` 근처
   - 소켓: **Metal** 계열, 회색 `#C9D2E3`
   - 빛나는 느낌: 유리 안쪽에 작은 Sphere + 주황색 **Emissive** 효과 또는 **Point Light**
4. 사이트 색과 맞추기: 주황 포인트 `#FFB547`, 남색 배경 `#081226`

## 2. 인터랙션 넣기

- 전구(그룹) 선택 → **Events** → `+` → **Mouse Hover** → 살짝 회전 / 커지기
- **Look At** 이벤트를 쓰면 마우스를 따라 전구가 고개를 돌려요
- **Start** 이벤트 + 애니메이션으로 위아래로 둥둥 떠 있게 만들기

## 3. 배경을 투명하게

- 화면 빈 곳 클릭 → 오른쪽 **Background** 색의 투명도(alpha)를 **0%** 로
- 투명하지 않으면 사이트 위에 네모난 배경이 그대로 보여요

## 4. 내보내서 연결하기

1. 오른쪽 위 **Export** → **Code** → **React** 선택
2. `scene="https://prod.spline.design/.../scene.splinecode"` 의 URL 복사
3. 프로젝트 루트의 `.env.example`을 `.env.local`로 복사하고 값 채우기

   ```
   NEXT_PUBLIC_SPLINE_SCENE=https://prod.spline.design/.../scene.splinecode
   ```

4. 개발 서버 재시작 (`npm run dev`) → http://localhost:3000 확인
5. 배포할 때(Vercel 등)는 같은 이름의 환경 변수를 배포 설정에도 넣기

## 5. 가볍게 유지하는 팁

- 도형 수와 그림자·반사 효과를 줄일수록 로딩이 빨라져요
- Export 설정에서 **Hide Spline logo**(유료) 여부, 화질(Pixel ratio)을 확인하세요
- 장면은 Spline 서버에서 불러오므로 Spline에서 수정 후 **Update** 를 누르면 사이트에 바로 반영돼요
