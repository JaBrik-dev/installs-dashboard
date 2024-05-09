import PropTypes from 'prop-types'

import React from 'react'

import { useDispatch } from 'react-redux'

import { changePassword } from 'src/redux/slices/usersSlice'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'

const fields = [
  {
    label: 'Новый пароль',
    key: 'password',
    type: 'password',
    value: '',
  },
]

const ChangeUserPasswordForm = ({ isOpen, userLogin, handleClose }) => {
  const dispatch = useDispatch()

  const onSubmit = (values) => {
    const sendData = { ...values, login: userLogin }

    dispatch(changePassword(sendData))
  }

  return (
    <ModalWindow title="Смена пароля" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={fields} onSubmit={onSubmit} />
    </ModalWindow>
  )
}

ChangeUserPasswordForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  userLogin: PropTypes.string,
}

export default ChangeUserPasswordForm
