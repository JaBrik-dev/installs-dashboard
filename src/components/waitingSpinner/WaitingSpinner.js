import React from 'react'

import propTypes from 'prop-types'

import { CSpinner, CTableDataCell, CTableRow } from '@coreui/react'

const WaitingSpinner = ({ isTableSpinner, colSpan }) => {
  return (
    <>
      {!isTableSpinner ? (
        <div
          style={{ zIndex: '9999' }}
          className="bg-dark position-fixed w-100 h-100 d-flex justify-content-center align-items-center"
        >
          <CSpinner style={{ width: '50px', height: '50px' }} color="primary" />
        </div>
      ) : (
        <CTableRow v-for="item in tableItems">
          <CTableDataCell className="text-center" colSpan={colSpan}>
            <CSpinner color="primary" />
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

WaitingSpinner.propTypes = {
  isTableSpinner: propTypes.bool,
  colSpan: propTypes.number,
}

export default WaitingSpinner
