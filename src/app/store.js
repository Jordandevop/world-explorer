import { configureStore } from "@reduxjs/toolkit";
import countriesReducer from '../features/countries/countriesSlice'
import countriesDetailReducer from '../features/countries/countriesDetailSlice'

export const store = configureStore({
    reducer:{
        countries: countriesReducer,
        countryDetail: countriesDetailReducer,
    }
})