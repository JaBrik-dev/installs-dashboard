import React from 'react'

import PropTypes from 'prop-types'

const { CAlert, CTableRow, CTableDataCell } = require('@coreui/react')

const errorMessage = 'Что-то пошло не так, попробуйте перезагрузить страницу'

const ErrorAlert = ({ isTableError, colSpan }) => {
  return (
    <>
      {!isTableError ? (
        <CAlert className="w-full" color="danger">
          {errorMessage}
        </CAlert>
      ) : (
        <CTableRow v-for="item in tableItems">
          <CTableDataCell colSpan={colSpan}>
            <CAlert className="mx-auto text-center" color="danger">
              {errorMessage}
            </CAlert>
          </CTableDataCell>
        </CTableRow>
      )}
    </>
  )
}

ErrorAlert.propTypes = {
  isTableError: PropTypes.bool,
  colSpan: PropTypes.number,
}

export default ErrorAlert
