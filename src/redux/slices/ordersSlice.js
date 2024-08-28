import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getOrderHistory, stopOrder, startOrder, cancelOrder, changeOrderFile } =
  new InstallsAdminService()

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async (page, thunkAPI) => {
  try {
    const response = await getOrderHistory(page)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data)
  }
})

export const fetchStopOrder = createAsyncThunk(
  'orders/fetchStopOrder',
  async (orderData, thunkAPI) => {
    try {
      const response = await stopOrder(orderData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data)
    }
  },
)

export const fetchStartOrder = createAsyncThunk(
  'orders/fetchStartOrder',
  async (orderData, thunkAPI) => {
    try {
      const response = await startOrder(orderData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data)
    }
  },
)

export const fetchCancelOrder = createAsyncThunk(
  'orders/fetchCencelOrder',
  async (orderData, thunkAPI) => {
    try {
      const response = await cancelOrder(orderData)
      return response
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data)
    }
  },
)

export const fetchChangeOrderFile = createAsyncThunk(
  'orders/fetchChangeFile',
  async (orderData) => {
    const response = changeOrderFile(orderData)
    return response
  },
)

const initialState = {
  orders: [],
  status: 'idle',
  currPage: 1,
  pagesCount: 1,
}

const onFullfilled = (state) => {
  state.status = 'idle'
}

const setOrders = (state, action) => {
  state.orders = action.payload.orders_history
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state, action) => {
  if (action.payload?.msg === 'Access denied') {
    state.status = 'noperm'
  } else {
    state.status = 'error'
  }
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    nextUserPage: (state) => {
      state.page += 1
    },
    prevUserPage: (state) => {
      if (state.page === 1) return

      state.page -= 1
    },
    setUserPage: (state, action) => {
      state.page = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.fulfilled, (state, action) => {
        onFullfilled(state)
        setOrders(state, action)
        state.pagesCount = action.payload.page_count
      })
      .addCase(fetchOrders.pending, onPending)
      .addCase(fetchOrders.rejected, onRejected)
      .addCase(fetchStopOrder.fulfilled, (state) => {
        onFullfilled(state)
      })
      .addCase(fetchStopOrder.pending, onPending)
      .addCase(fetchStopOrder.rejected, onRejected)
      .addCase(fetchStartOrder.fulfilled, (state) => {
        onFullfilled(state)
      })
      .addCase(fetchStartOrder.pending, onPending)
      .addCase(fetchStartOrder.rejected, onRejected)
      .addCase(fetchCancelOrder.fulfilled, (state) => {
        onFullfilled(state)
      })
      .addCase(fetchCancelOrder.pending, onPending)
      .addCase(fetchCancelOrder.rejected, onRejected)
      .addCase(fetchChangeOrderFile.fulfilled, (state) => {
        onFullfilled(state)
      })
      .addCase(fetchChangeOrderFile.pending, onPending)
      .addCase(fetchChangeOrderFile.rejected, onRejected)
  },
})

const { reducer, actions } = ordersSlice
export const { nextUserPage, prevUserPage, setUserPage } = actions
export default reducer
