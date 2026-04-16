import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '../../features/countries/countriesSlice'
import styles from './SearchBar.module.css'

export default function SearchBar() {
  const dispatch = useDispatch()
  const searchQuery = useSelector((s) => s.countries.searchQuery)

  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>⌕</span>
      <input
        className={styles.input}
        type="text"
        placeholder="Rechercher une nation..."
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      />
    </div>
  )
}