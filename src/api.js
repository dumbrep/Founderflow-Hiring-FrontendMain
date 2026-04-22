import axios from 'axios'

const API = axios.create({ baseURL: 'https://founder-flow-hiring-frontend-l2ja.vercel.app/api' })

export async function fetchJobs() {
  const { data } = await API.get('/jobs')
  return data
}

export async function submitApplication(formData) {
  const { data } = await API.post('/apply', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}
