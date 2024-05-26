import React, { useEffect, useRef, useState } from 'react'

import {
  CCol,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CWidgetStatsF,
} from '@coreui/react'
import { getStyle } from '@coreui/utils'
import CIcon from '@coreui/icons-react'
import { cilPeople, cilOptions } from '@coreui/icons'

import StatWaitingSpinner from 'src/components/statWaitingSpinner/StatWaitingSpinner'

import InstallsAdminService from 'src/services/InstallsAdminService'
import setErrorStatus from 'src/utils/setStatusNoperm'

const { getTariffStat } = new InstallsAdminService()

const TrafficStat = () => {
  const [tariffs, setTariffs] = useState([])
  const [currTariff, setCurrTariff] = useState(null)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    setStatus('loading')
    getTariffStat()
      .then((tariffs) => {
        setTariffs(tariffs)
        setCurrTariff(tariffs[0])
        setStatus('idle')
      })
      .catch((e) => {
        setErrorStatus(setStatus, e)
      })
  }, [])

  const handleChangeCurrTariff = (id) => {
    const currTariff = tariffs.find(({ tariff_id }) => id === tariff_id)

    let tariffsClone = [...tariffs]

    tariffsClone.sort((a, b) => {
      if (a.tariff_id === id) return -1 // Если a - искомый объект, он будет первым
      if (b.tariff_id === id) return 1 // Если b - искомый объект, a должен быть после b
      return 0 // В остальных случаях порядок остаётся без изменений
    })

    setTariffs(tariffsClone)
    setCurrTariff(currTariff)
  }

  const tariffItems =
    status === 'idle'
      ? tariffs.map(({ publisher, tariff_id }) => {
          return (
            <CDropdownItem onClick={() => handleChangeCurrTariff(tariff_id)} key={tariff_id}>
              {publisher}
            </CDropdownItem>
          )
        })
      : []

  const loading = status === 'loading' ? <StatWaitingSpinner /> : null

  const view =
    status !== 'noperm' ? (
      <CCol sm={6} xl={4} xxl={3}>
        <CWidgetStatsF
          icon={
            <>
              {status === 'idle' ? <CIcon icon={cilPeople} size="3xl" /> : null}
              {loading}
            </>
          }
          title={currTariff?.publisher ?? 'Загрузка..'}
          value={currTariff?.count ?? 0}
          style={{ height: '100%' }}
          footer={
            tariffItems.length ? (
              <CDropdown className="d-flex" alignment="end">
                <CDropdownToggle
                  color="transparent"
                  caret={false}
                  className="d-flex justify-content-end p-0"
                >
                  <CIcon icon={cilOptions} className="text-white" />
                </CDropdownToggle>
                <CDropdownMenu>{tariffItems}</CDropdownMenu>
              </CDropdown>
            ) : null
          }
        ></CWidgetStatsF>
      </CCol>
    ) : null

  return <>{view}</>
}

export default TrafficStat
