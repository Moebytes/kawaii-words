import React, {useState} from "react"
import LocalStorage from "./LocalStorage"
import TitleBar from "./components/TitleBar"
import GenerateBar from "./components/GenerateBar"
import Words from "./components/Words"
import "./index.less"

const App: React.FunctionComponent = () => {
  const [trigger, setTrigger] = useState(false)

  return (
    <div className="app">
      <LocalStorage/>
      <TitleBar/>
      <GenerateBar setTrigger={setTrigger}/>
      <Words trigger={trigger} setTrigger={setTrigger}/>
    </div>
  )
}

export default App