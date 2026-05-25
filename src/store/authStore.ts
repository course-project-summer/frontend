import type {Department} from "../api/entities/department/department.types.ts";
import type {CreateEmployeeData,} from "../api/entities/employee/employee.types.ts";
import type {CreateTrainerData} from "../api/entities/trainer/trainer.types.ts";
import api from "../api/client.ts";
import {create} from "zustand/react";
import { persist } from "zustand/middleware";
import endpoints from "../api/endpoints.ts";

export type UserType = 'employee' | 'trainer';

interface User {
    id: number;
    name: string;
    surname: string;
    patronymic?: string;
    email: string;
    phone: string;
    address: string;
}

export interface EmployeeUser extends User {
    headOf?: Department;
}

export interface TrainerUser extends User {
    startWorkingDate: Date;
    qualification: string;
}

interface AuthState {
    user: EmployeeUser | TrainerUser | null;
    userType: UserType | null;
    token: string | null;
    isAuthenticated: boolean;

    login: (email: string, password: string, type: UserType) => Promise<void>;
    register: (data: (CreateEmployeeData | CreateTrainerData), type: UserType) => Promise<void>;
    logout: () => void;
    loadUserFromToken: () => Promise<void>;
    getEmployee: () => EmployeeUser | null;
    getTrainer: () => TrainerUser | null;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            userType: null,
            token: null,
            isAuthenticated: false,

            login: async (email: string, password: string, type: UserType) => {
                const res = await api.post(endpoints.auth.login(type), { email, password });
                const { token, employee, trainer, userType } = res.data;

                localStorage.setItem('access_token', token);
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                set({
                    token,
                    user: trainer as TrainerUser || employee as EmployeeUser,
                    userType,
                    isAuthenticated: true,
                });
            },

            getEmployee: () => {
                const state = get();
                if (state.userType === 'employee' && state.user) {
                    return state.user as EmployeeUser;
                }
                return null;
            },

            getTrainer: () => {
                const state = get();
                if (state.userType === 'trainer' && state.user) {
                    return state.user as TrainerUser;
                }
                return null;
            },

            register: async (data: (CreateEmployeeData | CreateTrainerData), type: UserType) => {
                console.log(endpoints.auth.register(type))
                const res = await api.post(endpoints.auth.register(type), data);

                const { token, employee, trainer, userType } = res.data;
                localStorage.setItem('access_token', token);
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                set({
                    token,
                    user: employee as EmployeeUser || trainer as TrainerUser,
                    userType,
                    isAuthenticated: true,
                })
            },

            logout: () => {
                localStorage.removeItem('access_token');
                delete api.defaults.headers.common['Authorization'];
                set({user: null, userType: null, token: null, isAuthenticated: false});
            },

            loadUserFromToken: async () => {
                const { token } = get();
                if (!token) return;

                try {
                    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    const res = await api.get(`/auth/me`);
                    const userData = res.data;

                    set({
                        user: userData,
                        userType: userData.userType || get().userType,
                        isAuthenticated: true,
                    });
                } catch {
                    get().logout();
                }
            }
        }),
        {name: 'auth-storage'}
    )
)