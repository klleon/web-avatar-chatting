import type { ReactNode } from "react";
import styled from "styled-components"

interface modalProps {
    children: ReactNode;
    isOpen: boolean;
    onClose?: () => void;
}

export const Modal = ({ children, onClose, isOpen }: modalProps) => {
    if (!isOpen)
        return null
    return (
        <StyledModal onClick={onClose}>
            {children}
        </StyledModal>
    )
}


const StyledModal = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    background-color: rgba(0,0,0,0.8);
`