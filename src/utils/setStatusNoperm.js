const setErrorStatus = (setStatus, error) => {
  if (error?.response?.data?.msg === 'Access denied') {
    setStatus('noperm')
  } else {
    setStatus('error')
  }
}

export default setErrorStatus
