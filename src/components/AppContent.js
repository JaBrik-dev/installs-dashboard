import React, { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { CContainer, CSpinner } from '@coreui/react'

import { useSelector } from 'react-redux'

// routes config
import routes from '../routes'

const AppContent = () => {
  const { roleValue } = useSelector((state) => state.auth)

  const filterRoutesByPermissions = (routes) => {
    const filtredRoutes = routes.filter(({ permissionNum }) => roleValue >= permissionNum)
    return filtredRoutes
  }

  const filtredRoutes = filterRoutesByPermissions(routes)

  return (
    <CContainer className="px-4" lg>
      <Suspense fallback={<CSpinner color="primary" />}>
        <Routes>
          {filtredRoutes.map((route, idx) => {
            return (
              route.element && (
                <Route
                  key={idx}
                  path={route.path}
                  exact={route.exact}
                  name={route.name}
                  element={<route.element />}
                />
              )
            )
          })}
          <Route path="/" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </CContainer>
  )
}

export default React.memo(AppContent)
