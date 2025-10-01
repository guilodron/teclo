import React from 'react'
import { LetterStyle } from './styles'

const Letter = (props: { letter: string, isCorrect: boolean, isActive: boolean }) => {
    return (
        <LetterStyle isActive={props.isActive} isCorrect={props.isCorrect}>
            <span>{props.letter == ' ' ? '␣' : props.letter}</span>
        </LetterStyle>
    )
}

export default Letter