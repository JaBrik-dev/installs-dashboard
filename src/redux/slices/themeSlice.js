import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  sidebarShow: true,
  theme: 'dark',
  sidebarUnfoldable: false,
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    set(state, { payload }) {
      return { ...state, ...payload }
    },
  },
})

const { reducer, actions } = themeSlice
export const { set } = actions
export default reducer
