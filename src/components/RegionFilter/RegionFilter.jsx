import { useDispatch, useSelector } from 'react-redux'
import { setSelectedRegion } from '../../features/countries/countriesSlice'
import { REGIONS_FR } from '../../utils/translations'
import styles from './RegionFilter.module.css'

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

export default function RegionFilter() {
  const dispatch = useDispatch()
  const selectedRegion = useSelector((s) => s.countries.selectedRegion)

  return (
    <select
      className={styles.select}
      value={selectedRegion}
      onChange={(e) => dispatch(setSelectedRegion(e.target.value))}
    >
      <option value="">Toutes les régions</option>
      {REGIONS.map((r) => (
        <option key={r} value={r}>{REGIONS_FR[r]}</option>
      ))}
    </select>
  )
}