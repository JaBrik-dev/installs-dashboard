import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import { useSelector, useDispatch } from 'react-redux'

import { fetchAdmins, removeAdmin } from 'src/redux/slices/adminsSlice'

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
import { cilTrash, cilPencil } from '@coreui/icons'

import AddAdminModalForm from 'src/components/addAdminModalForm/AddAdminModalForm'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'
import toast from 'react-hot-toast'

const Users = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [currAdminLogin, setCurrAdminLogin] = useState(null)

  const { admins, status } = useSelector((state) => state.admins)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchAdmins())
  }, [])

  const handleAddModalOpen = (login) => {
    setCurrAdminLogin(login)
    setIsAddModalOpen(true)
  }

  const handleAddModalClose = () => {
    setIsAddModalOpen(false)
  }

  const content =
    status === 'idle' ? <Table items={admins} handleOpenModal={handleAddModalOpen} /> : null

  const loading = status === 'loading' ? <WaitingSpinner isTableSpinner colSpan={3} /> : null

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
                    <CTableHeaderCell className="bg-body-tertiary">User</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">Role</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      <CButton color="dark" onClick={() => handleAddModalOpen()} className="me-1">
                        Добавить
                      </CButton>
                    </CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {content}
                  {loading}
                  {error}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <AddAdminModalForm
        currAdminLogin={currAdminLogin}
        handleClose={handleAddModalClose}
        isOpen={isAddModalOpen}
      />
    </>
  )
}

const Table = ({ items, handleOpenModal }) => {
  const dispatch = useDispatch()

  const deleteUser = (login) => {
    toast.promise(dispatch(removeAdmin(login)).unwrap(), {
      loading: 'Загрузка..',
      error: 'Произошла ошибка при удалении админа',
      success: 'Админ удален успешно',
    })
  }

  return (
    <>
      {items.length ? (
        items.map((item, index) => (
          <CTableRow v-for="item in tableItems" key={index}>
            <CTableDataCell>
              <div>{item.login}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{item.role}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              {' '}
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Изменить</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => handleOpenModal(item.login)} as="button">
                    <CIcon icon={cilPencil} /> Изменить данные
                  </CDropdownItem>
                  <CDropdownItem onClick={() => deleteUser(item.login)} as="button">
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
            <div className="text-center">Нет пользователей</div>
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

Table.propTypes = {
  items: PropTypes.array,
  handleOpenModal: PropTypes.func,
}

export default Users
