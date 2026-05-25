import axios from "axios";
import {notification} from "antd";

const api = axios.create({
    baseURL: `http://${window.location.hostname}:3000/api`
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => {
        if (response.data && response.data.success === true) {
            return {...response, data: response.data.data};
        }
        return response;
    },
    (error) => {
        const {status, data} = error.response!;
        const errorMessage = data?.message;

        switch (status) {
            case 400:
                notification.error({
                    title: 'Ошибка валидации данных',
                    placement: 'bottomRight',
                    duration: 3,
                    showProgress: true
                })
                break;
            case 401:
                notification.error({
                    title: 'Ошибка авторизации',
                    description: errorMessage,
                    placement: 'bottomRight',
                    duration: 3,
                    showProgress: true
                })
                break;
            case 403:
                notification.error({
                    title: '',
                    description: errorMessage,
                    placement: 'bottomRight',
                    duration: 3,
                    showProgress: true
                })
                break;
            case 409:
                notification.error({
                    title: '',
                    description: errorMessage,
                    placement: 'bottomRight',
                    duration: 3,
                    showProgress: true
                })
                break;
        }

        return Promise.reject(error);
    }
);

export default api;