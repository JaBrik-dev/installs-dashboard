import PropTypes from 'prop-types'

import React, { useEffect, useState } from 'react'

import {
  fetchUsers,
  nextUserPage,
  prevUserPage,
  removeUser,
  setUserPage,
} from 'src/redux/slices/usersSlice'

import { useSelector, useDispatch } from 'react-redux'

import {
  CCard,
  CCardBody,
  CCardHeader,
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
import { cilHttps, cilTrash, cilDollar } from '@coreui/icons'

import Pagination from '../pagination/Pagination'
import ChangeBalanceModal from '../changeBalanceForm/ChangeBalanceForm'
import ChangeUserPasswordForm from '../changeUserPasswordModalForm/ChangeUserPasswordModalForm'
import WaitingSpinner from '../waitingSpinner/WaitingSpinner'
import ErrorAlert from '../errorAlert/ErrorAlert'
import toast from 'react-hot-toast'

const UsersTable = () => {
  const [isChangeBalanceModalOpen, setIsChangeBalanceModalOpen] = useState(false)
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false)
  const [currUserLogin, setCurrUserLogin] = useState(null)

  const { users, status, currPage, pagesCount } = useSelector((state) => state.users)

  console.log(users)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchUsers(currPage))
  }, [currPage])

  // balance modal
  const handleBalanceModalOpen = (login) => {
    setCurrUserLogin(login)
    setIsChangeBalanceModalOpen(true)
  }

  const handleBalanceModalClose = () => {
    setIsChangeBalanceModalOpen(false)
  }

  // password modal
  const handlePasswordModalOpen = (login) => {
    setCurrUserLogin(login)
    setIsChangePasswordModalOpen(true)
  }

  const handlePasswordModalClose = () => {
    setIsChangePasswordModalOpen(false)
  }

  // pagination
  const handlePageChange = (page) => {
    dispatch(setUserPage(page))
  }

  const handleNextPage = () => {
    dispatch(nextUserPage())
  }

  const handlePrevPage = () => {
    dispatch(prevUserPage())
  }

  const content =
    status === 'idle' ? (
      <TableContent
        items={users}
        handleOpenPasswordModal={handlePasswordModalOpen}
        handleOpenBalanceModal={handleBalanceModalOpen}
      />
    ) : null

  const loading = status === 'loading' ? <WaitingSpinner isTableSpinner colSpan={4} /> : null

  const error = status === 'error' ? <ErrorAlert isTableError colSpan={4} /> : null

  const view =
    status !== 'noperm' ? (
      <CRow className="mt-5">
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>Traffic {' & '} Sales</CCardHeader>
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">Пользователь</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      Баланс
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      Контакт
                    </CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end"></CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {content}
                  {loading}
                  {error}
                </CTableBody>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableDataCell colSpan="4">
                      <Pagination
                        align="end"
                        nextPage={handleNextPage}
                        prevPage={handlePrevPage}
                        setPage={handlePageChange}
                        currPage={currPage}
                        pagesCount={pagesCount}
                      />
                    </CTableDataCell>
                  </CTableRow>
                </CTableHead>
              </CTable>
              <ChangeBalanceModal
                userLogin={currUserLogin}
                isOpen={isChangeBalanceModalOpen}
                handleClose={handleBalanceModalClose}
              />
              <ChangeUserPasswordForm
                userLogin={currUserLogin}
                isOpen={isChangePasswordModalOpen}
                handleClose={handlePasswordModalClose}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    ) : null

  return <>{view}</>
}

const TableContent = ({ items, handleOpenBalanceModal, handleOpenPasswordModal }) => {
  const { currPage } = useSelector((state) => state.users)

  const openModal = (modalName, login) => {
    switch (modalName) {
      case 'balance':
        handleOpenBalanceModal(login)
        break
      case 'password':
        handleOpenPasswordModal(login)
        break
      default:
        break
    }
  }

  const dispatch = useDispatch()

  const deleteUser = (login) => {
    toast.promise(dispatch(removeUser({ login, currPage })).unwrap(), {
      loading: 'Загрузка..',
      error: 'Произошла ошибка при удалении админа',
      success: 'Админ удален успешно',
    })
  }

  return (
    <>
      {items ? (
        items.map((item, index) => (
          <CTableRow v-for="item in tableItems" key={index}>
            <CTableDataCell>
              <div>{item.login}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{item.balance}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <div>{item.contact}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              {' '}
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Изменить</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => openModal('balance', item.login)} as="button">
                    <CIcon icon={cilDollar} /> Изменить баланс
                  </CDropdownItem>
                  <CDropdownItem onClick={() => openModal('password', item.login)} as="button">
                    <CIcon icon={cilHttps} /> Изменить пароль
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

TableContent.propTypes = {
  items: PropTypes.array,
  handleOpenBalanceModal: PropTypes.func,
  handleOpenPasswordModal: PropTypes.func,
}

export default UsersTable
