import { Subtitle } from './component/Subtitle'
import { ButtonContainer, MicButton, MicCancelButton, SendButton, SpeechCancelButton } from './component'
import useAvatar from './hooks/useAvatar'
import { useEffect } from 'react'

function App() {

  const {
    startMic,
    EndMic,
    CancelMic,
    stopSpeech,
    subtitle,
    isSubtitleOn,
    speechState,
    isAvatarLoaded
  } = useAvatar()
//  const { KlleonChat } = window
//     useEffect(() => {
//         const init = async () => {
//             await KlleonChat.init({
//                 sdk_key: import.meta.env.VITE_SDK_KEY,
//                 avatar_id: import.meta.env.VITE_AVATAR_ID,
//                 mode: import.meta.env.VITE_MODE
//             })
//         }
//         init();
//     }, [])

  return (
     <div className=' flex'>
      <avatar-container
        style={{ flex: 1, height: "100vh" }}
      ></avatar-container>
      {isSubtitleOn && <Subtitle>{subtitle}</Subtitle>}
      <ButtonContainer>
        <MicButton onClick={startMic} disabled={speechState !== "SpeechReady"} />
        <SendButton onClick={EndMic} disabled={speechState !== "SpeechInput"} />
        <MicCancelButton onClick={CancelMic} disabled={speechState !== "SpeechInput"} />
        <SpeechCancelButton onClick={stopSpeech} disabled={speechState !== "AvatarSpeech"} />
      </ButtonContainer>
    </div>
  )
}

export default App
