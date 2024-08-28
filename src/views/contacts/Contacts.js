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
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilTrash, cilPencil } from '@coreui/icons'
import AddNewsModalForm from 'src/components/addNewsModalForm/AddNewsModalForm'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'
import { fetchContacts, removeContact } from 'src/redux/slices/contactsSlice'
import AddContactModalForm from 'src/components/addContactModalForm/addContactModalForm'

const Contacts = () => {
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false)
  const [currContactId, setCurrContactId] = useState(null)

  const { contacts, status } = useSelector((state) => state.contacts)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchContacts())
  }, [])

  const openAddContactModal = (id) => {
    setCurrContactId(id)
    setIsAddContactModalOpen(true)
  }

  const handleCloseAddContactModal = () => {
    setIsAddContactModalOpen(false)
  }

  const content =
    status === 'idle' ? (
      <Content handleModalOpen={(id) => openAddContactModal(id)} items={contacts} />
    ) : null

  const loading = status === 'loading' ? <WaitingSpinner isTableSpinner colSpan={2} /> : null

  const error = status === 'error' ? <ErrorAlert isTableError colSpan={2} /> : null

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CTable align="middle" className="mb-0 border" hover responsive>
                <CTableHead className="text-nowrap">
                  <CTableRow>
                    <CTableHeaderCell className="bg-body-tertiary">Имя</CTableHeaderCell>
                    <CTableHeaderCell className="bg-body-tertiary text-end">
                      <CButton onClick={() => openAddContactModal()} color="dark" className="me-1">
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
      <AddContactModalForm
        currContactId={currContactId}
        isOpen={isAddContactModalOpen}
        handleClose={handleCloseAddContactModal}
      />
    </>
  )
}

const Content = ({ items, handleModalOpen }) => {
  const dispatch = useDispatch()

  const deleteContact = (id) => {
    dispatch(removeContact(id))
  }

  return (
    <>
      {items.length ? (
        items.map((item, index) => (
          <CTableRow v-for="item in tableItems" key={index}>
            <CTableDataCell>
              <div>{item.title}</div>
            </CTableDataCell>
            <CTableDataCell className="text-end">
              <CDropdown as="div" variant="btn-group">
                <CDropdownToggle color="dark">Действие</CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => handleModalOpen(item.id)} as="button">
                    <CIcon icon={cilPencil} /> Изменить контакт
                  </CDropdownItem>
                  <CDropdownItem onClick={() => deleteContact(item.id)} as="button">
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
            <div className="text-center">Нет контактов</div>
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

export default Contacts
