import { useNavigate } from 'react-router-dom'
import { getCapitalFr, getRegionFr } from '../../utils/translations'
import styles from './CountryCard.module.css'

export default function CountryCard({ country, index }) {
  const navigate = useNavigate()
  const frName = country.translations?.fra?.common ?? country.name.common

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${index * 40}ms` }}
      onClick={() => navigate(`/country/${country.cca3}`)}
    >
      <div className={styles.flagWrapper}>
        <img
          src={country.flags.svg}
          alt={`Drapeau ${frName}`}
          className={styles.flag}
          loading="lazy"
        />
      </div>

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h2 className={styles.name}>{frName}</h2>
          <span className={styles.regionBadge}>{getRegionFr(country.region)}</span>
        </div>
        <hr className={styles.separator} />
        <p className={styles.detail}>
          <span className={styles.label}>Population</span>
          <span className={styles.value}>{country.population.toLocaleString('fr-FR')}</span>
        </p>
        <p className={styles.detail}>
          <span className={styles.label}>Capitale</span>
          <span className={styles.value}>{getCapitalFr(country.capital?.[0])}</span>
        </p>
      </div>
    </article>
  )
}