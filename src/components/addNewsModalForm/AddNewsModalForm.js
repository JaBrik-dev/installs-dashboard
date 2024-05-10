import PropTypes from 'prop-types'

import React, { useCallback, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import ModalWindow from '../modalWindow/ModalWindow'
import UniversalForm from '../universalForm/UniversalForm'
import { createNews, updateNewsById } from 'src/redux/slices/newsSlice'

const fields = [
  {
    label: 'Название',
    key: 'title',
    type: 'text',
    value: '',
  },
  {
    label: 'Контент',
    key: 'content',
    type: 'textArea',
    value: '',
  },
]

const AddNewsModalForm = ({ isOpen, handleClose, currNewId }) => {
  const [inputs, setInputs] = useState([])

  const { news } = useSelector((state) => state.news)

  useEffect(() => {
    if (!currNewId) {
      setInputs(fields)
      return
    }

    const currNew = news.find((item) => item.id === currNewId)
    setInputs(fields.map((input) => ({ ...input, value: currNew[input.key] })))
  }, [news, currNewId])

  const dispatch = useDispatch()

  const onSubmit = useCallback(
    (values) => {
      if (currNewId) {
        dispatch(updateNewsById({ ...values, id: currNewId }))
      } else {
        dispatch(createNews(values))
      }

      handleClose()
    },
    [currNewId, handleClose],
  )

  return (
    <ModalWindow title="Добавление новости" isOpen={isOpen} handleClose={handleClose}>
      <UniversalForm formFields={inputs} onSubmit={onSubmit} />
    </ModalWindow>
  )
}

AddNewsModalForm.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  currNewId: PropTypes.string,
}

export default AddNewsModalForm
