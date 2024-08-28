import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import { useSelector, useDispatch } from 'react-redux'

import { changeBalance } from 'src/redux/slices/usersSlice'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'

import { CSpinner } from '@coreui/react'

const ChangeBalanceModal = ({ isOpen, userLogin, handleClose }) => {
  const [balance, setBalance] = useState(0)
  const [status, setStatus] = useState('idle')

  const { users } = useSelector((state) => state.users)

  useEffect(() => {
    if (!userLogin) return

    setStatus('loading')
    const user = users.find((item) => item.login === userLogin)

    setBalance(user.balance)
    setStatus('idle')
  }, [userLogin])

  const view =
    status === 'idle' ? (
      <View handleClose={handleClose} userLogin={userLogin} balance={balance} />
    ) : null

  const loading =
    status === 'loading' ? (
      <CSpinner style={{ width: '50px', height: '50px' }} color="primary" />
    ) : null

  return (
    <ModalWindow title="Пополнение баланса" isOpen={isOpen} handleClose={handleClose}>
      {view}
      {loading}
    </ModalWindow>
  )
}

const View = ({ balance, handleClose, userLogin }) => {
  const dispatch = useDispatch()

  const onSubmit = (values) => {
    const sendData = { ...values, login: userLogin }

    dispatch(changeBalance(sendData))
    handleClose()
  }

  return (
    <UniversalForm
      formFields={[{ label: 'Баланс', key: 'balance', type: 'number', value: balance }]}
      onSubmit={onSubmit}
    />
  )
}

View.propTypes = {
  balance: PropTypes.number,
  userLogin: PropTypes.string,
  handleClose: PropTypes.func,
}

ChangeBalanceModal.propTypes = {
  isOpen: PropTypes.bool,
  userLogin: PropTypes.string,
  handleClose: PropTypes.func,
}

export default ChangeBalanceModal
