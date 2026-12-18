import { MoonStarsFill, SunFill } from 'react-bootstrap-icons'
import { useTheme } from '../context/ThemeContext'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button type="button" className="nav-link d-flex align-items-center gap-2" onClick={toggleTheme}>
      {isDark ? <SunFill aria-hidden="true" /> : <MoonStarsFill aria-hidden="true" />}
      {isDark ? 'Tema chiaro' : 'Tema scuro'}
    </button>
  )
}

export default ThemeToggle
