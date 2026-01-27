import { IconButton } from './component'
import useAvatar from './hooks/useAvatar'
import styled from "styled-components";
import { Modal } from './component/Modal';

function App() {

  const {
    AvatarHandler,
    chatStateHandler,
    subtitle,
    isSubtitleOn,
    isAvatarLoaded
  } = useAvatar()

  return (
     <div className=' flex'>
      <Modal isOpen={!isAvatarLoaded}>
        <p className='bg-white text-black'>로딩중입니다...</p>
      </Modal>
      <avatar-container
        style={{ flex: 1, height: "100vh" }}
      ></avatar-container>
      {isSubtitleOn ? <Subtitle>{subtitle}</Subtitle> : null}
      {isAvatarLoaded? <ButtonContainer>
        <IconButton micType='micStart' onClick={AvatarHandler.startMic} disabled={!chatStateHandler.isMicStartable} />
        <IconButton micType='micSend' onClick={AvatarHandler.endMic} disabled={!chatStateHandler.isMicSendable} />
        <IconButton micType='micCancel' onClick={AvatarHandler.cancelMic} disabled={!chatStateHandler.isMicSendable} />
        <IconButton micType='speechCancel' onClick={AvatarHandler.stopSpeech} disabled={!chatStateHandler.isSpeeching} />
      </ButtonContainer> : null}
    </div>
  )
}

const ButtonContainer = styled.div`
  position: fixed;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const Subtitle = styled.div`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0,0,0,0.75);
    color: #ffffff;
    padding: 10px;
`

export default App
