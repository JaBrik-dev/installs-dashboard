import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getTariffs, addTariff, updateTariff, deleteTariff } = new InstallsAdminService()

export const fetchTariffs = createAsyncThunk('tariffs/getTariffs', async () => {
  const response = await getTariffs()
  return response
})

export const addNewTariff = createAsyncThunk('tariffs/addTariff', async (tariffData) => {
  const response = await addTariff(tariffData)
  return response
})

export const updateTariffById = createAsyncThunk('tariffs/updateTariff', async (tariffData) => {
  const response = await updateTariff(tariffData)
  return response
})

export const removeTariff = createAsyncThunk('tariffs/removeTariff', async (tariffData) => {
  const response = await deleteTariff(tariffData)
  return response
})

const initialState = {
  tariffs: [],
  status: 'idle',
}

const onFullfilled = (state, action) => {
  state.tariffs = action.payload
  state.status = 'idle'
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state) => {
  state.status = 'error'
}

const themeSlice = createSlice({
  name: 'tariffs',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchTariffs.fulfilled, onFullfilled)
      .addCase(fetchTariffs.pending, onPending)
      .addCase(fetchTariffs.rejected, onRejected)
      .addCase(addNewTariff.fulfilled, onFullfilled)
      .addCase(addNewTariff.pending, onPending)
      .addCase(addNewTariff.rejected, onRejected)
      .addCase(updateTariffById.fulfilled, onFullfilled)
      .addCase(updateTariffById.pending, onPending)
      .addCase(updateTariffById.rejected, onRejected)
      .addCase(removeTariff.fulfilled, onFullfilled)
      .addCase(removeTariff.pending, onPending)
      .addCase(removeTariff.rejected, onRejected)
  },
})

const { reducer, actions } = themeSlice
export default reducer
