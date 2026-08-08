import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'
import DarkModeTheme from './components/DarkModeTheme'
import TodoApp from './components/TodoApp'
import ThemeContext from './context/ThemeContext'
import Accordians from './components/Accordians'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev)
  }

  return (
    <>
      <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
        <div>FE System Design : Beginer to Advanced</div>

        <Counter />
        <div>{'---------------------'}</div>
        <TodoApp />
        <div>{'---------------------'}</div>
        <DarkModeTheme />
        <div>{'---------------------'}</div>
        <Accordians />
      </ThemeContext.Provider>
    </>
  )
}

export default App
