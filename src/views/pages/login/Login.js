import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormFeedback,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'

import { Formik } from 'formik'
import * as Yup from 'yup'
import { fetchAuth, setAuth, setStatus } from 'src/redux/slices/authSlice'
import useShowLoading from 'src/hooks/useShowLoading'

const initialValues = {
  login: '',
  password: '',
}

const validationSchema = {
  login: Yup.string().required(' '),
  password: Yup.string().required(' '),
}

const Login = () => {
  const dispatch = useDispatch()

  const { status } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(setStatus('loading'))
    if (localStorage.getItem('token')) {
      dispatch(setAuth(true))
    }
    dispatch(setStatus('idle'))
  }, [])

  const showLoading = useShowLoading()

  useEffect(() => {
    showLoading(status === 'loading')

    return () => showLoading(false)
  }, [status])

  return (
    <>
      <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
        <CContainer>
          <CRow className="justify-content-center">
            <CCol md={8}>
              <CCard className="p-4">
                <CCardBody>
                  <Formik
                    initialValues={initialValues}
                    validationSchema={Yup.object().shape(validationSchema)}
                    onSubmit={(values, { setSubmitting, setFieldError }) => {
                      dispatch(fetchAuth(values))
                        .unwrap()
                        .catch(() => {
                          setFieldError('login', 'Invalid login or password')
                          setFieldError('password', 'Invalid login or password')
                        })
                      setSubmitting(false)
                    }}
                  >
                    {({
                      values,
                      errors,
                      touched,
                      handleChange,
                      handleBlur,
                      handleSubmit,
                      isSubmitting,
                    }) => (
                      <CForm onSubmit={handleSubmit}>
                        <h1>Login</h1>
                        <p className="text-body-secondary">Sign In to your account</p>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilUser} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Username"
                            name="login"
                            onBlur={handleBlur}
                            valid={touched.login && !errors.login}
                            invalid={touched.login && !!errors.login}
                            onChange={handleChange}
                            value={values.login}
                            autoComplete="username"
                          />
                        </CInputGroup>
                        <CInputGroup className="mb-4">
                          <CInputGroupText>
                            <CIcon icon={cilLockLocked} />
                          </CInputGroupText>
                          <CFormInput
                            name="password"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.password}
                            valid={touched.password && !errors.password}
                            invalid={touched.password && !!errors.password}
                            type="password"
                            placeholder="Password"
                            autoComplete="current-password"
                          />

                          <CFormFeedback invalid>{errors.password}</CFormFeedback>
                        </CInputGroup>
                        <div className="d-flex justify-content-end">
                          <CButton
                            disabled={isSubmitting}
                            type="submit"
                            color="primary"
                            className="px-4"
                          >
                            Login
                          </CButton>
                        </div>
                      </CForm>
                    )}
                  </Formik>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
        </CContainer>
      </div>
    </>
  )
}

export default Login
