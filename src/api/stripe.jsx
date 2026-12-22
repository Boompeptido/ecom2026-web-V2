import axios from 'axios'

export const payment = async (token) => await axios.post('https://ecom2026-api-v2.vercel.app/api/user/create-payment-intent', {}, {
    headers: {
        Authorization: `Bearer ${token}`
    }
})