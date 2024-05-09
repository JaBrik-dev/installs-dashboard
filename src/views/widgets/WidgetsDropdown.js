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

import InstallsAdminService from 'src/services/InstallsAdminService'
import WaitingSpinner from 'src/components/waitingSpinner/WaitingSpinner'
import useShowLoading from 'src/hooks/useShowLoading'

const { getUsersCount } = new InstallsAdminService()

const WidgetsDropdown = (props) => {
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

  const showLoading = useShowLoading()

  useEffect(() => {
    showLoading(status === 'loading')
  }, [status])

  return (
    <>
      <CRow className={props.className} xs={{ gutter: 4 }}>
        <CCol sm={6} xl={4} xxl={3}>
          <CWidgetStatsF
            icon={<CIcon /* width={23} */ icon={cilPeople} size="3xl" />}
            title="users"
            value={usersCount}
            style={{ height: '100%' }}
          />
        </CCol>
        <CCol sm={6} xl={4} xxl={3}>
          <CWidgetStatsA
            color="primary"
            value={
              <>
                26K{' '}
                <span className="fs-6 fw-normal">
                  (-12.4% <CIcon icon={cilArrowBottom} />)
                </span>
              </>
            }
            title="Users"
            chart={
              <CChartLine
                ref={widgetChartRef1}
                className="mt-3 mx-3"
                style={{ height: '70px' }}
                data={{
                  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                  datasets: [
                    {
                      label: 'Orders',
                      backgroundColor: 'transparent',
                      borderColor: 'rgba(255,255,255,.55)',
                      pointBackgroundColor: getStyle('--cui-primary'),
                      data: [90, 59, 84, 84, 51, 55, 40],
                    },
                  ],
                }}
                options={{
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  maintainAspectRatio: false,
                  scales: {
                    x: {
                      border: {
                        display: false,
                      },
                      grid: {
                        display: false,
                        drawBorder: false,
                      },
                      ticks: {
                        display: false,
                      },
                    },
                    y: {
                      min: 30,
                      max: 100,
                      display: false,
                      grid: {
                        display: false,
                      },
                      ticks: {
                        display: false,
                      },
                    },
                  },
                  elements: {
                    line: {
                      borderWidth: 1,
                      tension: 0.4,
                    },
                    point: {
                      radius: 4,
                      hitRadius: 10,
                      hoverRadius: 4,
                    },
                  },
                }}
              />
            }
          />
        </CCol>
      </CRow>
    </>
  )
}

WidgetsDropdown.propTypes = {
  className: PropTypes.string,
  withCharts: PropTypes.bool,
}

export default WidgetsDropdown
