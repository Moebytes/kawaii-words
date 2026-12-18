import React from "react"
import LocalStorage from "./LocalStorage"
import TitleBar from "./components/TitleBar"
import GenerateBar from "./components/GenerateBar"
import Words from "./components/Words"
import "./index.less"

const App: React.FunctionComponent = () => {
    return (
      <div className="app">
        <LocalStorage/>
        <TitleBar/>
        <GenerateBar/>
        <Words/>
      </div>
    )
}

export default App