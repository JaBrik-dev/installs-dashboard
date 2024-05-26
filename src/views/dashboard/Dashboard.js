import React, { useEffect, useState } from 'react'
import classNames from 'classnames'

import {
  CAvatar,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CDropdown,
  CDropdownDivider,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cibGoogle,
  cibFacebook,
  cibLinkedin,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cibTwitter,
  cilCloudDownload,
  cilPeople,
  cilUser,
  cilUserFemale,
  cilDelete,
  cilTrash,
  cilPencil,
  cilDollar,
} from '@coreui/icons'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'

import WidgetsDropdown from '../widgets/WidgetsDropdown'
import ChangeBalanceModal from 'src/components/changeBalanceForm/ChangeBalanceForm'
import UsersTable from 'src/components/usersTable/UsersTable'

const Dashboard = () => {
  return <View />
}

const View = () => {
  const [isBalanceModalOpen, setIsBalanceModalOpen] = useState(false)
  const [userId, setUserId] = useState(null)

  const handleBalanceModalClose = () => {
    setIsBalanceModalOpen(false)
  }

  const onBalanceModalOpen = (id) => {
    setUserId(id)

    console.log('open')

    setIsBalanceModalOpen(true)
  }

  return (
    <>
      <WidgetsDropdown className="mb-4" />
      <UsersTable />
      <ChangeBalanceModal
        handleClose={handleBalanceModalClose}
        userId={userId}
        isOpen={isBalanceModalOpen}
      />
    </>
  )
}

export default Dashboard
