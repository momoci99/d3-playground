# D3 Playground 스펙 문서

## 기술 스택

- **프레임워크**: React 19 + TypeScript + Vite
- **스타일링**: Tailwind CSS
- **시각화**: D3.js (D3 주도 / React 주도 혼합 사용)

## 페이지 구조

- **사이드바 네비게이션** (카테고리별 그룹핑)
- React Router 기반 라우팅
- 반응형 차트 (ResizeObserver)

## 차트 목록

### 기본 차트

- Bar Chart
- Line Chart
- Area Chart
- Pie / Donut Chart
- Scatter Plot

### 고급 차트

- Treemap
- Force Graph
- Sankey Diagram
- Heatmap

### D3 개념 데모

- Scale
- Axis
- Transition
- Selection

## 인터랙티브

- 기본 수준: Tooltip, Hover 효과

## 데이터 관리

- `src/data/` 디렉토리에 JSON 파일로 분리 관리

## D3 + React 통합 방식

- 상황에 따라 두 가지 방식 혼합 사용
  - **D3 주도 (useRef)**: D3가 SVG를 직접 조작. D3 학습에 최적.
  - **React 주도 (JSX)**: D3는 계산만, SVG는 JSX로 렌더링. React스러운 방식.

## 구현 순서

1. 프로젝트 구조 세팅 (라우팅, 사이드바, 레이아웃)
2. 기본 차트 순차 구현
3. 고급 차트 구현
4. D3 개념 데모 구현
