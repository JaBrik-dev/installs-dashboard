import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isLoading: false,
}

const loadingSlice = createSlice({
  name: 'loading',
  initialState,
  reducers: {
    setIsLoading: (state, action) => {
      state.isLoading = action.payload
    },
  },
})

const { reducer, actions } = loadingSlice
export const { setIsLoading } = actions
export default reducer
