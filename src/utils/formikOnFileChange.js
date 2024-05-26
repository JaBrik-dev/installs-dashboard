import toast from 'react-hot-toast'

import InstallsAdminService from 'src/services/InstallsAdminService'

const { uploadFile } = new InstallsAdminService()

const toastCheckFileMsg = {
  loading: 'Загрузка файла',
  success: 'Файл успешно загружен',
  error: 'Ошибка загрузки файла',
}

const formikOnFileChange = (file, setFieldValue, fieldName) => {
  const formData = new FormData()

  formData.append('file', file)

  const uploadFilePromice = uploadFile(formData).then((data) => {
    setFieldValue(fieldName, data.file_url)
  })

  toast.promise(uploadFilePromice, toastCheckFileMsg, {
    style: {
      minWidth: '250px',
    },
  })
}

export default formikOnFileChange
