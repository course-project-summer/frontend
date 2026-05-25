import type {UserType} from "../store/authStore.ts";

const API = {
    auth: {
        base: '/auth',
        login: (type: UserType) => `${API.auth.base}/login/${type}`,
        register: (type: UserType) => `${API.auth.base}/register/${type}`,
        me: () => `${API.auth.base}/me`,
    },

    additionalMaterials: {
        base:'/additional-materials',
        list: () => `${API.additionalMaterials.base}`,
        byId: (id: number | string) => `${API.additionalMaterials.base}/${id}`,
        create: () => `${API.additionalMaterials.base}`,
        update: (id: number | string) => `${API.additionalMaterials.base}/${id}`,
        delete: (id: number | string) => `${API.additionalMaterials.base}/${id}`,
    },

    application: {
        base:`/applications`,
        list: () => `${API.application.base}`,
        byId: (id: number | string) => `${API.application.base}/${id}`,
        create: () => `${API.application.base}`,
        accept: (id: number | string) => `${API.application.base}/${id}/accept`,
        reject: (id: number | string) => `${API.application.base}/${id}/reject`,
        delete: (id: number | string) => `${API.application.base}/${id}`,
    },

    certificate: {
        base:'/certificates',
        list: () => `${API.certificate.base}`,
        byId: (id: number | string) => `${API.certificate.base}/${id}`,
        create: () => `${API.certificate.base}`,
        delete: (id: number | string) => `${API.certificate.base}/${id}`,
        byEmployeeAndTraining: (employeeId: number, trainingId: number) =>
            `${API.certificate.base}/employees/${employeeId}/training/${trainingId}`,
    },

    department: {
        base:'/departments',
        list: () => `${API.department.base}`,
        byId: (id: number | string) => `${API.department.base}/${id}`,
        create: () => `${API.department.base}`,
        update: (id: number | string) => `${API.department.base}/${id}`,
        delete: (id: number | string) => `${API.department.base}/${id}`,
        employees: (id: number | string) => `${API.department.base}/${id}/employees`,
    },

    employee: {
        base:`/employees`,
        list: () => `${API.employee.base}`,
        byId: (id: number | string) => `${API.employee.base}/${id}`,
        create: () => `${API.employee.base}`,
        update: (id: number | string) => `${API.employee.base}/${id}`,
        delete: (id: number | string) => `${API.employee.base}/${id}`,
    },

    trainer: {
        base:`/trainers`,
        list: () => `${API.trainer.base}`,
        byId: (id: number | string) => `${API.trainer.base}/${id}`,
        update: (id: number | string) => `${API.trainer.base}/${id}`,
        delete: (id: number | string) => `${API.trainer.base}/${id}`,
        trainings: (id: number | string) => `${API.trainer.base}/${id}/trainings`,
        applications: (id: number | string) => `${API.trainer.base}/${id}/applications`,
        certificates: (id: number | string) => `${API.trainer.base}/${id}/certificates`,
    },

    training: {
        base:`/trainings`,
        list: () => `${API.training.base}`,
        byId: (id: number | string) => `${API.training.base}/${id}`,
        create: () => `${API.training.base}`,
        update: (id: number | string) => `${API.training.base}/${id}`,
        delete: (id: number | string) => `${API.training.base}/${id}`,
        applications: (id: number | string) => `${API.training.base}/${id}/applications`,
    }
} as const;

export default API;