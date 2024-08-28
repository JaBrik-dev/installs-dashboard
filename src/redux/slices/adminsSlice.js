import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getAdmins, manageAdmin: fetchManageAdmin, deleteAdmin } = new InstallsAdminService()

export const fetchAdmins = createAsyncThunk('admins/fetchAdmins', async () => {
  const response = await getAdmins()
  return response
})

export const manageAdmin = createAsyncThunk('admins/manageAdmin', async (adminData) => {
  const response = await fetchManageAdmin(adminData)
  return response
})

export const removeAdmin = createAsyncThunk('admins/removeAdmin', async (login) => {
  const response = await deleteAdmin(login)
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
      .addCase(removeAdmin.fulfilled, onFullfilled)
      .addCase(removeAdmin.pending, onPending)
      .addCase(removeAdmin.rejected, onRejected)
  },
})

const { reducer } = adminsSlice
export default reducer
