import PropTypes from 'prop-types'
import React from 'react'
import { CModal, CModalHeader, CModalTitle } from '@coreui/react'

const ModalWindow = ({ title, isOpen, handleClose, children }) => {
  return (
    <CModal alignment="center" visible={isOpen} onClose={handleClose}>
      <CModalHeader>
        <CModalTitle>{title}</CModalTitle>
      </CModalHeader>
      {/* <CModalBody>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis
          in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisible(false)}>
            Close
          </CButton>
          <CButton color="primary">Save changes</CButton>
        </CModalFooter> */}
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
