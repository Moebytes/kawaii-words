import React from "react"
import "./styles/generatebar.less"

interface Props {
    setTrigger: React.Dispatch<React.SetStateAction<boolean>>
}

const GenerateBar: React.FunctionComponent<Props> = ({setTrigger}) => {
    return (
        <div className="generatebar">
            <button className="generate-button" onClick={() => setTrigger(true)}>Generate</button>
        </div>
    )
}

export default GenerateBar