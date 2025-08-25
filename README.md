# CDRI Books - 도서 관리 시스템

React.js, TypeScript, React Query, Tailwind CSS, Ant Design을 사용한 현대적인 도서 관리 애플리케이션입니다.

## 🚀 기술 스택

- **React 19** - 사용자 인터페이스 라이브러리
- **TypeScript** - 정적 타입 검사
- **TanStack Query (React Query)** - 서버 상태 관리 및 데이터 페칭
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Ant Design** - 엔터프라이즈급 UI 컴포넌트 라이브러리

## 📁 프로젝트 구조

```
src/
├── components/     # 재사용 가능한 UI 컴포넌트
├── pages/         # 페이지 컴포넌트
├── hooks/         # 커스텀 React 훅 (React Query 포함)
├── services/      # API 서비스 함수들
├── api/         # api,TypeScript 타입 정의
├── App.tsx        # 메인 애플리케이션 컴포넌트
├── routes/        # 라우팅 설정 및 메인 App 컴포넌트
└── index.tsx      # 앱 진입점 (Provider 설정 포함)
```

## 🚦 시작하기

### 의존성 설치

```bash
yarn install
```

### 개발 서버 실행

```bash
yarn dev
```

프로젝트 개요

카카오 api를 활용하여 도서 검색 및 찜하기 기능이 있는 도서검색 사이트 제작
필수 기술스텍 React.js, TypeScript, React Query 활용하였고 그 외에
antd, classnames, zustand 등 외부 라이브러리 활용

react-router-dom 활용하여 페이지 이동 처리 하였으며
찜하기 및 검색기록 유지는 zustand 활용하여 로컬에 저장

오류, 로딩시 화면은 Query 사용하여 관리
