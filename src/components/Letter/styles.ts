import styled from "@emotion/styled";

export const LetterStyle = styled.div<{isActive: boolean, isCorrect: boolean}>`
    background-color: ${props => props.isCorrect == null ? '#5c5757ff' : props.isCorrect ? '#1770069a' : '#850c0c98'}; 
    transform: ${props => props.isActive ? 'scale(1.08)' : 'scale(1)'};
    font-size: 24px;
    transition: .2s;
    margin-right: 4px;
    display: flex;
    padding: 8px 10px;
    border-radius: 5px;
    align-items: center;
    justify-content: center;
    color: #ccc9c9ff
`;