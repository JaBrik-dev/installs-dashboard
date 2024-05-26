import reloadAndClearLocalStorage from './reloadAndClearLocalStorage'

const checkAndCleanLocalStorage = () => {
  const refreshToken = localStorage.getItem('refreshToken')
  const token = localStorage.getItem('token')
  const roleValue = localStorage.getItem('roleValue')

  if (refreshToken && token && roleValue) return

  reloadAndClearLocalStorage()
}

export default checkAndCleanLocalStorage
