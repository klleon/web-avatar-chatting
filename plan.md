# 아바타 채팅 웹 애플리케이션 기획서

## 1. 개요
버추얼 휴먼과 채팅 및 마이크로 대화하는 프로젝트다. 

## 2. 핵심 기능

### 2.1 아바타 표시
아바타는 klleon studio sdk의 기능을 사용해서 보여준다. 사용 컴포넌트는 <avatar-container />이다.

### 2.2 음성 입력
KlleonChat.startStt() / KlleonChat.endStt()를 사용해서 음성 입력을 보낸다. 
음성 입력에 실패할 경우, endStt() 호출 이후, 
음성을 보내기 싫으면 KlleonChat.cancelStt()를 사용한다.

### 2.3 문장 입력
KlleonChat.sendTextMessage(text)를 통해서 아바타에게 메세지를 보낸다.
이후 KlleonChat.onChatEvent(callback)을 통해서 전송 완료를 확인할 수 있다.

### 2.4 자막
음성 입력이나 문장 입력 이후, KlleonChat.onChatEvent(callback)에서 받은 chatdata에, chat_response가 TEXT인 값의 message에 아바타가 발화할 내용이 나타난다.


## 3. State 설계

### 3.1 Avatar State
아바타 로딩중 상태. boolean
로딩이 완료되어야 다른 기능들을 사용할 수 있다.

### 3.2 Voice Input State
음성 입력 준비 상태. (string) "SpeechReady" | "SpeechInput" | "AvatarSpeech"
음성 입력중 상태. 
버추얼 휴먼 발화 상태. (음성을 입력할 수 없도록 버튼을 막아버린다.) (버추얼 휴먼이 음성을 준비하는 떄부터 avatarspeech 상태가 되도록 만든다.)

### 3.3 Subtitle State
자막 존재 여부 상태. true / false
자막 내용. string
발화 종료 타이밍에 string을 비우면서 자막이 사라진다. 

### 3.4 Toast State
토스트 활성화 상태 
기본은 false다. true가 되면, 애니메이션 실행 후, 자동으로 false가 된다.

## 4. 컴포넌트 구조 (TBD)

```
App (Layout)
├── [컴포넌트 트리를 작성하세요]
```

## 5. Klleon SDK 통합

### 5.1 초기화 옵션
- sdk_key: import.meta.env.VITE_SDK_KEY,
- avatar_id: import.meta.env.VITE_AVATAR_ID,
- mode: import.meta.env.VITE_MODE

### 5.2 이벤트 핸들링

**onStatusEvent:**
VIDEO_CAN_PLAY: 로딩 컴포넌트를 끄고, 버추얼 휴먼과 다른 UI를 보여준다.

**onChatEvent:**
PREPARING_RESPONSE: 응답중 상태로 바꾼다. (사용자 발화버튼 비활성화)
RESPONSE_IS_ENDED: 발화준비 상태로 바꾼다. (자막 사라짐, 발화버튼 활성화)
STT_ERROR: 발화 실패 toast를 띄운다.
ERROR: 서버 에러 토스트를 띄운다.
TEXT_ERROR: 텍스트 전송 실패 toast를 띄운다. 

### 6.3 주요 메서드 활용
- KlleonChat.init, KlleonChat.destroy: 아바타 초기화 및 대화 세션 연결에 쓰인다.
- KlleonChat.sendTextMessage: 채팅창 내용을 버추얼 휴먼에게 보낸다.
- KlleonChat.startStt, KlleonChat.endStt: 사용자의 발화내용을 버추얼 휴먼에게 보낸다.
- KlleonChat.cancelStt: 사용자의 발화를 중지하고 보내지 않는다.
- KlleonChat.stopSpeech: 버추얼 휴먼의 발화를 정지한다.

## 7. 시퀀스 다이어그램

### 7.1 음성 대화 플로우
```mermaid
flowchart TD
A[시작] --> B[음성 입력 시작 버튼 클릭]
B --> |음성 입력|C{음성 입력 종료 버튼 클릭}
C --> |취소|A
C --> |실패|D[음성 입력 실패 toast 등장]
C --> |성공|E{응답중 상태로 들어감.}
E --> |응답 실패|F[응답 실패 toast 등장]
E --> |응답 성공|G{아바타 발화 및 자막}
G --> A
```
```
   ┌───────────────────────────────────────────────────────────┐
   │                                                           │
   ▼                                                           │
┌───────┐    ┌───────────────┐    ┌───────────────┐            │
│ 시작   │───▶│ 음성입력 시작    │───▶│ 음성입력 종료     │            │
└───────┘    │  버튼 클릭      │    │  버튼 클릭?      │            │
             └───────────────┘    └───────┬───────┘            │
                                          │                     │
                          ┌───────────────┼───────────────┐     │
                          ▼               ▼               │     │
                    ┌──────────┐    ┌──────────┐          │     │
                    │실패:      │    │성공:      │          │     │
                    │toast등장  │    │응답중?     │          │     │
                    └──────────┘    └────┬─────┘          │     │
                                         │                │     │
                               ┌─────────┴─────────┐      │     │
                               ▼                   ▼      │     │
                         ┌──────────┐        ┌──────────┐ │     │
                         │실패:      │        │성공:      │ │     │
                         │toast등장  │        │아바타      │─┼─────┘
                         └──────────┘        │발화+자막   │
                                             └──────────┘
```


## 8. 주요 파일 구조 (TBD)

```
src/
├── contexts/
│   └── [Context 파일 목록]
├── components/
│   └── [컴포넌트 폴더 구조]
├── layouts/
│   └── [레이아웃 파일 목록]
├── hooks/
│   └── [커스텀 훅 목록]
├── types/
│   └── [타입 정의 파일 목록]
└── App.tsx
```

## 9. 구현 순서

1. **[아바타 및 채팅 기능 구현]**
- init를 한다.
- avatar-container를 구현한다.
- chat-container를 구현한다.

2. **[자막 구현]**
- 자막 UI를 만든다.
- 자막 state를 추가한다.
- 자막 기능을 구현한다.

3. **[음성 입력 구현]**
- 음성 입력 및 전송 버튼을 만든다.
- 해당 버튼에 기능을 추가한다.
- 전송 취소 버튼을 만든다.

4. **[toast 구현]**
- Shad.cn의 toast 코드를 참고한다.
- 오류 발생시 오류 내용을 toast에 띄운다.
- 디버깅용 toast 버튼을 만든다.

5. **[채팅 ui 구현]**
- chat-container 삭제
- input form 생성
- 전송 버튼시 sendstt 실행하도록 디자인.

## 10. 검증 방법 (TBD)

### 10.1 기능 테스트
- [ ] [테스트 항목을 작성하세요]
- [ ] [테스트 항목을 작성하세요]
- [ ] [테스트 항목을 작성하세요]

### 10.2 품질 검증
- [ ] [품질 기준을 작성하세요]
- [ ] [품질 기준을 작성하세요]
- [ ] [품질 기준을 작성하세요]

## 11. 기술적 고려사항

### 11.1 마이크 권한
크롬 해당 웹사이트에서 허용한다.

### 11.6 환경 변수
- VITE_SDK_KEY,
- VITE_AVATAR_ID,
- VITE_MODE

## 12. 참고 자료
- https://docs.klleon.io/docs/

