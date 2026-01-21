import {Mic, MicOff, Send, MessageCircleOff ,type LucideIcon, } from "lucide-react"
import { useState, type ComponentProps } from "react"
import styled from "styled-components"

interface IconButtonProps extends ComponentProps<'button'> {
    icon: LucideIcon;
    size?: number;
}


const IconButton = ({icon: Icon, size = 20, ...props}:IconButtonProps) => {
    return (
        <StyledButton {...props}>
            <Icon size = {size}/>
        </StyledButton>
    )
}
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
type ButtonProps = Omit<IconButtonProps, 'icon'>;

export const MicButton = (props: ButtonProps) => (
    <IconButton icon={Mic} {...props}/>
)

export const SendButton = (props: ButtonProps) => (
    <IconButton icon={Send} {...props}/>
)

export const MicCancelButton = (props: ButtonProps) => (
    <IconButton icon={MicOff} {...props}/>
)

export const SpeechCancelButton = (props: ButtonProps) => (
    <IconButton icon={MessageCircleOff} {...props}/>
)