import PropTypes from 'prop-types'

import React, { useCallback, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import { addNewPromotion, updatePromotionById } from 'src/redux/slices/promotionsSlice'

const fields = [
  {
    label: 'Название',
    key: 'title',
    type: 'text',
    value: '',
  },
  {
    label: 'Контент',
    key: 'body',
    type: 'textArea',
    value: '',
  },
  {
    label: 'Дата окончания акции',
    key: 'end_date',
    type: 'date',
    value: '',
  },
]

const AddPromotionModalForm = ({ isOpen, handleClose, promotionId }) => {
  const [inputs, setInputs] = useState([])

  const { promotions } = useSelector((state) => state.promotions)

  useEffect(() => {
    if (!promotionId) {
      setInputs(fields)
      return
    }

    const currPromo = promotions.find((item) => item.id === promotionId)
    setInputs(fields.map((input) => ({ ...input, value: currPromo[input.key] })))
  }, [promotions, promotionId])

  const dispatch = useDispatch()

  const onSubmit = useCallback(
    (values) => {
      if (promotionId) {
        dispatch(updatePromotionById({ ...values, id: promotionId }))
      } else {
        dispatch(addNewPromotion(values))
      }

      handleClose()
    },
    [promotionId, handleClose],
  )

  return (
    <ModalWindow title="Добавление акции" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={onSubmit} />
    </ModalWindow>
  )
}

AddPromotionModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  promotionId: PropTypes.string,
}

export default AddPromotionModalForm
