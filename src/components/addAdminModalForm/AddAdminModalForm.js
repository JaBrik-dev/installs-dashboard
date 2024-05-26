import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import roles from 'src/config/roles.config'
import { manageAdmin } from 'src/redux/slices/adminsSlice'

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
    options: roles,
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

    setInputs(
      inputs.map((input) => {
        if (input.key === 'login') {
          return { ...input, value: admin[input.key], disabled: true }
        }

        return { ...input, value: admin[input.key] }
      }),
    )
  }, [admins, currAdminLogin])

  const dispatch = useDispatch()

  const onCreateAdmin = (values) => {
    dispatch(manageAdmin(values))

    handleClose()
  }

  console.log('render')

  return (
    <ModalWindow title="Добавление пользователя" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={onCreateAdmin} />
    </ModalWindow>
  )
}

AddAdminModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  currAdminLogin: PropTypes.string,
}

export default AddAdminModalForm
