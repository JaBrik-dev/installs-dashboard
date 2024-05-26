import { CCard, CCardBody, CCol, CContainer, CRow } from '@coreui/react'
import React from 'react'

import UniversalForm from 'src/components/universalForm/UniversalForm'

const fields = [
  {
    label: 'USDT адрес',
    key: 'usdt',
    type: 'text',
    value: '',
  },
  {
    label: 'BTC адрес',
    key: 'btc',
    type: 'text',
    value: '',
  },
  {
    label: 'Правила сервиса',
    key: 'rules',
    type: 'textArea',
    value: '',
  },
]

const MasterWallet = () => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CContainer xl>
                <UniversalForm formFields={fields} onSubmit={onSubmit} />
              </CContainer>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default MasterWallet
