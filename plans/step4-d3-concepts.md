# Step 4: D3 Concepts 교육용 인터랙티브 페이지 구현

## Context
Step 1~3 완료 (프로젝트 구조, 기본 차트 5개, 고급 차트 4개). 이제 D3 핵심 개념을 시각적으로 학습할 수 있는 인터랙티브 교육 페이지 4개를 구현한다.
라우트와 사이드바는 이미 등록되어 있고, placeholder 페이지가 존재한다.

## 0. 사전 작업: Axis 컴포넌트 확장 (`src/components/shared/Axis.tsx`)

현재 `orient: 'bottom' | 'left'`만 지원 → 4방향 (`'top' | 'right' | 'bottom' | 'left'`) 확장.
추가 props: `tickFormat`, `tickValues` (AxisPage에서 사용). 기존 사용처 영향 없음 (하위 호환).

## 1. 페이지별 구현

### ScalePage — React-led
- D3 스케일 함수들의 입력→출력 변환을 시각화
- 슬라이더로 입력값(0~100) 조절 → 모든 연속 스케일에 동시 반영
- 스케일 종류 (6개, 각 행으로 표시):
  - 연속: `scaleLinear`, `scaleLog` (domain [1,100]), `scaleSqrt`
  - 범주형: `scaleBand`, `scaleOrdinal` (CHART_COLORS 매핑)
  - 색상: `scaleSequential(interpolateViridis)` — 그라디언트 바 + 마커
- 외부 데이터 불필요 (인라인 데이터)

### AxisPage — React-led
- **섹션 1**: 중앙 영역 주위에 top/right/bottom/left 4방향 축 배치
- **섹션 2**: 틱 커스터마이징 컨트롤
  - `tickCount` 슬라이더 (2~20)
  - `tickFormat` 선택 ('default' | 'currency' | 'percent' | 'si')
  - `showGridLines` 토글 (GRID_COLOR)
- Axis 컴포넌트 확장에 의존

### TransitionPage — D3-led (useRef + useEffect)
- D3 `.transition()` API와 이징 함수 비교 시연
- 이징 함수 8개: easeLinear, easeCubic, easeBounce, easeElastic, easeBack, easeCircle, easeSin, easeQuad
- 시각: 8행, 각 행에 라벨 + 수평 트랙 + 원이 좌→우 이동
- 인터랙션: "Play" 버튼 + duration 슬라이더 (500~3000ms)
- ForceGraphPage와 동일한 useRef 패턴

### SelectionPage — D3-led (useRef + useEffect)
- D3 data join 패턴(enter/update/exit) 시각 시연
- 색상 코딩: Enter=#34d399(green), Update=#60a5fa(blue), Exit=#f87171(red)
- 인터랙션 버튼 4개: "Add Random", "Remove Last", "Shuffle", "Reset"
- SVG를 매번 clear하지 않고 D3의 general update pattern 사용

## 2. 병렬화 전략

**Phase 1** (순차): Axis 컴포넌트 확장 (top/right + tickFormat/tickValues)
**Phase 2** (병렬 4개): ScalePage + AxisPage + TransitionPage + SelectionPage
**Phase 3**: TypeScript 빌드 검증

## 3. 파일 목록
- **수정**: 1개 (`src/components/shared/Axis.tsx`)
- **수정**: 4개 (placeholder → 실제 구현)
  - `src/pages/concepts/ScalePage.tsx`
  - `src/pages/concepts/AxisPage.tsx`
  - `src/pages/concepts/TransitionPage.tsx`
  - `src/pages/concepts/SelectionPage.tsx`
- **새로 생성**: 없음
- **추가 의존성**: 없음
