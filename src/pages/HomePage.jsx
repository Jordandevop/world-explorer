import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCountries } from "../features/countries/countriesSlice";
import {
  selectPaginatedCountries,
  selectStatus,
  selectError,
  selectTotalPages,
  selectCurrentPage,
  selectTotalItems,
  selectTotalCountries,
} from "../features/countries/countriesSelectors";
import { setCurrentPage } from "../features/countries/countriesSlice";
import CountryCard from "../components/CountryCard/CountryCard";
import SearchBar from "../components/SearchBar/SearchBar";
import RegionFilter from "../components/RegionFilter/RegionFilter";
import Pagination from "../components/Pagination/Pagination";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const dispatch = useDispatch();
  const countries = useSelector(selectPaginatedCountries);
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);
  const totalPages = useSelector(selectTotalPages);
  const currentPage = useSelector(selectCurrentPage);
  const totalItems = useSelector(selectTotalItems);
  const totalCountries = useSelector(selectTotalCountries);

  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  const countLabel =
    status === "succeeded"
      ? totalItems === totalCountries
        ? `${totalCountries} nations répertoriées`
        : `${totalItems} résultats sur ${totalCountries}`
      : "Chargement de l'atlas...";

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1 className={styles.heading}>
          Atlas <span className={styles.headingAccent}>Mondial</span>
        </h1>
        <hr className={styles.divider} />
        <p className={styles.meta}>
          <span className={styles.metaDot} />
          {countLabel}
        </p>
      </div>

      <div className={styles.controls}>
        <SearchBar />
        <RegionFilter />
      </div>

      {status === "loading" && (
        <p className={styles.feedback}>Cartographie en cours…</p>
      )}
      {status === "failed" && (
        <p className={styles.feedback}>Erreur : {error}</p>
      )}

      {status === "succeeded" && (
        <>
          <div className={styles.grid}>
            {countries.length === 0 ? (
              <p className={styles.empty}>Aucune nation trouvée.</p>
            ) : (
              countries.map((country, i) => (
                <CountryCard key={country.cca3} country={country} index={i} />
              ))
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => dispatch(setCurrentPage(page))}
          />
        </>
      )}
    </main>
  );
}
