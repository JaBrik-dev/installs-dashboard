import React, { useEffect, useState } from 'react'

import PropTypes from 'prop-types'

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
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilTrash,
  cilPencil,
  cilMediaPause,
  cilMediaPlay,
  cilFile,
  cilMediaStop,
} from '@coreui/icons'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCancelOrder, fetchOrders, fetchStopOrder } from 'src/redux/slices/ordersSlice'
import ChangeFileModal from 'src/components/changeFileModal/ChangeFileModal'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'

const items = [
  {
    id: 1,
    name: 'USA',
    price: 100,
    status: 'active',
    isRunning: true,
  },
  {
    id: 2,
    name: 'USA',
    price: 100,
    status: 'active',
    isRunning: true,
  },
  {
    id: 3,
    name: 'USA',
    price: 100,
    status: 'active',
    isRunning: true,
  },
  {
    id: 4,
    name: 'USA',
    price: 100,
    status: 'onPause',
    isRunning: false,
  },
]

const Orders = () => {
  const [isChangeFileModalOpen, setIsChangeFileModalOpen] = useState(false)
  const [currOrderId, setCurrOrderId] = useState(null)

  const { orders, currPage, status } = useSelector((state) => state.orders)

  const onOpenChangeFileModal = (id) => {
    setCurrOrderId(id)
    setIsChangeFileModalOpen(true)
  }

  const handleCloseChangeFileModal = () => {
    setIsChangeFileModalOpen(false)
  }

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchOrders(currPage))
  }, [])

  const items =
    status === 'idle' ? <Content items={orders} handleModalOpen={onOpenChangeFileModal} /> : null
  const loading = status === 'loading' ? <WaitingSpinner colSpan={4} isTableSpinner /> : null
  const error = status === 'error' ? <ErrorAlert isTableError colSpan={4} /> : null

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">ID</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary">Count</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      Status
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      Статус проверки файла
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary"></CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {items}
                  {loading}
                  {error}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <ChangeFileModal
        isOpen={isChangeFileModalOpen}
        currOrderId={currOrderId}
        handleClose={handleCloseChangeFileModal}
      />
    </>
  )
}

const orderStatusMsg = {
  on_check: 'Проверка файла',
  running: 'Идёт пролив',
  finalized: 'Завершен',
}

const fileCheckStatusMsg = {
  on_check: 'Проверка файла',
  successfully: 'Файл проверен, вирусов нет',
  rejected: 'Ошибка проверки файла',
  loading: 'Создание заказа',
  error: 'Произошла непредвиденная ошибка',
}

const Content = ({ items, handleModalOpen }) => {
  const dispatch = useDispatch()

  const cancelOrder = (id) => {
    const sendData = {
      order_id: id,
    }

    dispatch(fetchCancelOrder(sendData))
  }

  const stopOrder = (id) => {
    const sendData = {
      order_id: id,
    }

    dispatch(fetchStopOrder(sendData))
  }

  const toggleOrder = (id, isRunning) => {
    if (isRunning) {
      stopOrder(id)
    } else {
      console.log('start order')
    }
  }

  return (
    <>
      {items.length ? (
        items.map((item, index) => (
          <CTableRow v-for="item in tableItems" key={index}>
            <CTableDataCell>
              <div>{item.order_id}</div>
            </CTableDataCell>
            <CTableDataCell>
              <div>{item.count}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{orderStatusMsg[item.order_status] || 'Ошибка проверки статуса'}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{fileCheckStatusMsg[item.checkStatus] || 'Ошибка проверки статуса'}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Действие</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem
                    onClick={() => toggleOrder(item.order_id, item.isRunning)}
                    as="button"
                  >
                    <CIcon icon={item.order_status === 'running' ? cilMediaPause : cilMediaPlay} />{' '}
                    {item.isRunning ? 'Поставить на паузу' : 'Возобновить'}
                  </CDropdownItem>
                  <CDropdownItem onClick={() => handleModalOpen(item.order_id)} as="button">
                    <CIcon icon={cilFile} /> Изменить файл
                  </CDropdownItem>
                  <CDropdownItem onClick={() => cancelOrder(item.order_id)} as="button">
                    <CIcon icon={cilMediaStop} /> Отменить
                  </CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </CTableDataCell>
          </CTableRow>
        ))
      ) : (
        <CTableRow v-for="item in tableItems">
          <CTableDataCell colSpan={4}>
            <div className="text-center">Нет заказов</div>
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

Content.propTypes = {
  items: PropTypes.array,
  handleModalOpen: PropTypes.func,
}

export default Orders
