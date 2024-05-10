import React from 'react'
import PropTypes from 'prop-types'

import { CRow } from '@coreui/react'
import OrdersStatistic from './OrdersStatistic'
import UsersStatistic from './UsersStatistic'

const WidgetsDropdown = (props) => {
  return (
    <>
      <CRow className={props.className} xs={{ gutter: 4 }}>
        <UsersStatistic />
        <OrdersStatistic />
      </CRow>
    </>
  )
}

WidgetsDropdown.propTypes = {
  className: PropTypes.string,
  withCharts: PropTypes.bool,
}

export default WidgetsDropdown
