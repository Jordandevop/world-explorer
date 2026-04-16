import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchCountries = createAsyncThunk(
  'countries/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(
  'https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,cca3,translations'
)
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
      return await res.json()
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

const initialState = {
  items: [],         
  status: 'idle',     
  error: null,

  // Filtres
  searchQuery: '',
  selectedRegion: '',

  // Pagination
  currentPage: 1,
  itemsPerPage: 12,
}


const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
      state.currentPage = 1 
    },
    setSelectedRegion(state, action) {
      state.selectedRegion = action.payload
      state.currentPage = 1 
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { setSearchQuery, setSelectedRegion, setCurrentPage } = countriesSlice.actions
export default countriesSlice.reducer