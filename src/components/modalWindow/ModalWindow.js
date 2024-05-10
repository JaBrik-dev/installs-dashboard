import PropTypes from 'prop-types'
import React from 'react'
import { CModal, CModalHeader, CModalTitle } from '@coreui/react'

const ModalWindow = ({ title, isOpen, handleClose, children }) => {
  return (
    <CModal alignment="center" visible={isOpen} onClose={handleClose}>
      <CModalHeader>
        <CModalTitle>{title}</CModalTitle>
      </CModalHeader>
      {children}
    </CModal>
  )
}

ModalWindow.propTypes = {
  title: PropTypes.string,
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  children: PropTypes.node,
}

export default ModalWindow
