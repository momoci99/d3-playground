# D3 Playground - 프로젝트 구조 세팅 계획

## Context
SPEC.md에 정의된 D3 playground 프로젝트의 첫 번째 단계로, 프로젝트 기본 구조(라우팅, 사이드바, 레이아웃)를 세팅한다. 현재는 Vite + React 19 기본 보일러플레이트 상태.

## 1. 의존성 설치

```bash
npm install d3 react-router tailwindcss
npm install -D @types/d3 @tailwindcss/vite
```

- `react-router` v7 (v7에서 react-router-dom이 react-router로 통합됨)
- `tailwindcss` v4 + `@tailwindcss/vite` (config 파일 불필요, CSS `@import`만으로 동작)

## 2. 설정 파일 수정

- **`vite.config.ts`**: `@tailwindcss/vite` 플러그인 추가
- **`src/index.css`**: `@import "tailwindcss"` 한 줄로 교체
- **`index.html`**: title을 "D3 Playground"로 변경

## 3. 보일러플레이트 정리

삭제할 파일: `src/App.css`, `src/assets/react.svg`, `public/vite.svg`

## 4. 디렉토리 구조

```
src/
  components/
    layout/
      Layout.tsx          # 사이드바 + Outlet 레이아웃
      Sidebar.tsx         # 카테고리별 네비게이션
    shared/
      ChartContainer.tsx  # ResizeObserver 반응형 래퍼
  pages/
    HomePage.tsx          # 랜딩 페이지
    basic/                # Bar, Line, Area, Pie, Scatter
    advanced/             # Treemap, ForceGraph, Sankey, Heatmap
    concepts/             # Scale, Axis, Transition, Selection
  data/                   # JSON 데이터 (빈 폴더)
  routes.tsx              # 라우트 정의
  App.tsx                 # RouterProvider
  main.tsx                # 엔트리포인트
```

## 5. 핵심 컴포넌트

### Layout.tsx
- flex 컨테이너: 왼쪽 사이드바 (w-64) + 오른쪽 메인 콘텐츠 (Outlet)
- 다크 테마 (bg-gray-950)

### Sidebar.tsx
- NavCategory 배열로 네비게이션 데이터 관리
- React Router `NavLink`로 active 상태 표시
- 3개 카테고리: Basic Charts, Advanced Charts, D3 Concepts

### ChartContainer.tsx
- render prop 패턴: `children: (width, height) => ReactNode`
- ResizeObserver로 컨테이너 크기 감지
- aspectRatio, minHeight 옵션 지원

### 각 페이지 (14개 + HomePage)
- 제목 + 설명 + ChartContainer 안에 placeholder SVG
- HomePage은 카테고리별 카드 링크

## 6. 라우팅 구조

```
/                    → HomePage
/basic/bar           → BarChartPage
/basic/line          → LineChartPage
/basic/area          → AreaChartPage
/basic/pie           → PieChartPage
/basic/scatter       → ScatterPlotPage
/advanced/treemap    → TreemapPage
/advanced/force-graph → ForceGraphPage
/advanced/sankey     → SankeyPage
/advanced/heatmap    → HeatmapPage
/concepts/scale      → ScalePage
/concepts/axis       → AxisPage
/concepts/transition → TransitionPage
/concepts/selection  → SelectionPage
```

## 7. 구현 순서 (병렬화 전략)

### Phase 1: 기반 세팅 (순차, 메인에서 직접)
1. 의존성 설치
2. vite.config.ts 수정, index.css 교체, 보일러플레이트 삭제
3. 디렉토리 구조 생성

### Phase 2: 파일 생성 (병렬, Sub Agent 4개 동시)
| Agent | 담당 파일 |
|-------|----------|
| Agent A | 기본 차트 페이지 5개 (Bar, Line, Area, Pie, Scatter) |
| Agent B | 고급 차트 페이지 4개 (Treemap, ForceGraph, Sankey, Heatmap) |
| Agent C | D3 개념 페이지 4개 (Scale, Axis, Transition, Selection) + HomePage |
| Agent D | 공통 컴포넌트 (ChartContainer, Sidebar, Layout) + routes.tsx + App.tsx |

→ 4개 에이전트가 동시에 독립적 파일들을 생성하여 작업 시간 단축

### Phase 3: 마무리 (순차, 메인에서 직접)
1. index.html title 변경
2. `npm run dev`로 전체 검증

## 8. 검증

- `npm run dev` 실행 후 브라우저에서 확인
- 사이드바 네비게이션이 표시되고 각 링크 클릭 시 해당 페이지로 이동
- placeholder SVG가 컨테이너 크기에 맞춰 렌더링
- 창 크기 변경 시 차트 크기가 반응적으로 조절
