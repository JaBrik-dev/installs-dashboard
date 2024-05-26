import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import roles from 'src/config/roles.config'
import { manageAdmin } from 'src/redux/slices/adminsSlice'
import onUploadFile from 'src/utils/formikOnFileChange'

const fields = [
  {
    label: 'Файл',
    key: 'file',
    type: 'file',
    value: '',
  },
]

const ChangeFileModal = ({ isOpen, currOrderId, handleClose }) => {
  const dispatch = useDispatch()

  const onCreateAdmin = async (values) => {
    if (currOrderId) {
      console.log(values.file)
      // const file = await onUploadFile(values.file[0])

      // console.log(file)
    }

    handleClose()
  }

  console.log('render')

  return (
    <ModalWindow title="Добавление пользователя" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={fields} onSubmit={onCreateAdmin} />
    </ModalWindow>
  )
}

ChangeFileModal.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  currOrderId: PropTypes.string,
}

export default ChangeFileModal
