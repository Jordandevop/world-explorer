import { useEffect, useState } from 'react'
import { useNavigate} from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })
  const navigate = useNavigate()
  

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className={styles.navbar}>
      <button className={styles.logo} onClick={() => navigate('/')}>
        <span className={styles.globe}>🌍</span>
        <span className={styles.logoText}>World Explorer</span>
      </button>

      {/* Toggle dark/light */}
      <button
        className={styles.toggle}
        onClick={() => setDark(d => !d)}
        aria-label="Changer le thème"
        title={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      >
        <span className={styles.toggleTrack}>
          <span className={`${styles.toggleThumb} ${dark ? styles.toggleThumbDark : ''}`} />
        </span>
        <span className={styles.toggleLabel}>{dark ? '🌙' : '☀️'}</span>
      </button>
    </header>
  )
}