import React from "react"
import star from "../assets/svg/star.svg"
import {useThemeSelector, useThemeActions} from "../store"
import "./styles/titlebar.less"

const TitleBar: React.FunctionComponent = () => {
    const {theme} = useThemeSelector()
    const {setTheme} = useThemeActions()

    const changeTheme = () => {
        setTheme(theme === "light" ? "dark" : "light")
    }

    return (
        <div className="titlebar">
            <span className="title">Kawaii Words</span>
            <img className="title-icon" src={star} onClick={changeTheme}/>
        </div>
    )
}

export default TitleBar