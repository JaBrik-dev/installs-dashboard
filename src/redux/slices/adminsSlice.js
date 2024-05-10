import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getAdmins, manageAdmin: fetchManageAdmin } = new InstallsAdminService()

export const fetchAdmins = createAsyncThunk('admins/fetchAdmins', async () => {
  const response = await getAdmins()
  return response
})

export const manageAdmin = createAsyncThunk('admins/manageAdmin', async (adminData) => {
  const response = await fetchManageAdmin(adminData)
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
      .addCase(manageAdmin.fulfilled, onFullfilled)
      .addCase(manageAdmin.pending, onPending)
      .addCase(manageAdmin.rejected, onRejected)
  },
})

const { reducer } = adminsSlice
export default reducer
