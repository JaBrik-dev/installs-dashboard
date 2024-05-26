import { CCard, CCardBody, CCol, CContainer, CRow } from '@coreui/react'
import React from 'react'
import toast from 'react-hot-toast'

import UniversalForm from 'src/components/universalForm/UniversalForm'
import InstallsAdminService from 'src/services/InstallsAdminService'

const fields = [
  {
    label: 'USDT TRC20 адрес',
    key: 'usdtTrc20',
    type: 'text',
    value: '',
  },
  {
    label: 'USDT ERC20 адрес',
    key: 'usdtErc20',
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

const { updateWallet } = new InstallsAdminService()

const coinInfoObj = {
  btc: {
    coin: 'btc',
    network: null,
  },
  usdtErc20: {
    coin: 'usdt',
    network: 'erc20',
  },
  usdtTrc20: {
    coin: 'usdt',
    network: 'trc20',
  },
}

const updateCoinWallet = (coin, address) => {
  const coinInfo = coinInfoObj[coin]

  const data = {
    ...coinInfo,
    new_wallet: address,
  }

  return updateWallet(data)
}

const MasterWallet = () => {
  const onSubmit = (values) => {
    const promises = []

    for (const key in values) {
      if (key !== 'rules') {
        promises.push(updateCoinWallet(key, values[key]))
      } else {
        console.log('updateRules')
      }
    }

    toast.promise(
      Promise.all(promises),
      {
        loading: 'Загрузка...',
        success: `Настройки успешно применены`,
        error: `Что-то пошло не так...`,
      },
      {
        style: {
          minWidth: '250px',
        },
        success: {
          duration: 5000,
          icon: '🔥',
        },
      },
    )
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
