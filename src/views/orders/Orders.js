import React from 'react'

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
import { cilTrash, cilPencil, cilMediaPause, cilMediaPlay, cilFile } from '@coreui/icons'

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
                    <CTableHeaderCell className="bg-body-tertiary"></CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {items.map((item, index) => (
                    <CTableRow v-for="item in tableItems" key={index}>
                      <CTableDataCell>
                        <div>{item.name}</div>
                      </CTableDataCell>
                      <CTableDataCell>
                        <div>{item.price}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-end">
                        <div>{item.status}</div>
                      </CTableDataCell>
                      <CTableDataCell className="text-end">
                        <CDropdown as="div" variant="btn-group">
                          <CDropdownToggle color="dark">Действие</CDropdownToggle>
                          <CDropdownMenu>
                            <CDropdownItem as="button">
                              <CIcon icon={item.isRunning ? cilMediaPause : cilMediaPlay} />{' '}
                              {item.isRunning ? 'Поставить на паузу' : 'Возобновить'}
                            </CDropdownItem>
                            <CDropdownItem as="button">
                              <CIcon icon={cilFile} /> Изменить файл
                            </CDropdownItem>
                            <CDropdownItem as="button">
                              <CIcon icon={cilTrash} /> Удалить
                            </CDropdownItem>
                          </CDropdownMenu>
                        </CDropdown>
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Orders
