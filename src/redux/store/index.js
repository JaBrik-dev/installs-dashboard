import { configureStore } from '@reduxjs/toolkit'

import { auth, theme, tariffs, news, promotions, loading, users, admins, orders } from '../slices'

const store = configureStore({
  reducer: { auth, theme, tariffs, news, promotions, loading, users, admins, orders },
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['action'],
        ignoredActionPaths: ['payload'],
      },
    }),
})

export default store
