import axios from "axios"

export const api_key='22e10a5ea6b8c9718a7f7a62bc8732d5'
export const api=axios.create({
    baseURL:'https://api.themoviedb.org/3'
})