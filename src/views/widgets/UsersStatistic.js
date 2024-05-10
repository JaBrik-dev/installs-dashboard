import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

import {
  CRow,
  CCol,
  CDropdown,
  CDropdownMenu,
  CDropdownItem,
  CDropdownToggle,
  CWidgetStatsA,
  CWidgetStatsF,
} from '@coreui/react'
import { getStyle } from '@coreui/utils'
import { CChartBar, CChartLine } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import { cilArrowBottom, cilArrowTop, cilOptions, cilPeople, cilSettings } from '@coreui/icons'

import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import useShowLoading from 'src/hooks/useShowLoading'

import InstallsAdminService from 'src/services/InstallsAdminService'
import OrdersStatistic from './OrdersStatistic'
import StatWaitingSpinner from 'src/components/statWaitingSpinner/StatWaitingSpinner'

const { getOrdersStat, getUsersCount } = new InstallsAdminService()

const UsersStatistic = () => {
  const [usersCount, setUsersCount] = useState(0)
  const [status, setStatus] = useState('idle')

  const widgetChartRef1 = useRef(null)

  useEffect(() => {
    document.documentElement.addEventListener('ColorSchemeChange', () => {
      if (widgetChartRef1.current) {
        setTimeout(() => {
          widgetChartRef1.current.data.datasets[0].pointBackgroundColor = getStyle('--cui-primary')
          widgetChartRef1.current.update()
        }, 10)
      }
    })
  }, [widgetChartRef1])

  useEffect(() => {
    setStatus('loading')
    getUsersCount()
      .then(({ users_count }) => {
        setUsersCount(users_count)
        setStatus('idle')
      })
      .catch(() => setStatus('error'))
  }, [])

  const loading = status === 'loading' ? <StatWaitingSpinner /> : null

  return (
    <CCol sm={6} xl={4} xxl={3}>
      <CWidgetStatsF
        icon={
          <>
            {status === 'idle' ? <CIcon icon={cilPeople} size="3xl" /> : null}
            {loading}
          </>
        }
        title="users"
        value={usersCount}
        style={{ height: '100%' }}
      />
    </CCol>
  )
}

export default UsersStatistic
