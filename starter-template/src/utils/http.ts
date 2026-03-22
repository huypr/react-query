import axios, { AxiosInstance } from 'axios'

class Http {
  instance: AxiosInstance
  constructor() {
    this.instance = axios.create({
      baseURL: 'http://localhost:4000/',
      timeout: 10000,
      // Gửi lên server để cho server biết ta muốn gửi và nhận kiểu dữ JSON SERVER
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }
}
const http = new Http()

export default http
