import { useEffect, useRef, useState, type BaseSyntheticEvent } from "react";
import { Container } from "./styles";
import Letter from "../../components/Letter";

export const TypePage = () => {

    const texto = 'Digitação é demais'
    const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
    const [game, setGame] = useState({
        words: texto.split(/(\s+)/).filter(Boolean),
        input: texto.split(/(\s+)/).filter(Boolean).map(word => Array(word.length).fill("")),
        results: texto.split(/(\s+)/).filter(Boolean).map(word => Array(word.length).fill(null)),
        currentWord: 0,
        currentLetter: 0
    });

    const handleInit = () => {
        textAreaRef?.current?.focus();
    }

    useEffect(() => {
        handleInit()
    }, [])

    const onTextAreaChange = (event: BaseSyntheticEvent<InputEvent>) => {
        const { currentWord, input, results } = game;
        const char = event.nativeEvent.data;

        if (event.nativeEvent.inputType === 'deleteContentBackward') {

            if (game.currentLetter == 0 && game.currentWord > 0) {
                results[game.currentWord][game.currentLetter] = null
                setGame({ ...game, results, currentLetter: game.words[game.currentWord - 1].length - 1, currentWord: game.currentWord - 1 })
                return
            }
            results[game.currentWord][game.currentLetter] = null
            setGame({ ...game, results, currentLetter: game.currentLetter - 1 })
            return;
        }

        if(game.currentWord == game.words.length-1 && game.currentLetter == game.words[game.currentWord].length-1) {
            input[game.currentWord][game.currentLetter] = char
            results[game.currentWord][game.currentLetter] = char == game.words[game.currentWord][game.currentLetter]
            setGame({ ...game, input, results })
            return
        }
        if (game.currentLetter == game.words[currentWord].length-1) {
            input[game.currentWord][game.currentLetter] = char
            results[game.currentWord][game.currentLetter] = char == game.words[game.currentWord][game.currentLetter]

            setGame({ ...game, currentWord: currentWord + 1, currentLetter: 0, input, results });
            return;
        }

        input[game.currentWord][game.currentLetter] = char
        results[game.currentWord][game.currentLetter] = char == game.words[game.currentWord][game.currentLetter]
        setGame({ ...game, input, results, currentLetter: game.currentLetter + 1 })
        // Update input and correctness

    };

    return (
        <Container>
            <div>
                <h2>Teste sua capacidade de digitação</h2>
            </div>
            <div>
                <textarea
                    placeholder="oi"
                    ref={textAreaRef}
                    onChangeCapture={onTextAreaChange}
                    style={{
                        opacity: 0,
                        width: 0
                    }}
                />
            </div>
            <div style={{display: "flex", maxWidth: 800, flexWrap: 'wrap'}}>
                {game.words.map((word, wordIndex) => (
                    <div style={{marginBottom: 10, marginRight: 10, display: "flex"}}>
                        {word.split('').map((letter, index) => (
                            <Letter 
                            key={index}
                                letter={letter} 
                                isActive={index == game.currentLetter && wordIndex == game.currentWord}
                                isCorrect={game.results[wordIndex][index]}
                            />
                        ))}                    
                    </div>
                ))}
            </div>
            {/* <button
                onClick={handleInit}
            >Começar</button>
            <button
                onClick={() => console.log(game)}
            >verifica state</button> */}
        </Container>
    )

}
