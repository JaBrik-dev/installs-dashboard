import React, { Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'
import WaitingSpinner from './components/waitingSpinner/WaitingSpinner'
import { Toaster } from 'react-hot-toast'
import checkAndCleanLocalStorage from './utils/checkAndCleanLocalStorage'

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// Pages
const Login = React.lazy(() => import('./views/pages/login/Login'))
const Register = React.lazy(() => import('./views/pages/register/Register'))
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'))
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'))

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const { theme } = useSelector((state) => state.theme)

  const { isAuth } = useSelector((state) => state.auth)
  const { isLoading } = useSelector((state) => state.loading)

  useEffect(() => {
    // const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    // const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
    // if (theme) {
    //   setColorMode(theme)
    // }
    setColorMode(theme)

    if (isColorModeSet()) {
      return
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isAuth) {
      checkAndCleanLocalStorage()
    }
  }, [isAuth])

  const DefaultRoute = isAuth ? DefaultLayout : Login

  const loading = isLoading ? <WaitingSpinner /> : null

  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <Toaster position="top-right" />
        {loading}
        <Routes>
          <Route exact path="/404" name="Page 404" element={<Page404 />} />
          <Route exact path="/500" name="Page 500" element={<Page500 />} />
          <Route path="*" name="Home" element={<DefaultRoute />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
