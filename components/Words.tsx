import React, {useState} from "react"
import "./styles/words.less"

const Words: React.FunctionComponent = () => {
    const [words, setWords] = useState<string[]>(["Candy", "Cotton", "Pastel", "Cute", "Pink"])

    return (
        <div className="words">
            {words.map((word, index) => (
                <span key={index} className="word">{word}</span>
            ))}
        </div>
    )
}

export default Words