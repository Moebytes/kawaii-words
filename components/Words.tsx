import React, {useState, useEffect} from "react"
import "./styles/words.less"
import wordlist from "../assets/json/words.json"

interface Props {
    trigger: boolean
    setTrigger: React.Dispatch<React.SetStateAction<boolean>>
}

const Words: React.FunctionComponent<Props> = ({trigger, setTrigger}) => {
    const [words, setWords] = useState<string[]>([])

    const updateWords = () => {
        const shuffled = [...wordlist]

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
        }

        setWords(shuffled.slice(0, 5))
    }

    useEffect(() => {
        updateWords()
    }, [])

    useEffect(() => {
        if (trigger) {
            updateWords()
            setTrigger(false)
        }
    }, [trigger])

    return (
        <div className="words">
            {words.map((word, index) => (
                <span key={index} className="word">{word}</span>
            ))}
        </div>
    )
}

export default Words