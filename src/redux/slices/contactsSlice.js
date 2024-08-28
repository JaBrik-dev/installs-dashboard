import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { getServiceContacts, addServiceContact, removeServiceContact } = new InstallsAdminService()

export const fetchContacts = createAsyncThunk('contacts/getContacts', async () => {
  const response = await getServiceContacts()
  return response
})

export const addContact = createAsyncThunk('contacts/addContact', async (contactData) => {
  const response = await addServiceContact(contactData)
  return response
})

export const removeContact = createAsyncThunk('contacts/removeContact', async (contactData) => {
  const response = await removeServiceContact(contactData)
  return response
})

const initialState = {
  contacts: [],
  status: 'idle',
}

const onFullfilled = (state, action) => {
  state.contacts = action.payload
  state.status = 'idle'
}

const onPending = (state) => {
  state.status = 'loading'
}

const onRejected = (state) => {
  state.status = 'error'
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.fulfilled, onFullfilled)
      .addCase(fetchContacts.pending, onPending)
      .addCase(fetchContacts.rejected, onRejected)
      .addCase(addContact.fulfilled, onFullfilled)
      .addCase(addContact.pending, onPending)
      .addCase(addContact.rejected, onRejected)
      .addCase(removeContact.fulfilled, onFullfilled)
      .addCase(removeContact.pending, onPending)
      .addCase(removeContact.rejected, onRejected)
  },
})

const { reducer } = contactsSlice
export default reducer
