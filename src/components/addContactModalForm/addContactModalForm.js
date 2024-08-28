import PropTypes from 'prop-types'

import React, { useCallback, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import { addContact } from 'src/redux/slices/contactsSlice'

const fields = [
  {
    label: 'Название',
    key: 'title',
    type: 'text',
    value: '',
  },
  {
    label: 'SVG иконка (код)',
    key: 'icon',
    type: 'textArea',
    value: '',
  },
  {
    label: 'Ссылка',
    key: 'link',
    type: 'text',
    value: '',
  },
]

const AddContactModalForm = ({ isOpen, handleClose, currContactId }) => {
  const [inputs, setInputs] = useState([])

  const { contacts } = useSelector((state) => state.contacts)

  useEffect(() => {
    if (!currContactId) {
      setInputs(fields)
      return
    }

    const currContact = contacts.find((item) => item.id === currContactId)
    setInputs(fields.map((input) => ({ ...input, value: currContact[input.key] })))
  }, [contacts, currContactId])

  const dispatch = useDispatch()

  const onSubmit = useCallback(
    (values) => {
      if (currContactId) {
        dispatch(addContact({ ...values, id: currContactId }))
      } else {
        dispatch(addContact(values))
      }

      handleClose()
    },
    [currContactId, handleClose],
  )

  return (
    <ModalWindow title="Добавление новости" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={onSubmit} />
    </ModalWindow>
  )
}

AddContactModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  currContactId: PropTypes.string,
}

export default AddContactModalForm
