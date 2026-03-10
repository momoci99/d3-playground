# Step 3: 고급 차트 구현 계획

## Context
기본 차트 5개(Step 2) 구현 완료. 이제 고급 차트 4개(Treemap, Force Graph, Sankey, Heatmap)를 구현한다.
기존 공통 인프라(ChartContainer, Tooltip, Axis, constants, types)를 재사용한다.

## 0. 추가 의존성 설치

```bash
npm install d3-sankey
npm install -D @types/d3-sankey
```
- D3 v7에 sankey가 포함되지 않으므로 별도 설치 필요

## 1. 데이터 타입 추가 (`src/types/chart-data.ts`)

기존 타입에 Treemap, ForceGraph, Sankey, Heatmap 인터페이스 추가

## 2. 데이터 파일 (src/data/)

| 파일 | 구조 |
|------|------|
| `treemap-data.json` | 중첩 `{ name, children: [{ name, value }] }` |
| `force-graph-data.json` | `{ nodes: [{ id, group }], links: [{ source, target, value }] }` |
| `sankey-data.json` | `{ nodes: [{ name }], links: [{ source, target, value }] }` |
| `heatmap-data.json` | `[{ row, col, value }]` 매트릭스 데이터 |

## 3. 차트별 구현

### Treemap — React-led (JSX)
- D3: `hierarchy()`, `treemap()`, `treemapSquarify`
- 색상: 카테고리별 CHART_COLORS 매핑
- hover: 셀 하이라이트 + tooltip

### Force Graph — D3-led (useRef)
- D3: `forceSimulation()`, `forceLink()`, `forceManyBody()`, `forceCenter()`
- useRef + useEffect로 시뮬레이션 tick 루프 (성능 이유)
- d3.drag()로 노드 드래그 인터랙션

### Sankey — React-led (JSX)
- D3: `d3-sankey`의 `sankey()`, `sankeyLinkHorizontal()`
- 노드: rect, 링크: path
- hover: 링크/노드 하이라이트 + tooltip

### Heatmap — React-led (JSX)
- D3: `scaleBand()` (x, y), `scaleSequential()` + `interpolateBlues`
- rect 격자 렌더링
- Axis: x축, y축 모두 사용

## 4. 병렬화 전략

**Phase 1** (순차): d3-sankey 설치 + 타입 추가
**Phase 2** (병렬 2개): 데이터 JSON 4개 + Treemap/Heatmap 구현
**Phase 3** (병렬 2개): ForceGraph + Sankey 구현
**Phase 4**: TypeScript 빌드 검증

## 5. 파일 목록
- **수정**: 1개 (`src/types/chart-data.ts`) + 4개 (placeholder 페이지)
- **새로 생성**: 4개 (데이터 JSON)
