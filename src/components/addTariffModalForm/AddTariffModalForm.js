import PropTypes from 'prop-types'

import React, { useCallback, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import { addNewTariff, updateTariffById } from 'src/redux/slices/tariffsSlice'
const fields = [
  {
    label: 'Название',
    key: 'title',
    type: 'text',
    value: '',
  },
  {
    label: 'Ссылка',
    key: 'link',
    type: 'text',
    value: '',
  },
  {
    label: 'Цена за инсталл',
    key: 'price_per_install',
    type: 'number',
    value: '',
  },
  {
    label: 'Минимальный заказ (число)',
    key: 'min_count',
    type: 'number',
    value: '',
  },
]

const AddTariffModalForm = ({ isOpen, handleClose, tariffId }) => {
  const [inputs, setInputs] = useState([])

  const { tariffs } = useSelector((state) => state.tariffs)

  console.log(tariffId)

  useEffect(() => {
    if (!tariffId) {
      setInputs(fields)
      return
    }

    const tariff = tariffs.find((item) => item.id === tariffId)
    setInputs(inputs.map((input) => ({ ...input, value: tariff[input.key] })))
  }, [tariffs, tariffId])

  const dispatch = useDispatch()

  const onSubmit = useCallback(
    (values) => {
      if (tariffId) {
        dispatch(updateTariffById({ ...values, id: tariffId }))
      } else {
        dispatch(addNewTariff(values))
      }

      handleClose()
    },
    [tariffId, handleClose],
  )

  return (
    <ModalWindow title="Добавление тарифа" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={onSubmit} />
    </ModalWindow>
  )
}

AddTariffModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  tariffId: PropTypes.string,
}

export default AddTariffModalForm
