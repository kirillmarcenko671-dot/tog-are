import axios from 'axios'

const API_BASE_URL = 'http://localhost:3002'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const apiService = {
  getFacts: (search = '') => api.get(`/facts?search=${search}`),
  getRandomFact: () => api.get('/facts/random')
}