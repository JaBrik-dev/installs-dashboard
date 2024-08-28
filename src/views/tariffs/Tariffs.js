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
import AddTariffModalForm from 'src/components/addTariffModalForm/AddTariffModalForm'
import { fetchTariffs, removeTariff } from 'src/redux/slices/tariffsSlice'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'
import toast from 'react-hot-toast'

const Tariffs = () => {
  const [isAddTariffModalOpen, setIsAddTariffModalOpen] = useState(false)
  const [currTariffId, setCurrTariffId] = useState(null)

  const handleOpenTariffModal = (id) => {
    setCurrTariffId(id)
    setIsAddTariffModalOpen(true)
  }

  const handleCloseTariffModal = () => {
    setIsAddTariffModalOpen(false)
  }

  const { tariffs, status } = useSelector((state) => state.tariffs)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchTariffs())
  }, [])

  const content =
    status === 'idle' ? (
      <Table handleOpenTariffModal={handleOpenTariffModal} items={tariffs} />
    ) : null
  const loading = status === 'loading' ? <WaitingSpinner colSpan={3} isTableSpinner /> : null
  const error = status === 'error' ? <ErrorAlert isTableError colSpan={3} /> : null

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">Tariff</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">Price</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      <CButton
                        color="dark"
                        onClick={() => handleOpenTariffModal()}
                        className="me-1"
                      >
                        Добавить
                      </CButton>
                    </CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {loading}
                  {error}
                  {content}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <AddTariffModalForm
        tariffId={currTariffId}
        handleClose={handleCloseTariffModal}
        isOpen={isAddTariffModalOpen}
      />
    </>
  )
}

const Table = ({ items, handleOpenTariffModal }) => {
  const dispatch = useDispatch()

  const deleteTariff = (id) => {
    const sendData = {
      id,
    }

    toast.promise(dispatch(removeTariff(sendData)).unwrap(), {
      loading: 'Загрузка..',
      error: 'Произошла ошибка при удалении тарифа',
      success: 'Тариф удален успешно',
    })
  }

  return (
    <>
      {items.length ? (
        items.map((item, index) => (
          <CTableRow v-for="item in tableItems" key={item.id}>
            <CTableDataCell>
              <div>{item.title}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{item.price_per_install}/инсталл</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              {' '}
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Изменить</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => handleOpenTariffModal(item.id)} as="button">
                    <CIcon icon={cilPencil} /> Изменить тариф
                  </CDropdownItem>
                  <CDropdownItem onClick={() => deleteTariff(item.id)} as="button">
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
            <div className="text-center">Нет тарифов</div>
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

Table.propTypes = {
  items: PropTypes.array,
  handleOpenTariffModal: PropTypes.func,
}

export default Tariffs
