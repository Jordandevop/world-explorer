import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCountryDetail,
  resetDetail,
} from "../features/countries/countriesDetailSlice";
import { getCapitalFr, getRegionFr } from "../utils/translations";
import styles from "./CountryDetailPage.module.css";

export default function CountryDetailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { country, borders, status, error } = useSelector(
    (s) => s.countryDetail,
  );

  useEffect(() => {
    dispatch(fetchCountryDetail(code));

    return () => {
      dispatch(resetDetail());
    };
  }, [code, dispatch]);

  if (status === "loading" || status === "idle")
    return <div className={styles.centered}>Chargement…</div>;
  if (status === "failed")
    return <div className={styles.centered}>{error}</div>;
  if (!country) return null;

  const frName = country.translations?.fra?.common ?? country.name.common;
  const capital = getCapitalFr(country.capital?.[0]);
  const region = getRegionFr(country.region);
  const subregion = country.subregion ?? "—";
  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "—";
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol ?? "?"})`)
        .join(", ")
    : "—";
  const area = country.area
    ? country.area.toLocaleString("fr-FR") + " km²"
    : "—";
  const timezone = country.timezones?.[0] ?? "—";

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.back} onClick={() => navigate("/")}>
          ← Retour à l'atlas
        </button>

        <div className={styles.hero}>
          <div className={styles.flagWrap}>
            <img
              src={country.flags.svg}
              alt={`Drapeau ${frName}`}
              className={styles.flag}
            />
          </div>
          <div className={styles.heroInfo}>
            <span className={styles.regionPill}>{region}</span>
            <h1 className={styles.name}>{frName}</h1>
            <p className={styles.officialName}>{country.name.official}</p>
            <div className={styles.statsRow}>
              <div className={styles.stat}>
                <span className={styles.statValue}>
                  {country.population.toLocaleString("fr-FR")}
                </span>
                <span className={styles.statLabel}>Habitants</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>{area}</span>
                <span className={styles.statLabel}>Superficie</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>{timezone}</span>
                <span className={styles.statLabel}>Fuseau horaire</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.detailCard}>
            <h2 className={styles.cardTitle}>Informations générales</h2>
            <div className={styles.infoGrid}>
              <InfoRow label="Capitale" value={capital} />
              <InfoRow label="Sous-région" value={subregion} />
              <InfoRow label="Langues" value={languages} />
              <InfoRow label="Monnaie" value={currencies} />
              <InfoRow label="Code pays" value={country.cca3} />
            </div>
          </div>

          {borders.length > 0 && (
            <div className={styles.detailCard}>
              <h2 className={styles.cardTitle}>Pays frontaliers</h2>
              <div className={styles.bordersGrid}>
                {borders.map((b) => {
                  const bName = b.translations?.fra?.common ?? b.name.common;
                  return (
                    <button
                      key={b.cca3}
                      className={styles.borderBtn}
                      onClick={() => navigate(`/country/${b.cca3}`)}
                    >
                      <img
                        src={b.flags.svg}
                        alt={bName}
                        className={styles.borderFlag}
                      />
                      <span>{bName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className={styles.infoRow}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value}</span>
    </div>
  );
}
