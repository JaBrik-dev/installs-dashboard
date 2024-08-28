import { configureStore } from '@reduxjs/toolkit'

import {
  auth,
  theme,
  tariffs,
  news,
  promotions,
  loading,
  users,
  admins,
  orders,
  contacts,
} from '../slices'

const store = configureStore({
  reducer: { auth, theme, tariffs, news, promotions, loading, users, admins, orders, contacts },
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
