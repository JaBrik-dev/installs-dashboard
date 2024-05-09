import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'

const fields = [
  {
    label: 'Логин',
    key: 'login',
    type: 'text',
    value: '',
  },
  {
    label: 'Пароль',
    key: 'password',
    type: 'password',
    value: '',
  },
  {
    label: 'Роль',
    key: 'role',
    type: 'select',
    options: [
      { value: 'admin', label: 'Администратор' },
      { value: 'user', label: 'Пользователь' },
    ],
  },
]

const AddAdminModalForm = ({ isOpen, currAdminLogin, handleClose }) => {
  const [inputs, setInputs] = useState([])

  const { admins } = useSelector((state) => state.admins)

  useEffect(() => {
    if (!currAdminLogin) {
      setInputs(fields)
      return
    }

    const admin = admins.find((item) => item.login === currAdminLogin)

    setInputs(inputs.map((input) => ({ ...input, value: admin[input.key] })))
  }, [admins, currAdminLogin])

  return (
    <ModalWindow title="Добавление пользователя" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={(values) => console.log(values)} />
    </ModalWindow>
  )
}

AddAdminModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  currAdminLogin: PropTypes.string,
}

export default AddAdminModalForm
