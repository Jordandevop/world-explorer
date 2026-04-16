import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchCountryDetail = createAsyncThunk(
  'countryDetail/fetch',
  async (code, { rejectWithValue }) => {
    try {
      const [countryRes] = await Promise.all([
        fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,population,region,subregion,capital,cca3,translations,languages,currencies,borders,area,timezones`)
      ])
      if (!countryRes.ok) throw new Error('Pays introuvable')
      const country = await countryRes.json()

      let borders = []
      if (country.borders?.length) {
        const codes = country.borders.join(',')
        const bordersRes = await fetch(
          `https://restcountries.com/v3.1/alpha?codes=${codes}&fields=name,cca3,flags,translations`
        )
        borders = await bordersRes.json()
      }

      return { country, borders }
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

const countryDetailSlice = createSlice({
  name: 'countryDetail',
  initialState: {
    country: null,
    borders: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    resetDetail(state) {
      state.country = null
      state.borders = []
      state.status = 'idle'
      state.error = null
      state.lastCode = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountryDetail.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.lastCode = action.meta.arg
      })
      .addCase(fetchCountryDetail.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.country = action.payload.country
        state.borders = action.payload.borders
      })
      .addCase(fetchCountryDetail.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { resetDetail } = countryDetailSlice.actions
export default countryDetailSlice.reducer