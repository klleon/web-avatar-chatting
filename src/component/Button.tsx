import { Mic, MicOff, Send, MessageCircleOff, Bug } from "lucide-react"
import { memo, type ComponentProps } from "react"
import styled from "styled-components"

type buttonType = "micStart" | "micSend" | "micCancel" | "speechCancel" | undefined

interface IconButtonProps extends ComponentProps<'button'> {
    size?: number;
    micType?: buttonType;
}


export const IconButton = memo(({ size = 20, micType, ...props }: IconButtonProps) => {
    switch (micType) {
        case "micStart":
            return (
                <StyledButton {...props}>
                    <Mic size={size} />
                </StyledButton>
            )
        case "micSend":
            return (
                <StyledButton {...props}>
                    <Send size={size} />
                </StyledButton>
            )
        case "micCancel":
            return (
                <StyledButton {...props}>
                    <MicOff size={size} />
                </StyledButton>
            )
        case "speechCancel":
            return (
                <StyledButton {...props}>
                    <MessageCircleOff size={size} />
                </StyledButton>
            )
        default:
            return (
                <StyledButton {...props}>
                    <Bug size={size} />
                </StyledButton>
            )
    }
})
// 버튼은 4종류다. 
// 음성 입력 시작 버튼, 음성 입력 전달 버튼, 음성 입력 취소 버튼, 응답 정지 버튼.

const StyledButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    border: 2px solid black;
    border-radius: 50%;
    background-color: white;
    z-index: 10;
     /* 버튼 눌렀을 때 - 회색 */
  &:active {
    background-color: #9ca3af;
  }

  /* 버튼 비활성화 - 투명 */
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`