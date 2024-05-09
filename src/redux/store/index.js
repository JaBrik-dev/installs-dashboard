import { configureStore } from '@reduxjs/toolkit'

import { auth, theme, tariffs, news, promotions, loading, users, admins } from '../slices'

const store = configureStore({
  reducer: { auth, theme, tariffs, news, promotions, loading, users, admins },
  devTools: process.env.NODE_ENV !== 'production',
})

export default store
