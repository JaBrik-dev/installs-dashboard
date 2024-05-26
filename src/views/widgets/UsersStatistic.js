import React, { useEffect, useRef, useState } from 'react'

import { CCol, CWidgetStatsF } from '@coreui/react'
import { getStyle } from '@coreui/utils'
import CIcon from '@coreui/icons-react'
import { cilPeople } from '@coreui/icons'

import StatWaitingSpinner from 'src/components/statWaitingSpinner/StatWaitingSpinner'

import InstallsAdminService from 'src/services/InstallsAdminService'
import setErrorStatus from 'src/utils/setStatusNoperm'

const { getUsersCount } = new InstallsAdminService()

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
      .catch((e) => {
        setErrorStatus(setStatus, e)
      })
  }, [])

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
          title="users"
          value={usersCount}
          style={{ height: '100%' }}
        />
      </CCol>
    ) : null

  return <>{view}</>
}

export default UsersStatistic
