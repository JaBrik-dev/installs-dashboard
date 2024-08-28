import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getUsers, changeUserPassword, changeUserBalance, deleteUser } = new InstallsAdminService()

export const fetchUsers = createAsyncThunk('users/fetchUsers', async (page, thunkAPI) => {
  try {
    const response = await getUsers(page)
    return response.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data)
  }
})

export const changePassword = createAsyncThunk('users/changePassword', async (userData) => {
  const response = await changeUserPassword(userData)
  return response
})

export const changeBalance = createAsyncThunk('users/changeBalance', async (userData) => {
  const response = await changeUserBalance(userData)
  return response
})

export const removeUser = createAsyncThunk('users/removeUser', async ({ login, currPage }) => {
  const response = await deleteUser(login, currPage)
  return response
})

const initialState = {
  users: [],
  status: 'idle',
  currPage: 1,
  pagesCount: 1,
}

const onFullfilled = (state) => {
  state.status = 'idle'
}

const setUsers = (state, action) => {
  console.log(action.payload)
  state.users = action.payload.users_list
  state.pagesCount = action.payload.page_count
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

const usersSlice = createSlice({
  name: 'users',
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
      .addCase(fetchUsers.fulfilled, (state, action) => {
        onFullfilled(state, action)
        setUsers(state, action)
      })
      .addCase(fetchUsers.pending, onPending)
      .addCase(fetchUsers.rejected, onRejected)
      .addCase(removeUser.fulfilled, (state, action) => {
        onFullfilled(state, action)
        setUsers(state, action)
      })
      .addCase(removeUser.pending, onPending)
      .addCase(removeUser.rejected, onRejected)
      .addCase(changePassword.fulfilled, onFullfilled)
      .addCase(changePassword.pending, onPending)
      .addCase(changePassword.rejected, onRejected)
      .addCase(changeBalance.fulfilled, (state, action) => {
        const usersWithChangedBalance = state.users.map((user) => {
          if (user.login === action.payload.login) {
            return { ...user, balance: action.payload.balance }
          }

          return user
        })

        state.users = usersWithChangedBalance

        onFullfilled(state, action)
      })
      .addCase(changeBalance.pending, onPending)
      .addCase(changeBalance.rejected, onRejected)
  },
})

const { reducer, actions } = usersSlice
export const { nextUserPage, prevUserPage, setUserPage } = actions
export default reducer
