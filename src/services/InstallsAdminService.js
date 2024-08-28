import instance from 'src/config/api.config'

class InstallsAdminService {
  _api = instance
  pageLimit = 10

  adminAuth = async (authData) => {
    const response = await this._api.post('/post/adminAuthorization', authData)
    return response.data
  }

  getTariffs = async () => {
    const response = await this._api.get('/get/tariffs')
    return response.data
  }

  addTariff = async (tariffData) => {
    const response = await this._api.post('/post/addTariff', tariffData)
    return response.data
  }

  updateTariff = async (tariffData) => {
    const response = await this._api.post('/post/updateTariff', tariffData)
    return response.data
  }

  addNews = async (newsData) => {
    const response = await this._api.post('/post/addNews', newsData)
    return response.data
  }

  getNews = async () => {
    const response = await this._api.get('/get/allNews')
    return response.data
  }

  updateNews = async (newsData) => {
    const response = await this._api.post('/post/updateNews', newsData)
    return response.data
  }

  deleteNews = async (newsData) => {
    const response = await this._api.post('/post/deleteNews', newsData)
    return response.data
  }

  getPromotions = async () => {
    const response = await this._api.get('/get/promotions')
    return response.data
  }

  updatePromotion = async (promotionData) => {
    const response = await this._api.post('/post/updatePromotion', promotionData)
    return response.data
  }

  addPromotion = async (promotionData) => {
    const response = await this._api.post('/post/addPromotion', promotionData)
    return response.data
  }

  deletePromotion = async (promotionData) => {
    const response = await this._api.post('/post/deletePromotion', promotionData)
    return response.data
  }

  getUsersCount = async () => {
    const response = await this._api.get('/get/usersCount')
    return response.data
  }

  getUsers = async (page) => {
    const response = await this._api.get(`/get/usersList?page=${page}&limit=${this.pageLimit}`)
    return response
  }

  deleteUser = async (login, page) => {
    const response = await this._api.delete(
      `/delete/user?user_login=${login}&page=${page}&limit=${this.pageLimit}`,
    )
    return response.data
  }

  changeUserBalance = async (userData) => {
    const response = await this._api.post('/post/changeUserBalance', userData)
    return response.data
  }

  changeUserPassword = async (userData) => {
    const response = await this._api.post('/user/post/changePassword', userData)
    return response.data
  }

  getAdmins = async () => {
    const response = await this._api.get('/get/adminsList')
    return response.data
  }

  deleteAdmin = async (login) => {
    const response = await this._api.delete(`/delete/admin?admin_login=${login}`)
    return response.data
  }

  changeAdminRole = async (adminData) => {
    const response = await this._api.post('/post/changeAdminRole', adminData)
    return response.data
  }

  changeAdminPassword = async (adminData) => {
    const response = await this._api.post('/admin/post/changePassword', adminData)
    return response.data
  }

  manageAdmin = async (adminData) => {
    const response = await this._api.post('/post/manageAdmin', adminData)
    return response.data
  }

  getOrdersStat = async () => {
    const currDate = new Date()
    const year = currDate.getFullYear()

    const response = await this._api.get(`/get/ordersStatistic?year=${year}`)
    return response.data
  }

  getTariffStat = async () => {
    const response = await this._api.get('/get/tariffStatistic')
    return response.data
  }

  getOrderHistory = async (page) => {
    const response = await this._api.get(`/get/ordersHistory?page=${page}&limit=${this.pageLimit}`)
    return response
  }

  stopOrder = async (data) => {
    const response = await this._api.put(`/put/stopOrder`, data)
    return response.data
  }

  cancelOrder = async (data) => {
    const response = await this._api.put(`/put/cancelOrder`, data)
    return response.data
  }

  uploadFile = async (file) => {
    const response = await this._api.post('/post/uploadFile', file)
    return response.data
  }

  updateWallet = async (data) => {
    const response = await this._api.post('/post/updateWallet', data)
    return response.data
  }

  getServiceContacts = async () => {
    const response = await this._api.get('/get/serviceContacts')
    return response.data
  }

  addServiceContact = async (data) => {
    const response = await this._api.post('/post/addServiceContact', data)
    return response.data
  }

  removeServiceContact = async (id) => {
    const response = await this._api.delete(`/delete/serviceContacts?id=${id}`)
    return response.data
  }

  getRulesOfUse = async () => {
    const response = await this._api.get('/get/ruleOfUse')
    return response.data
  }

  updateRulesOfUse = async (data) => {
    const response = await this._api.put('/put/updateRuleOfUse', data)
    return response.data
  }

  getWalletAddress = async (coin, network) => {
    const response = await this._api.get(
      `/get/walletAddress?coin=${coin}${network ? `&network=${network}` : ''}`,
    )
    return response.data
  }

  getContact = async () => {
    const response = await this._api.get('/get/contact')
    return response.data
  }

  updateContact = async () => {
    const response = await this._api.put('/put/changeContact')
    return response.data
  }

  deleteTariff = async (data) => {
    const response = await this._api.post('/post/deleteTariff', data)
    return response.data
  }

  changeOrderFile = async (data) => {
    const response = await this._api.post('/post/replacementFile', data)
    return response.data
  }

  startOrder = async (data) => {
    const response = await this._api.put('/put/restartOrder', data)
    return response.data
  }
}

export default InstallsAdminService
