import PropTypes from 'prop-types'

import React, { useCallback, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import { addNewTariff, updateTariffById } from 'src/redux/slices/tariffsSlice'
import { fetchAdmins } from 'src/redux/slices/adminsSlice'
import { roleNames } from 'src/config/roles.config'
const fields = [
  {
    label: 'Название',
    key: 'title',
    type: 'text',
    value: '',
  },
  {
    label: 'Ссылка для статистики',
    key: 'statistic_link',
    type: 'text',
    value: '',
  },
  {
    label: 'Ссылка для загрузки файла',
    key: 'upload_file_link',
    type: 'text',
    value: '',
  },
  {
    label: 'Ссылка для запуска пролива',
    key: 'flow_start_link',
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
  {
    label: 'Паблишер',
    key: 'publisher',
    type: 'select',
    options: [],
  },
  {
    label: 'Разрешить отмену заказа',
    key: 'cancelable',
    type: 'checkbox',
    value: false,
  },
]

const AddTariffModalForm = ({ isOpen, handleClose, tariffId }) => {
  const [inputs, setInputs] = useState([])

  const { tariffs } = useSelector((state) => state.tariffs)
  const { admins } = useSelector((state) => state.admins)

  const dispatch = useDispatch()

  useEffect(() => {
    if (admins.length) return

    dispatch(fetchAdmins())
  }, [])

  const getPublisherOptions = () => {
    if (!admins.length) return

    const publishers = admins.filter((admin) => admin.role === roleNames.publisher)
    const publishersOptions = publishers.map((publisher) => ({
      value: publisher.login,
      label: publisher.login,
    }))

    return publishersOptions
  }

  const getDefaultInputs = () => {
    const publisherOptions = getPublisherOptions()

    const inputsWithPublisherOptions = fields.map((input) => {
      if (input.key === 'publisher') {
        return { ...input, options: publisherOptions }
      }

      return input
    })

    return inputsWithPublisherOptions
  }

  useEffect(() => {
    const defaultInputs = getDefaultInputs()

    if (!tariffId) {
      setInputs(defaultInputs)
      return
    }

    const tariff = tariffs.find((item) => item.id === tariffId)
    const inputsWithValue = defaultInputs.map((input) => ({
      ...input,
      value: tariff[input.key],
    }))

    setInputs(inputsWithValue)
  }, [tariffs, tariffId, admins])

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
