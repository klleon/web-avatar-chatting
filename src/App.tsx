import { Subtitle } from './component'
import { IconButton } from './component'
import useAvatar from './hooks/useAvatar'
import styled from "styled-components";

function App() {

  const {
    AvatarHandler,
    subtitle,
    isSubtitleOn,
    isAvatarLoaded
  } = useAvatar()

  return (
     <div className=' flex'>
      <avatar-container
        style={{ flex: 1, height: "100vh" }}
      ></avatar-container>
      {isSubtitleOn && <Subtitle>{subtitle}</Subtitle>}
      {isAvatarLoaded && <ButtonContainer>
        <IconButton micType='micStart' onClick={AvatarHandler.startMic} disabled={!AvatarHandler.isMicStartable} />
        <IconButton micType='micSend' onClick={AvatarHandler.endMic} disabled={!AvatarHandler.isMicSendable} />
        <IconButton micType='micCancel' onClick={AvatarHandler.cancelMic} disabled={!AvatarHandler.isMicSendable} />
        <IconButton micType='speechCancel' onClick={AvatarHandler.stopSpeech} disabled={!AvatarHandler.isSpeeching} />
      </ButtonContainer>}
    </div>
  )
}

export const ButtonContainer = styled.div`
  position: fixed;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export default App
