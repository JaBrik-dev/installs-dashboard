import React, { useEffect, useState } from 'react'

import PropTypes from 'prop-types'

import { useSelector, useDispatch } from 'react-redux'

import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CRow,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTrash, cilPencil } from '@coreui/icons'
import AddPromotionModalForm from 'src/components/addPromotionModalForm/AddPromotionModalForm'
import { fetchPromotions, removePromotion } from 'src/redux/slices/promotionsSlice'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import toast from 'react-hot-toast'

const Promotions = () => {
  const [isAddPromotionModalOpen, setIsAddPromotionModalOpen] = useState(false)
  const [currPromotionId, setCurrPromotionId] = useState(null)

  const handleOpenPromotionModal = (id) => {
    console.log(id)
    setCurrPromotionId(id)
    setIsAddPromotionModalOpen(true)
  }

  const handleClosePromotionModal = () => {
    setIsAddPromotionModalOpen(false)
  }

  const { promotions, status } = useSelector((state) => state.promotions)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchPromotions())
  }, [])

  const content =
    status === 'idle' ? (
      <Table handleOpenPromotionModal={handleOpenPromotionModal} items={promotions} />
    ) : null
  const loading = status === 'loading' ? <WaitingSpinner colSpan={3} isTableSpinner /> : null

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">Название</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      Дата окончания
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      <CButton
                        color="dark"
                        onClick={() => handleOpenPromotionModal()}
                        className="me-1"
                      >
                        Добавить
                      </CButton>
                    </CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {loading}
                  {content}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <AddPromotionModalForm
        promotionId={currPromotionId}
        handleClose={handleClosePromotionModal}
        isOpen={isAddPromotionModalOpen}
      />
    </>
  )
}

const Table = ({ items, handleOpenPromotionModal }) => {
  const dispatch = useDispatch()

  const onDeletePromotion = (id) => {
    const sendData = { id }

    toast.promise(dispatch(removePromotion(sendData)).unwrap(), {
      loading: 'Загрузка..',
      error: 'Произошла ошибка при удалении акции',
      success: 'Акция удалена успешно',
    })
  }

  return (
    <>
      {items.length ? (
        items.map((item) => (
          <CTableRow v-for="item in tableItems" key={item.id}>
            <CTableDataCell>
              <div>{item.title}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{item.end_date}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              {' '}
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Изменить</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => handleOpenPromotionModal(item.id)} as="button">
                    <CIcon icon={cilPencil} /> Изменить акцию
                  </CDropdownItem>
                  <CDropdownItem onClick={() => onDeletePromotion(item.id)} as="button">
                    <CIcon icon={cilTrash} /> Удалить
                  </CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </CTableDataCell>
          </CTableRow>
        ))
      ) : (
        <CTableRow v-for="item in tableItems">
          <CTableDataCell colSpan={3}>
            <div className="text-center">Нет акций</div>
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

Table.propTypes = {
  items: PropTypes.array,
  handleOpenPromotionModal: PropTypes.func,
}

export default Promotions
