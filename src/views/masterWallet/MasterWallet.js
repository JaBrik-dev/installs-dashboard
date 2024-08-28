import { CCard, CCardBody, CCol, CContainer, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import ErrorAlert from 'src/components/errorAlert/ErrorAlert'
import StatWaitingSpinner from 'src/components/statWaitingSpinner/StatWaitingSpinner'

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

const { updateWallet, updateRulesOfUse, getRulesOfUse, getWalletAddress } =
  new InstallsAdminService()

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

const getData = async (target, index) => {
  const coinInfo = coinInfoObj[target]

  if (coinInfo) {
    return getWalletAddress(coinInfo.coin, coinInfo.network ?? '').then((data) => {
      fields[index].value = data.wallet
    })
  } else {
    return getRulesOfUse().then((data) => {
      fields[index].value = data
    })
  }
}

const setValues = async (setStatus) => {
  setStatus('loading')

  const promises = []

  fields.forEach(({ key }, index) => {
    promises.push(getData(key, index))
  })

  return Promise.all(promises)
    .then(() => setStatus('idle'))
    .catch(() => setStatus('error'))
}

const MasterWallet = () => {
  const [status, setStatus] = useState('idle')
  const [inputs, setInputs] = useState([])

  useEffect(() => {
    setValues(setStatus).then(() => {
      setInputs(fields)
    })
  }, [])

  const onSubmit = (values) => {
    const promises = []

    for (const key in values) {
      if (key !== 'rules') {
        promises.push(updateCoinWallet(key, values[key]))
      } else {
        console.log('updateRules')
      }
    }

    promises.push(updateRulesOfUse({ content: values.rules }))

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

  const loading = status === 'loading' ? <StatWaitingSpinner /> : null

  const content =
    status === 'idle' ? <UniversalForm formFields={inputs} onSubmit={onSubmit} /> : null

  const error = status === 'error' ? <ErrorAlert /> : null

  return (
    <>
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardBody>
              <CContainer xl>
                {content}
                {loading}
                {error}
              </CContainer>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default MasterWallet
