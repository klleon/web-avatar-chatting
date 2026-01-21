# 아바타 채팅 프로젝트

# 요구사항
- 아바타가 로딩되어야 한다.
- 녹음 버튼이 있다.
  - 사용자의 음성을 입력 받는다.
  - 입력 받은 음성으로 버추얼 휴먼과 대화가 가능하다
- 채팅 창은 없다.
- 자막이 나온다.
  - 자막 토글 버튼이 있다.
- 기존의 노하우 적용
  - 가독성 높은 코드
  - context의 책임 범위
  - 응집도 높은 코드
  - 레이아웃과 컴포넌트의 차이점.
  - 협업과 재사용 가능한 코드
- 기획을 작성해야 한다.
  - state 리스트업
  - 시퀀스 다이어그램 작성

# 추가 구현사항
- 화면 사이즈에 따른 각각의 웹 페이지 제작.
- 음성 입력에 실패했을 때, 토스트가 튀어나온다. 

# 기술 스택
- react
- vite
- typescript

# 주요 파일 구조
```
web-chatting/
├── src/
│   ├── component/          # UI 컴포넌트
│   │   ├── Button.tsx           # 녹음 버튼 컴포넌트
│   │   ├── ButtonContainer.tsx  # 버튼 레이아웃 컨테이너
│   │   ├── Subtitle.tsx         # 자막 표시 컴포넌트
│   │   └── index.ts            # 컴포넌트 export
│   ├── hooks/              # Custom Hooks
│   │   └── useAvatar.ts        # 아바타 관련 로직 훅
│   ├── types/              # TypeScript 타입 정의
│   │   └── KlleonSDK.d.ts      # Klleon SDK 타입 선언
│   ├── assets/             # 정적 리소스
│   ├── App.tsx             # 메인 애플리케이션 컴포넌트
│   ├── main.tsx            # 애플리케이션 진입점
│   └── index.css           # 글로벌 스타일
├── public/                 # 정적 파일
├── index.html              # HTML 템플릿
├── vite.config.ts          # Vite 설정
├── tsconfig.json           # TypeScript 설정
└── package.json            # 프로젝트 의존성
```

# 피드백 목적
- 이것이 좋은 코드인가?
  - 협업이 가능한가?
  - 재사용이 가능한가?
  - 기능을 추가하기에 어려움이 없는가?
  - 구현에 낭비가 없는가?
- 구현의 완성도가 높은가?
  - 얼마나 잘 구현했는가?
  - 빠트린 부분은 없는가?
