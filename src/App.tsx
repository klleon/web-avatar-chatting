import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const { KlleonChat } = window
  useEffect(() => {
    const init = async () => {
      KlleonChat.onStatusEvent((status) => {
        if (status === "VIDEO_CAN_PLAY") {
          console.log("아바타 영상 재생 준비 완료!")
        }
      })

      KlleonChat.onChatEvent((chatData) => {
        console.log("SDK Chat Event: ", chatData)
      })

      await KlleonChat.init({
        sdk_key: import.meta.env.VITE_SDK_KEY,
        avatar_id: import.meta.env.VITE_AVATAR_ID,
        mode: import.meta.env.VITE_MODE
      })
    }
    init();
  }, [])

  return (
    <>
      <avatar-container
        style={{ flex: 1, width: 800, height:1080 }}
        class=""
      ></avatar-container>
    </>
  )
}

export default App
