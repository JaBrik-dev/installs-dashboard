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
import { fetchNews, removeNews } from 'src/redux/slices/newsSlice'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'
import toast from 'react-hot-toast'

const News = () => {
  const [isAddNewsModalOpen, setIsAddNewsModalOpen] = useState(false)
  const [currNewsId, setCurrNewsId] = useState(null)

  const { news, status } = useSelector((state) => state.news)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchNews())
  }, [])

  const onOpenAddNewsModal = (id) => {
    setCurrNewsId(id)
    setIsAddNewsModalOpen(true)
  }

  const handleCloseAddNewsModal = () => {
    setIsAddNewsModalOpen(false)
  }

  const content =
    status === 'idle' ? (
      <Content handleModalOpen={(id) => onOpenAddNewsModal(id)} items={news} />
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
                      <CButton onClick={() => onOpenAddNewsModal()} color="dark" className="me-1">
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
      <AddNewsModalForm
        currNewId={currNewsId}
        isOpen={isAddNewsModalOpen}
        handleClose={handleCloseAddNewsModal}
      />
    </>
  )
}

const Content = ({ items, handleModalOpen }) => {
  const dispatch = useDispatch()

  const onDeleteNews = (id) => {
    const sendData = { id }

    toast.promise(dispatch(removeNews(sendData)).unwrap(), {
      loading: 'Загрузка..',
      error: 'Произошла ошибка при удалении новости',
      success: 'Новость удалена успешно',
    })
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
                    <CIcon icon={cilPencil} /> Изменить новость
                  </CDropdownItem>
                  <CDropdownItem onClick={() => onDeleteNews(item.id)} as="button">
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
            <div className="text-center">Нет новостей</div>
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

export default News
