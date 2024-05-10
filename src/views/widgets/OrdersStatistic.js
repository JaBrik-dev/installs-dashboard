import React, { useEffect, useRef, useState } from 'react'

import { CCol, CWidgetStatsA, CSpinner } from '@coreui/react'
import { getStyle } from '@coreui/utils'
import { CChartLine } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import { cilArrowBottom } from '@coreui/icons'

import InstallsAdminService from 'src/services/InstallsAdminService'
import StatWaitingSpinner from 'src/components/statWaitingSpinner/StatWaitingSpinner'

const { getOrdersStat } = new InstallsAdminService()

const OrdersStatistic = () => {
  const [ordersStatistic, setOrdersStatistic] = useState([])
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

    getOrdersStat().then((data) => {
      setOrdersStatistic(data)
      setStatus('idle')
    })
  }, [])

  const loading = status === 'loading' ? <StatWaitingSpinner /> : null

  const viewChart =
    status === 'idle' ? (
      <CChartLine
        ref={widgetChartRef1}
        className="mt-3 mx-3"
        style={{ height: '70px' }}
        data={{
          labels: ordersStatistic.labels,
          datasets: [
            {
              label: 'Orders',
              backgroundColor: 'transparent',
              borderColor: 'rgba(255,255,255,.55)',
              pointBackgroundColor: getStyle('--cui-black'),
              data: ordersStatistic.data,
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
              // min: -1,
              // max: 100,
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
    ) : null

  return (
    <CCol sm={6} xl={4} xxl={3}>
      <CWidgetStatsA
        value={
          <>
            {status === 'idle' ? (
              <>
                26K{' '}
                <span className="fs-6 fw-normal">
                  (-12.4% <CIcon icon={cilArrowBottom} />)
                </span>
              </>
            ) : null}
          </>
        }
        title={status === 'idle' ? 'Users' : ''}
        chart={
          <>
            {loading}
            {viewChart}
          </>
        }
      />
    </CCol>
  )
}

export default OrdersStatistic
