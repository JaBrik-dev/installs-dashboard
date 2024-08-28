import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getPromotions, updatePromotion, addPromotion, deletePromotion } = new InstallsAdminService()

export const fetchPromotions = createAsyncThunk('promotions/getPromotions', async () => {
  const response = await getPromotions()
  return response
})

export const addNewPromotion = createAsyncThunk(
  'promotions/addPromotion',
  async (promotionData) => {
    const response = await addPromotion(promotionData)
    return response
  },
)

export const updatePromotionById = createAsyncThunk(
  'promotions/updatePromotion',
  async (promotionData) => {
    const response = await updatePromotion(promotionData)
    return response
  },
)

export const removePromotion = createAsyncThunk(
  'promotions/deletePromotion',
  async (promotionData) => {
    const response = await deletePromotion(promotionData)
    return response
  },
)

const initialState = {
  promotions: [],
  status: 'idle',
}

const onFullfilled = (state, action) => {
  state.promotions = action.payload
  state.status = 'idle'
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state) => {
  state.status = 'error'
}

const promotionsSlice = createSlice({
  name: 'promotions',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchPromotions.fulfilled, onFullfilled)
      .addCase(fetchPromotions.pending, onPending)
      .addCase(fetchPromotions.rejected, onRejected)
      .addCase(addNewPromotion.fulfilled, onFullfilled)
      .addCase(addNewPromotion.pending, onPending)
      .addCase(addNewPromotion.rejected, onRejected)
      .addCase(updatePromotionById.fulfilled, onFullfilled)
      .addCase(updatePromotionById.pending, onPending)
      .addCase(updatePromotionById.rejected, onRejected)
      .addCase(removePromotion.fulfilled, onFullfilled)
      .addCase(removePromotion.pending, onPending)
      .addCase(removePromotion.rejected, onRejected)
  },
})

const { reducer, actions } = promotionsSlice
export default reducer
