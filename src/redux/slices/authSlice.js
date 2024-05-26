import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { adminAuth } = new InstallsAdminService()

export const fetchAuth = createAsyncThunk('auth/authorization', async (loginData) => {
  const response = await adminAuth(loginData)
  return response
})

const initialValues = {
  isAuth: false,
  roleValue: localStorage.getItem('roleValue') ?? 0,
  status: 'idle',
}

const authSlice = createSlice({
  name: 'auth',
  initialState: initialValues,
  reducers: {
    setAuth(state, { payload }) {
      state.isAuth = payload
    },
    setStatus(state, { payload }) {
      state.status = payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuth.fulfilled, (state, action) => {
        localStorage.setItem('token', action.payload.access_token)
        localStorage.setItem('refreshToken', action.payload.refresh_token)
        localStorage.setItem('roleValue', action.payload.role)

        state.roleValue = action.payload.role
        state.isAuth = true
        state.status = 'idle'
      })
      .addCase(fetchAuth.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchAuth.rejected, (state) => {
        state.status = 'error'
      })
  },
})

const { reducer, actions } = authSlice
export const { setAuth, setStatus } = actions
export default reducer
