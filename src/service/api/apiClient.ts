import axios from 'axios'

const api = axios.create({
    baseURL: 'https://dummyjson.com/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }   
})

api.interceptors.request.use(config => {
    config.headers['User-Agent'] = 'MyApp/1.0'
    return config
})

api.interceptors.response.use(res => {
    return res
})

export default api