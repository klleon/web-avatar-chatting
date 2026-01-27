import { useEffect, useMemo, useState } from "react"
import type { ChatData } from "../types/KlleonSDK";

type SpeechState = "SpeechReady" | "SpeechInput" | "AvatarSpeech";

const useAvatar = () => {


    //나중에 Subtitle component와 함께 useSubtitle로 분리.
    const [subtitle, setSubtitle] = useState<string>("")
    const [isSubtitleOn, setIsSubtitleOn] = useState<boolean>(false)
    const [speechState, setSpeechState] = useState<SpeechState>("SpeechReady");
    const [isAvatarLoaded, setIsAvatarLoaded] = useState<boolean>(false)
    //마이크 함수

    const AvatarHandler = useMemo(() => ({
        startMic: () => {
            window.KlleonChat.startStt()
            setSpeechState("SpeechInput")
        },
        endMic: () => {
            window.KlleonChat.endStt()
            setSpeechState("AvatarSpeech")
        },
        cancelMic: () => {
            window.KlleonChat.cancelStt()
            setSpeechState("SpeechReady")
        },
        stopSpeech: () => {
            window.KlleonChat.stopSpeech()
            setSpeechState("SpeechInput")
        },


    }), [])
    const chatStateHandler = useMemo(() => (
        {
            isMicStartable: (speechState == "SpeechReady"),
            isMicSendable: (speechState == "SpeechInput"),
            isSpeeching: (speechState == "AvatarSpeech")
        }
    ), [speechState])

    const updateSubtitle = (chat: ChatData) => {
        setSubtitle(chat.message)
        setIsSubtitleOn(chat.message != null)
    }

    const { KlleonChat } = window
    useEffect(() => {
        const init = async () => {
            KlleonChat.onStatusEvent((status) => {
                if (status === "VIDEO_CAN_PLAY") {
                    setIsAvatarLoaded(true)
                    console.log("아바타 영상 재생 준비 완료!")
                }
            })

            KlleonChat.onChatEvent((chatData) => {
                console.log("SDK Chat Event: ", chatData)
                if (chatData.chat_type === "TEXT") {
                    setIsSubtitleOn(true)
                    updateSubtitle(chatData)
                }
                if (chatData.chat_type === "RESPONSE_IS_ENDED") {
                    setSpeechState("SpeechReady")
                    setIsSubtitleOn(false)
                }
            })

            await KlleonChat.init({
                sdk_key: import.meta.env.VITE_SDK_KEY,
                avatar_id: import.meta.env.VITE_AVATAR_ID,
                // mode: import.meta.env.VITE_MODE
            })
        }
        init();
    }, [])

    return {
        AvatarHandler,
        chatStateHandler,
        subtitle,
        isSubtitleOn,
        speechState,
        isAvatarLoaded
    }
}

export default useAvatar