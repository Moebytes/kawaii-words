import React, {useEffect} from "react"
import {useThemeSelector, useThemeActions} from "./store"
import {Themes} from "./reducers/themeReducer"

const lightColorList = {
	"--bg": "#ffffff",
	"--titlebarBG": "#ff69b2",
	"--buttonStroke": "#ff3ea5",
	"--buttonBG": "#ff97ce",
	"--titleText": "#ffffff",
	"--text": "#000000",
	"--buttonText": "#000000"
}

const darkColorList = {
	"--bg": "#000000",
	"--titlebarBG": "#ff69b2",
	"--buttonStroke": "#ff3ea5",
	"--buttonBG": "#ff97ce",
	"--titleText": "#ffffff",
	"--text": "#ffffff",
	"--buttonText": "#000000"
}

const LocalStorage: React.FunctionComponent = () => {
    const {theme} = useThemeSelector()
    const {setTheme} = useThemeActions()

    useEffect(() => {
        if (typeof window === "undefined") return
        const colorList = theme.includes("light") ? lightColorList : darkColorList
        for (let i = 0; i < Object.keys(colorList).length; i++) {
            const key = Object.keys(colorList)[i]
            const color = Object.values(colorList)[i]
            document.documentElement.style.setProperty(key, color)
        }
    }, [theme])

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme")
        if (savedTheme) setTheme(savedTheme as Themes)
    }, [])

    useEffect(() => {
        localStorage.setItem("theme", theme)
    }, [theme])

    return null
}

export default LocalStorage