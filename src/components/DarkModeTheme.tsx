import React, { useContext } from 'react'
import ThemeContext from '../context/ThemeContext'

const DarkModeTheme = () => {
  const { isDarkMode, toggleDarkMode } = useContext(ThemeContext)

  const mergedThemeStyles: React.CSSProperties = {
    backgroundColor: isDarkMode ? '#333' : '#fff',
    color: isDarkMode ? '#fff' : '#000',
    minHeight: '10vh',
    width: '100%',
    display: 'flex',
    transition: 'all 0.5s ease'
  }

  return (
    <>
      <div style={mergedThemeStyles}>
        <div>DarkModeTheme</div>
      </div>
      <button style={{ marginTop: '20px', width: '50px' }} onClick={toggleDarkMode}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </>
  )
}

export default DarkModeTheme