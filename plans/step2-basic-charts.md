# Step 2: 기본 차트 구현 계획

## Context
Step 1(프로젝트 구조 세팅)이 완료된 상태. placeholder 페이지들을 실제 D3 차트로 교체한다.
모든 차트는 **React-led(JSX)** 방식 — D3는 계산만, SVG 렌더링은 JSX.

## 1. 공통 인프라 (먼저 생성)

| 파일 | 용도 |
|------|------|
| `src/constants/chart.ts` | margin 기본값 (top:20, right:30, bottom:40, left:50) |
| `src/constants/colors.ts` | 다크테마 컬러 팔레트 (Tailwind 400 계열 8색) |
| `src/types/chart-data.ts` | BarDataPoint, TimeSeriesPoint, PieDataPoint, ScatterDataPoint 인터페이스 |
| `src/components/shared/Tooltip.tsx` | 절대 위치 HTML 툴팁 (pointer-events: none) |
| `src/components/shared/Axis.tsx` | D3 axisBottom/axisLeft를 useRef로 렌더링하는 공용 컴포넌트 |

## 2. 데이터 파일 (src/data/)

| 파일 | 구조 |
|------|------|
| `bar-chart-data.json` | `[{ category, value }]` 12개월 매출 |
| `line-chart-data.json` | `[{ date, value }]` 시계열 |
| `area-chart-data.json` | `[{ date, value }]` 시계열 |
| `pie-chart-data.json` | `[{ label, value }]` 카테고리 비율 |
| `scatter-plot-data.json` | `[{ x, y, label }]` 2D 포인트 |

## 3. 차트별 구현

### 공통 패턴
- `ChartContainer` render prop으로 width/height 수신
- `DEFAULT_MARGIN`으로 inner 영역 계산
- `useState`로 tooltip/hover 상태 관리
- `<div className="relative">` 래퍼 안에 SVG + Tooltip 배치

### Bar Chart (`BarChartPage.tsx`)
- D3: `scaleBand()` (x), `scaleLinear()` (y), `max()`
- hover시 바 색상 변경 + tooltip

### Line Chart (`LineChartPage.tsx`)
- D3: `scalePoint()` (x), `scaleLinear()` (y), `line()` generator
- `<path>` + `<circle>` dot markers, hover시 dot 크기 변경

### Area Chart (`AreaChartPage.tsx`)
- D3: `scalePoint()`, `scaleLinear()`, `area()` + `line()` generators
- SVG `<linearGradient>`로 그라디언트 fill
- dot markers로 hover

### Pie/Donut Chart (`PieChartPage.tsx`)
- D3: `pie()`, `arc()`, Pie↔Donut 토글 (innerRadius 변경)
- hover시 다른 세그먼트 opacity 감소
- Axis 컴포넌트 불필요

### Scatter Plot (`ScatterPlotPage.tsx`)
- D3: `scaleLinear()` (x, y 모두), `max()`
- `<circle>` 각각 다른 색상, hover시 크기 변경

## 4. 병렬화 전략

### Phase 1 (병렬 Agent 2개)
| Agent | 담당 |
|-------|------|
| Agent A | 공통 인프라 5개 파일 (constants, types, Tooltip, Axis) |
| Agent B | 데이터 JSON 5개 파일 |

### Phase 2 (병렬 Agent 3개, Phase 1 완료 후)
| Agent | 담당 |
|-------|------|
| Agent C | BarChartPage + LineChartPage |
| Agent D | AreaChartPage + PieChartPage |
| Agent E | ScatterPlotPage |

### Phase 3: TypeScript 빌드 검증

## 5. TypeScript 주의사항
- `import type { ... }` 필수 (verbatimModuleSyntax)
- enum 사용 불가 → `as const` + 타입 추론
- D3 반환값 nullable 처리: `?? 0`, `?? ''`
- `PieArcDatum` 등 D3 타입은 `import type`으로

## 6. 파일 목록 요약
- **새로 생성**: 10개 (인프라 5 + 데이터 5)
- **수정**: 5개 (기존 placeholder 페이지들)
