import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getNews, addNews, updateNews, deleteNews } = new InstallsAdminService()

export const fetchNews = createAsyncThunk('news/getNews', async () => {
  const response = await getNews()
  return response
})

export const createNews = createAsyncThunk('news/addNews', async (newsData) => {
  const response = await addNews(newsData)
  return response
})

export const updateNewsById = createAsyncThunk('news/updateNews', async (newsData) => {
  const response = await updateNews(newsData)
  return response
})

export const removeNews = createAsyncThunk('news/removeNews', async (newsData) => {
  const response = await deleteNews(newsData)
  return response
})

const initialState = {
  news: [],
  status: 'idle',
}

const onFullfilled = (state, action) => {
  state.news = action.payload
  state.status = 'idle'
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state) => {
  state.status = 'error'
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.fulfilled, onFullfilled)
      .addCase(fetchNews.pending, onPending)
      .addCase(fetchNews.rejected, onRejected)
      .addCase(createNews.fulfilled, onFullfilled)
      .addCase(createNews.pending, onPending)
      .addCase(createNews.rejected, onRejected)
      .addCase(updateNewsById.fulfilled, onFullfilled)
      .addCase(updateNewsById.pending, onPending)
      .addCase(updateNewsById.rejected, onRejected)
      .addCase(removeNews.fulfilled, onFullfilled)
      .addCase(removeNews.pending, onPending)
      .addCase(removeNews.rejected, onRejected)
  },
})

const { reducer, actions } = newsSlice
export default reducer
