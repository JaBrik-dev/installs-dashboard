import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getAdmins, addAdmin } = new InstallsAdminService()

export const fetchAdmins = createAsyncThunk('admins/fetchAdmins', async () => {
  const response = await getAdmins()
  return response
})

export const createAdmin = createAsyncThunk('admins/createAdmin', async (adminData) => {
  const response = await addAdmin(adminData)
  return response
})

const initialState = {
  admins: [],
  status: 'idle',
}

const onFullfilled = (state, action) => {
  state.admins = action.payload
  state.status = 'idle'
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state) => {
  state.status = 'error'
}

const adminsSlice = createSlice({
  name: 'admins',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmins.fulfilled, onFullfilled)
      .addCase(fetchAdmins.pending, onPending)
      .addCase(fetchAdmins.rejected, onRejected)
      .addCase(createAdmin.fulfilled, onFullfilled)
      .addCase(createAdmin.pending, onPending)
      .addCase(createAdmin.rejected, onRejected)
  },
})

const { reducer } = adminsSlice
export default reducer
