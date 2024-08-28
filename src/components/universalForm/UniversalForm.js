import PropTypes from 'prop-types'

import React from 'react'

import { Formik } from 'formik'
import * as Yup from 'yup'

import {
  CButton,
  CModalFooter,
  CModalBody,
  CForm,
  CCol,
  CFormLabel,
  CFormSelect,
  CFormInput,
  CFormFeedback,
  CFormTextarea,
  CFormCheck,
} from '@coreui/react'
import formikOnFileChange from 'src/utils/formikOnFileChange'

const UniversalForm = ({ formFields, onSubmit }) => {
  const initialValues = formFields.reduce((acc, { key, value }) => ({ ...acc, [key]: value }), {})

  const validationSchema = formFields.reduce((acc, { key, type }) => {
    const errMsg = 'Обязательное поле'

    let schema

    switch (type) {
      case 'email':
        schema = Yup.string()
          .email('Invalid email')
          .required(errMsg)
          .typeError('Должно быть строкой.')
        break
      case 'number':
        schema = Yup.number().required(errMsg).typeError('Должно быть числом.')
        break
      case 'date':
        schema = Yup.date().required(errMsg).typeError('Должно быть датой.')
        break
      case 'check':
        schema = Yup.bool()
        break
      default:
        schema = Yup.string().required(errMsg).typeError('Должно быть строкой.')
        break
    }

    return { ...acc, [key]: schema }
  }, {})

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={Yup.object().shape(validationSchema)}
      onSubmit={(values, { setSubmitting }) => {
        onSubmit(values)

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
        setFieldValue,
      }) => (
        <>
          <CModalBody>
            <CForm>
              {formFields.map(({ label, key, type, options, disabled }) => {
                let input

                switch (type) {
                  case 'textArea':
                    input = (
                      <CFormTextarea
                        disabled={disabled}
                        id={key}
                        name={key}
                        type={type}
                        value={values[key]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        invalid={touched[key] && !!errors[key]}
                        valid={!errors[key] && touched[key]}
                        rows={5}
                      />
                    )
                    break
                  case 'checkbox':
                    input = (
                      <CFormCheck
                        disabled={disabled}
                        id={key}
                        name={key}
                        label={label}
                        type={type}
                        checked={values[key]}
                        onChange={handleChange}
                        rows={5}
                      />
                    )
                    break
                  case 'select':
                    input = (
                      <CFormSelect
                        disabled={disabled}
                        id={key}
                        name={key}
                        value={values[key]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        invalid={touched[key] && !!errors[key]}
                        valid={!errors[key] && touched[key]}
                      >
                        <option value="">Выберите...</option>
                        {options.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </CFormSelect>
                    )
                    break
                  case 'file':
                    input = (
                      <>
                        <CFormInput
                          disabled={disabled}
                          id={key}
                          name={key}
                          type={type}
                          onChange={(e) =>
                            formikOnFileChange(e.target.files[0], setFieldValue, key)
                          }
                          onBlur={handleBlur}
                          invalid={touched[key] && !!errors[key]}
                          valid={!errors[key] && touched[key]}
                        />
                        <CFormInput
                          disabled
                          type={'text'}
                          value={values[key]}
                          onChange={(e) => setFieldValue(key, e.target.value)}
                          onBlur={handleBlur}
                          hidden
                        />
                      </>
                    )
                    break
                  default:
                    input = (
                      <CFormInput
                        disabled={disabled}
                        id={key}
                        name={key}
                        type={type}
                        value={values[key]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        invalid={touched[key] && !!errors[key]}
                        valid={!errors[key] && touched[key]}
                      />
                    )
                    break
                }

                return (
                  <CCol key={key}>
                    <CFormLabel htmlFor={key}>{label}</CFormLabel>
                    {input}
                    <CFormFeedback invalid>{touched[key] && errors[key]}</CFormFeedback>
                  </CCol>
                )
              })}
            </CForm>
          </CModalBody>

          <CModalFooter>
            <CButton onClick={handleSubmit} color="dark" disabled={isSubmitting}>
              Сохранить
            </CButton>
          </CModalFooter>
        </>
      )}
    </Formik>
  )
}

UniversalForm.propTypes = {
  formFields: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      key: PropTypes.string,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]),
      type: PropTypes.string,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.string,
          label: PropTypes.string,
        }),
      ),
    }),
  ),
  onSubmit: PropTypes.func,
}

export default UniversalForm
